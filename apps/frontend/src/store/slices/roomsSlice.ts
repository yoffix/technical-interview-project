import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { Room } from '@yoffix/shared';

import { fetchRooms } from '../../api/booking-api';

interface RoomsState {
  items: Room[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: RoomsState = {
  items: [],
  status: 'idle',
};

export const loadRooms = createAsyncThunk('rooms/load', fetchRooms);

const roomsSlice = createSlice({
  name: 'rooms',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(loadRooms.pending, (state) => {
      state.status = 'loading';
    });
    builder.addCase(loadRooms.fulfilled, (state, action) => {
      state.status = 'succeeded';
      state.items = action.payload;
    });
    builder.addCase(loadRooms.rejected, (state) => {
      state.status = 'failed';
    });
  },
});

export const roomsReducer = roomsSlice.reducer;
