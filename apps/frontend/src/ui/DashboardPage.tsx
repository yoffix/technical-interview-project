import { Link } from 'react-router-dom';

import { scenarioFlags } from '../scenario';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectFilteredBookings } from '../store/selectors';
import {
  setEmployeeFilter,
  setQueryFilter,
  setRoomFilter,
} from '../store/slices/bookingsSlice';
import { useBootstrap } from './useBootstrap';
import sharedStyles from './shared.module.css';

export function DashboardPage() {
  useBootstrap();
  const dispatch = useAppDispatch();
  const bookings = useAppSelector(selectFilteredBookings);
  const employees = useAppSelector((state) => state.employees.items);
  const rooms = useAppSelector((state) => state.rooms.items);
  const { employeeId, roomId, query } = useAppSelector(
    (state) => state.bookings.activeFilters,
  );
  const status = useAppSelector((state) => state.bookings.status);
  const error = useAppSelector((state) => state.bookings.error);

  return (
    <section className={sharedStyles.stack}>
      <div>
        <h2>Dashboard</h2>
        <p>Review current bookings and filter by employee or room.</p>
      </div>

      <div className={sharedStyles.card}>
        <div className={sharedStyles.toolbar}>
          <div className={sharedStyles.field}>
            <label htmlFor="employee-filter">Employee</label>
            <select
              id="employee-filter"
              value={employeeId}
              onChange={(event) =>
                dispatch(setEmployeeFilter(event.target.value))
              }
            >
              <option value="">All employees</option>
              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.name}
                </option>
              ))}
            </select>
          </div>

          <div className={sharedStyles.field}>
            <label htmlFor="room-filter">Room</label>
            <select
              id="room-filter"
              value={roomId}
              onChange={(event) => dispatch(setRoomFilter(event.target.value))}
            >
              <option value="">All rooms</option>
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name}
                </option>
              ))}
            </select>
          </div>

          {!scenarioFlags.searchFeatureDisabled ? (
            <div className={sharedStyles.field}>
              <label htmlFor="booking-query">Search</label>
              <input
                id="booking-query"
                value={query}
                placeholder="Employee or room"
                onChange={(event) =>
                  dispatch(setQueryFilter(event.target.value))
                }
              />
            </div>
          ) : (
            <div className={sharedStyles.field}>
              <label>Search</label>
              <input
                disabled
                placeholder="Scenario 5 disables this field"
                value={query}
                readOnly
              />
            </div>
          )}
        </div>

        {status === 'loading' && <p>Loading bookings...</p>}
        {status === 'failed' && <p className={sharedStyles.error}>{error}</p>}

        {status === 'succeeded' && (
          <div className={sharedStyles.list}>
            {bookings.map((booking) => (
              <article key={booking.id} className={sharedStyles.listItem}>
                <strong>{booking.roomName}</strong>
                <span>{booking.employeeName}</span>
                <span>
                  {new Date(booking.startTime).toLocaleString()} -{' '}
                  {new Date(booking.endTime).toLocaleString()}
                </span>
                <span>Status: {booking.status}</span>
                <Link to={`/bookings/${booking.id}`}>View details</Link>
              </article>
            ))}
            {bookings.length === 0 && (
              <p>No bookings match the active filters.</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
