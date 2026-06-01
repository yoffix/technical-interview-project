import type { ScenarioKey } from '@yoffix/shared';

const activeTrack = (import.meta.env.VITE_INTERVIEW_SCENARIO ??
  'baseline') as ScenarioKey;

export function shouldBlockConcurrentBookingCreate() {
  return activeTrack !== 'scenario-2';
}

export function shouldRefreshBookingsAfterCreate() {
  return activeTrack !== 'scenario-1';
}

export function shouldRefreshAvailabilityAfterCancel() {
  return activeTrack !== 'scenario-3';
}

export function shouldShowServerCreateErrors() {
  return activeTrack !== 'scenario-4';
}

export function isBookingSearchEnabled() {
  return activeTrack !== 'scenario-5';
}
