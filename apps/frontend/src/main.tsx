import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import { AppLayout } from './ui/AppLayout';
import { BookingDetailsPage } from './ui/BookingDetailsPage';
import { CreateBookingPage } from './ui/CreateBookingPage';
import { DashboardPage } from './ui/DashboardPage';
import './ui/global.css';
import { RoomAvailabilityPage } from './ui/RoomAvailabilityPage';
import { store } from './store/store';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'bookings/new', element: <CreateBookingPage /> },
      { path: 'bookings/:bookingId', element: <BookingDetailsPage /> },
      { path: 'availability', element: <RoomAvailabilityPage /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>,
);
