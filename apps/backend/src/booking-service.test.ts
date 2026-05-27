import { describe, expect, it } from 'vitest';

import {
  getAvailability,
  hasOverlap,
  validateBooking,
} from './booking-service.js';

describe('validateBooking', () => {
  it('rejects invalid time ranges', () => {
    expect(() =>
      validateBooking({
        employeeId: 'emp-1',
        roomId: 'room-1',
        startTime: '2026-05-27T10:00:00.000Z',
        endTime: '2026-05-27T09:00:00.000Z',
      }),
    ).toThrowError('Start time must be before end time.');
  });
});

describe('hasOverlap', () => {
  it('detects overlapping bookings', () => {
    expect(
      hasOverlap(
        {
          employeeId: 'emp-3',
          roomId: 'room-1',
          startTime: '2026-05-27T09:30:00.000Z',
          endTime: '2026-05-27T10:30:00.000Z',
        },
        {
          id: 'booking-1',
          employeeId: 'emp-1',
          roomId: 'room-1',
          startTime: '2026-05-27T09:00:00.000Z',
          endTime: '2026-05-27T10:00:00.000Z',
          status: 'active',
          createdAt: '2026-05-27T08:00:00.000Z',
        },
      ),
    ).toBe(true);
  });

  it('returns availability correctly', () => {
    const response = getAvailability(
      'room-3',
      '2026-05-27T09:00:00.000Z',
      '2026-05-27T10:00:00.000Z',
    );

    expect(response.available).toBe(true);
  });
});
