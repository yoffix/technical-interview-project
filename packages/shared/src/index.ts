export type ScenarioKey =
  | 'baseline'
  | 'scenario-1'
  | 'scenario-2'
  | 'scenario-3'
  | 'scenario-4'
  | 'scenario-5';

export interface Employee {
  id: string;
  name: string;
  team: string;
}

export interface Room {
  id: string;
  name: string;
  capacity: number;
  floor: number;
}

export interface Booking {
  id: string;
  employeeId: string;
  roomId: string;
  startTime: string;
  endTime: string;
  status: 'active' | 'cancelled';
  createdAt: string;
}

export interface BookingWithDetails extends Booking {
  employeeName: string;
  roomName: string;
}

export interface BookingInput {
  employeeId: string;
  roomId: string;
  startTime: string;
  endTime: string;
}

export interface AvailabilityResponse {
  roomId: string;
  startTime: string;
  endTime: string;
  available: boolean;
  conflictingBookingId?: string;
}

export interface ApiErrorPayload {
  message: string;
  code: 'VALIDATION_ERROR' | 'CONFLICT' | 'NOT_FOUND' | 'INTERNAL_ERROR';
  details?: string[];
}
