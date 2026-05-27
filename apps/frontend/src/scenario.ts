import type { ScenarioKey } from '@yoffix/shared';

export const activeScenario = (import.meta.env.VITE_INTERVIEW_SCENARIO ??
  'baseline') as ScenarioKey;

export const scenarioFlags = {
  staleBookingList: activeScenario === 'scenario-1',
  duplicateBookingRace: activeScenario === 'scenario-2',
  staleAvailabilityAfterCancel: activeScenario === 'scenario-3',
  genericBookingErrors: activeScenario === 'scenario-4',
  searchFeatureDisabled: activeScenario === 'scenario-5',
};
