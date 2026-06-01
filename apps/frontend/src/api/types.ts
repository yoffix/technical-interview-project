import type { ApiErrorPayload } from '@yoffix/shared';

export interface ApiErrorShape {
  status: number;
  payload: ApiErrorPayload;
}

export function isApiErrorShape(value: unknown): value is ApiErrorShape {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const candidate = value as Partial<ApiErrorShape>;
  return (
    typeof candidate.status === 'number' &&
    typeof candidate.payload?.message === 'string'
  );
}
