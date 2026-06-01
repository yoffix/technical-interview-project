import type {
  AvailabilityResponse,
  Booking,
  BookingInput,
} from '@yoffix/shared';

import { db } from './data.js';
import { ApiError } from './errors.js';

export function hasOverlap(
  candidate: BookingInput,
  existing: Booking,
): boolean {
  if (existing.status === 'cancelled') {
    return false;
  }

  if (candidate.roomId !== existing.roomId) {
    return false;
  }

  return (
    candidate.startTime < existing.endTime &&
    candidate.endTime > existing.startTime
  );
}

export function validateBooking(
  input: Partial<BookingInput>,
): asserts input is BookingInput {
  const details: string[] = [];

  if (!input.employeeId) {
    details.push('Employee is required.');
  }
  if (!input.roomId) {
    details.push('Room is required.');
  }
  if (!input.startTime) {
    details.push('Start time is required.');
  }
  if (!input.endTime) {
    details.push('End time is required.');
  }

  if (details.length > 0) {
    throw new ApiError(400, {
      code: 'VALIDATION_ERROR',
      message: 'Booking request is invalid.',
      details,
    });
  }

  const startTime = input.startTime;
  const endTime = input.endTime;

  if (!startTime || !endTime) {
    return;
  }

  if (startTime >= endTime) {
    throw new ApiError(400, {
      code: 'VALIDATION_ERROR',
      message: 'Start time must be before end time.',
      details: ['Choose a valid time range.'],
    });
  }
}

export function getAvailability(
  roomId: string,
  startTime: string,
  endTime: string,
): AvailabilityResponse {
  const conflict = db.bookings.find((booking) =>
    hasOverlap(
      { roomId, startTime, endTime, employeeId: 'availability-check' },
      booking,
    ),
  );

  return {
    roomId,
    startTime,
    endTime,
    available: !conflict,
    conflictingBookingId: conflict?.id,
  };
}

export function listBookings(): Booking[] {
  return db.bookings;
}

export function createBooking(input: Partial<BookingInput>): Booking {
  validateBooking(input);
  const bookingInput = input as BookingInput;

  const employeeExists = db.employees.some(
    (employee) => employee.id === bookingInput.employeeId,
  );
  const roomExists = db.rooms.some((room) => room.id === bookingInput.roomId);

  if (!employeeExists || !roomExists) {
    throw new ApiError(404, {
      code: 'NOT_FOUND',
      message: 'Employee or room was not found.',
    });
  }

  const conflict = db.bookings.find((booking) =>
    hasOverlap(bookingInput, booking),
  );

  if (conflict) {
    throw new ApiError(409, {
      code: 'CONFLICT',
      message: 'Room is already booked for the selected time.',
      details: ['Choose another room or time slot.'],
    });
  }

  const booking: Booking = {
    id: `booking-${db.bookings.length + 1}`,
    createdAt: new Date().toISOString(),
    status: 'active',
    ...bookingInput,
  };

  db.bookings.push(booking);
  return booking;
}

export function cancelBooking(id: string): Booking {
  const booking = db.bookings.find((item) => item.id === id);

  if (!booking) {
    throw new ApiError(404, {
      code: 'NOT_FOUND',
      message: 'Booking was not found.',
    });
  }

  booking.status = 'cancelled';
  return booking;
}
