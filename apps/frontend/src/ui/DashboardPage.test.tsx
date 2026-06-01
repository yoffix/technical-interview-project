import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderWithProviders } from '../test/renderWithProviders';
import { DashboardPage } from './DashboardPage';

describe('DashboardPage', () => {
  it('renders bookings from the store', async () => {
    renderWithProviders(<DashboardPage />, {
      bookings: {
        items: [
          {
            id: 'booking-1',
            employeeId: 'emp-1',
            roomId: 'room-1',
            startTime: '2026-05-27T09:00:00.000Z',
            endTime: '2026-05-27T10:00:00.000Z',
            status: 'active',
            createdAt: '2026-05-27T08:00:00.000Z',
          },
        ],
        status: 'succeeded',
        error: null,
        createStatus: 'idle',
        createError: null,
        activeFilters: { employeeId: '', roomId: '', query: '' },
      },
      employees: {
        items: [{ id: 'emp-1', name: 'Alice Johnson', team: 'Product' }],
        status: 'succeeded',
      },
      rooms: {
        items: [{ id: 'room-1', name: 'Atlas', capacity: 6, floor: 2 }],
        status: 'succeeded',
      },
      availability: { current: null, status: 'idle', error: null },
    });

    expect(screen.getAllByText('Atlas')).toHaveLength(2);
    expect(screen.getAllByText('Alice Johnson')).toHaveLength(2);
  });

  it('renders an error state', () => {
    renderWithProviders(<DashboardPage />, {
      bookings: {
        items: [],
        status: 'failed',
        error: 'Could not load bookings.',
        createStatus: 'idle',
        createError: null,
        activeFilters: { employeeId: '', roomId: '', query: '' },
      },
      employees: { items: [], status: 'succeeded' },
      rooms: { items: [], status: 'succeeded' },
      availability: { current: null, status: 'idle', error: null },
    });

    expect(screen.getByText('Could not load bookings.')).toBeInTheDocument();
  });
});
