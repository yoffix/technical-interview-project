import { describe, expect, it } from 'vitest';

import { bookingsReducer, setEmployeeFilter } from './bookingsSlice';

describe('bookingsReducer', () => {
  it('updates the employee filter', () => {
    const state = bookingsReducer(undefined, setEmployeeFilter('emp-2'));

    expect(state.activeFilters.employeeId).toBe('emp-2');
  });
});
