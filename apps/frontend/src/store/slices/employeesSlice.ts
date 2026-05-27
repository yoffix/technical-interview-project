import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { Employee } from '@yoffix/shared';

import { fetchEmployees } from '../../api/booking-api';

interface EmployeesState {
  items: Employee[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: EmployeesState = {
  items: [],
  status: 'idle',
};

export const loadEmployees = createAsyncThunk('employees/load', fetchEmployees);

const employeesSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(loadEmployees.pending, (state) => {
      state.status = 'loading';
    });
    builder.addCase(loadEmployees.fulfilled, (state, action) => {
      state.status = 'succeeded';
      state.items = action.payload;
    });
    builder.addCase(loadEmployees.rejected, (state) => {
      state.status = 'failed';
    });
  },
});

export const employeesReducer = employeesSlice.reducer;
