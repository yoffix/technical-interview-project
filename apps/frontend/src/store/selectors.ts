import { createSelector } from '@reduxjs/toolkit';
import type { BookingWithDetails } from '@yoffix/shared';

import { scenarioFlags } from '../scenario';
import type { RootState } from './store';

const selectBookingItems = (state: RootState) => state.bookings.items;
const selectEmployees = (state: RootState) => state.employees.items;
const selectRooms = (state: RootState) => state.rooms.items;
const selectFilters = (state: RootState) => state.bookings.activeFilters;

export const selectDecoratedBookings = createSelector(
  [selectBookingItems, selectEmployees, selectRooms],
  (bookings, employeesList, roomsList): BookingWithDetails[] => {
    const employees = Object.fromEntries(
      employeesList.map((employee) => [employee.id, employee]),
    );
    const rooms = Object.fromEntries(roomsList.map((room) => [room.id, room]));

    return bookings.map((booking) => ({
      ...booking,
      employeeName: employees[booking.employeeId]?.name ?? 'Unknown employee',
      roomName: rooms[booking.roomId]?.name ?? 'Unknown room',
    }));
  },
);

export const selectFilteredBookings = createSelector(
  [selectDecoratedBookings, selectFilters],
  (decorated, filters) => {
    const normalizedQuery = filters.query.trim().toLowerCase();

    return decorated.filter((booking) => {
      const employeeMatch =
        !filters.employeeId || booking.employeeId === filters.employeeId;
      const roomMatch = !filters.roomId || booking.roomId === filters.roomId;
      const queryMatch =
        scenarioFlags.searchFeatureDisabled ||
        !normalizedQuery ||
        booking.employeeName.toLowerCase().includes(normalizedQuery) ||
        booking.roomName.toLowerCase().includes(normalizedQuery);

      return employeeMatch && roomMatch && queryMatch;
    });
  },
);
