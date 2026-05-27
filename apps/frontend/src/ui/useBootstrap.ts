import { useEffect } from 'react';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loadBookings } from '../store/slices/bookingsSlice';
import { loadEmployees } from '../store/slices/employeesSlice';
import { loadRooms } from '../store/slices/roomsSlice';

export function useBootstrap() {
  const dispatch = useAppDispatch();
  const employeesStatus = useAppSelector((state) => state.employees.status);
  const roomsStatus = useAppSelector((state) => state.rooms.status);
  const bookingsStatus = useAppSelector((state) => state.bookings.status);

  useEffect(() => {
    if (employeesStatus === 'idle') {
      void dispatch(loadEmployees());
    }
    if (roomsStatus === 'idle') {
      void dispatch(loadRooms());
    }
    if (bookingsStatus === 'idle') {
      void dispatch(loadBookings());
    }
  }, [bookingsStatus, dispatch, employeesStatus, roomsStatus]);
}
