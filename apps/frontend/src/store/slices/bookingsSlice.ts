import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { Booking, BookingInput } from '@yoffix/shared';

import * as bookingApi from '../../api/booking-api';
import {
  shouldBlockConcurrentBookingCreate,
  shouldRefreshAvailabilityAfterCancel,
  shouldRefreshBookingsAfterCreate,
  shouldShowServerCreateErrors,
} from '../../scenario';
import { clearAvailability, loadAvailability } from './availabilitySlice';
import type { RootState } from '../store';

interface BookingsState {
  items: Booking[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  createStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
  createError: string | null;
  activeFilters: {
    employeeId: string;
    roomId: string;
    query: string;
  };
}

const initialState: BookingsState = {
  items: [],
  status: 'idle',
  error: null,
  createStatus: 'idle',
  createError: null,
  activeFilters: {
    employeeId: '',
    roomId: '',
    query: '',
  },
};

export const loadBookings = createAsyncThunk(
  'bookings/load',
  bookingApi.fetchBookings,
);

export const createBookingThunk = createAsyncThunk<
  Booking,
  BookingInput,
  { rejectValue: string; state: RootState }
>('bookings/create', async (input, thunkApi) => {
  if (
    shouldBlockConcurrentBookingCreate() &&
    thunkApi.getState().bookings.createStatus === 'loading'
  ) {
    return thunkApi.rejectWithValue('Booking is already being created.');
  }

  try {
    const booking = await bookingApi.createBooking(input);

    if (shouldRefreshBookingsAfterCreate()) {
      await thunkApi.dispatch(loadBookings()).unwrap();
    }

    await thunkApi.dispatch(
      loadAvailability({
        roomId: input.roomId,
        startTime: input.startTime,
        endTime: input.endTime,
      }),
    );

    return booking;
  } catch (error) {
    if (!shouldShowServerCreateErrors()) {
      return thunkApi.rejectWithValue('Something went wrong.');
    }

    const message =
      typeof error === 'object' &&
      error !== null &&
      'payload' in error &&
      typeof error.payload === 'object' &&
      error.payload !== null &&
      'message' in error.payload &&
      typeof error.payload.message === 'string'
        ? error.payload.message
        : 'Something went wrong.';

    return thunkApi.rejectWithValue(message);
  }
});

export const cancelBookingThunk = createAsyncThunk<
  Booking,
  string,
  { rejectValue: string; state: RootState }
>('bookings/cancel', async (id, thunkApi) => {
  try {
    const booking = await bookingApi.cancelBooking(id);
    await thunkApi.dispatch(loadBookings()).unwrap();

    if (shouldRefreshAvailabilityAfterCancel()) {
      const state = thunkApi.getState();
      const current = state.availability.current;
      if (current) {
        await thunkApi.dispatch(
          loadAvailability({
            roomId: current.roomId,
            startTime: current.startTime,
            endTime: current.endTime,
          }),
        );
      } else {
        thunkApi.dispatch(clearAvailability());
      }
    }

    return booking;
  } catch {
    return thunkApi.rejectWithValue('Could not cancel booking.');
  }
});

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    setEmployeeFilter(state, action: { payload: string }) {
      state.activeFilters.employeeId = action.payload;
    },
    setRoomFilter(state, action: { payload: string }) {
      state.activeFilters.roomId = action.payload;
    },
    setQueryFilter(state, action: { payload: string }) {
      state.activeFilters.query = action.payload;
    },
    clearCreateError(state) {
      state.createError = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loadBookings.pending, (state) => {
      state.status = 'loading';
      state.error = null;
    });
    builder.addCase(loadBookings.fulfilled, (state, action) => {
      state.status = 'succeeded';
      state.items = action.payload;
    });
    builder.addCase(loadBookings.rejected, (state) => {
      state.status = 'failed';
      state.error = 'Could not load bookings.';
    });

    builder.addCase(createBookingThunk.pending, (state) => {
      state.createStatus = 'loading';
      state.createError = null;
    });
    builder.addCase(createBookingThunk.fulfilled, (state, action) => {
      state.createStatus = 'succeeded';
      if (!shouldRefreshBookingsAfterCreate()) {
        state.items = state.items;
      } else if (
        !state.items.some((booking) => booking.id === action.payload.id)
      ) {
        state.items = [...state.items, action.payload];
      }
    });
    builder.addCase(createBookingThunk.rejected, (state, action) => {
      state.createStatus = 'failed';
      state.createError = action.payload ?? 'Could not create booking.';
    });

    builder.addCase(cancelBookingThunk.fulfilled, (state, action) => {
      state.items = state.items.map((booking) =>
        booking.id === action.payload.id ? action.payload : booking,
      );
    });
  },
});

export const {
  clearCreateError,
  setEmployeeFilter,
  setQueryFilter,
  setRoomFilter,
} = bookingsSlice.actions;
export const bookingsReducer = bookingsSlice.reducer;
