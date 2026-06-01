import type { Booking, Employee, Room } from '@yoffix/shared';

const employees: Employee[] = [
  { id: 'emp-1', name: 'Alice Johnson', team: 'Product' },
  { id: 'emp-2', name: 'Marcus Lee', team: 'Engineering' },
  { id: 'emp-3', name: 'Sara Novak', team: 'People Ops' },
];

const rooms: Room[] = [
  { id: 'room-1', name: 'Atlas', capacity: 6, floor: 2 },
  { id: 'room-2', name: 'Nova', capacity: 8, floor: 3 },
  { id: 'room-3', name: 'Orbit', capacity: 4, floor: 1 },
];

const now = new Date('2026-05-27T08:00:00.000Z').toISOString();

const bookings: Booking[] = [
  {
    id: 'booking-1',
    employeeId: 'emp-1',
    roomId: 'room-1',
    startTime: '2026-05-27T09:00:00.000Z',
    endTime: '2026-05-27T10:00:00.000Z',
    status: 'active',
    createdAt: now,
  },
  {
    id: 'booking-2',
    employeeId: 'emp-2',
    roomId: 'room-2',
    startTime: '2026-05-27T12:00:00.000Z',
    endTime: '2026-05-27T13:00:00.000Z',
    status: 'active',
    createdAt: now,
  },
];

export const db = {
  employees,
  rooms,
  bookings,
};
