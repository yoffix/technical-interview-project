import { configureStore } from '@reduxjs/toolkit';

import { availabilityReducer } from './slices/availabilitySlice';
import { bookingsReducer } from './slices/bookingsSlice';
import { employeesReducer } from './slices/employeesSlice';
import { roomsReducer } from './slices/roomsSlice';

export const store = configureStore({
  reducer: {
    bookings: bookingsReducer,
    employees: employeesReducer,
    rooms: roomsReducer,
    availability: availabilityReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
