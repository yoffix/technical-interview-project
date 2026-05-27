import type {
  AvailabilityResponse,
  Booking,
  BookingInput,
  Employee,
  Room,
} from '@yoffix/shared';
import axios from 'axios';

import { apiClient } from './client';
import type { ApiErrorShape } from './types';

function toApiError(error: unknown): ApiErrorShape {
  if (axios.isAxiosError(error)) {
    return {
      status: error.response?.status ?? 500,
      payload: error.response?.data ?? {
        code: 'INTERNAL_ERROR',
        message: 'Unexpected request failure.',
      },
    };
  }

  return {
    status: 500,
    payload: {
      code: 'INTERNAL_ERROR',
      message: 'Unexpected request failure.',
    },
  };
}

export async function fetchEmployees() {
  const response = await apiClient.get<Employee[]>('/employees');
  return response.data;
}

export async function fetchRooms() {
  const response = await apiClient.get<Room[]>('/rooms');
  return response.data;
}

export async function fetchBookings() {
  const response = await apiClient.get<Booking[]>('/bookings');
  return response.data;
}

export async function createBooking(input: BookingInput) {
  try {
    const response = await apiClient.post<Booking>('/bookings', input);
    return response.data;
  } catch (error) {
    throw toApiError(error);
  }
}

export async function cancelBooking(id: string) {
  try {
    const response = await apiClient.delete<Booking>(`/bookings/${id}`);
    return response.data;
  } catch (error) {
    throw toApiError(error);
  }
}

export async function fetchAvailability(
  roomId: string,
  startTime: string,
  endTime: string,
) {
  try {
    const response = await apiClient.get<AvailabilityResponse>(
      '/availability',
      {
        params: { roomId, startTime, endTime },
      },
    );
    return response.data;
  } catch (error) {
    throw toApiError(error);
  }
}
