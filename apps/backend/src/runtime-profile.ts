import type { ScenarioKey } from '@yoffix/shared';

const activeTrack = (process.env.INTERVIEW_SCENARIO ??
  'baseline') as ScenarioKey;

export function shouldDelayBookingCreate() {
  return activeTrack === 'scenario-2';
}
