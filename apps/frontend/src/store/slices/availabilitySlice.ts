import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { AvailabilityResponse } from '@yoffix/shared';

import { fetchAvailability } from '../../api/booking-api';

interface AvailabilityState {
  current: AvailabilityResponse | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: AvailabilityState = {
  current: null,
  status: 'idle',
  error: null,
};

export const loadAvailability = createAsyncThunk(
  'availability/load',
  async (args: { roomId: string; startTime: string; endTime: string }) =>
    fetchAvailability(args.roomId, args.startTime, args.endTime),
);

const availabilitySlice = createSlice({
  name: 'availability',
  initialState,
  reducers: {
    clearAvailability(state) {
      state.current = null;
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loadAvailability.pending, (state) => {
      state.status = 'loading';
      state.error = null;
    });
    builder.addCase(loadAvailability.fulfilled, (state, action) => {
      state.status = 'succeeded';
      state.current = action.payload;
    });
    builder.addCase(loadAvailability.rejected, (state) => {
      state.status = 'failed';
      state.error = 'Could not load availability.';
    });
  },
});

export const { clearAvailability } = availabilitySlice.actions;
export const availabilityReducer = availabilitySlice.reducer;
