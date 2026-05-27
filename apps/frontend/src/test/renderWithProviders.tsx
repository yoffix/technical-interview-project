import type { PropsWithChildren, ReactNode } from 'react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import { availabilityReducer } from '../store/slices/availabilitySlice';
import { bookingsReducer } from '../store/slices/bookingsSlice';
import { employeesReducer } from '../store/slices/employeesSlice';
import { roomsReducer } from '../store/slices/roomsSlice';

export function renderWithProviders(ui: ReactNode, preloadedState?: object) {
  const store = configureStore({
    reducer: {
      bookings: bookingsReducer,
      employees: employeesReducer,
      rooms: roomsReducer,
      availability: availabilityReducer,
    },
    preloadedState,
  });

  function Wrapper({ children }: PropsWithChildren) {
    return (
      <Provider store={store}>
        <MemoryRouter>{children}</MemoryRouter>
      </Provider>
    );
  }

  return { store, ...render(ui, { wrapper: Wrapper }) };
}
