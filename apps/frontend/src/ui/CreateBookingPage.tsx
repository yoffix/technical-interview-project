import type { FormEvent } from 'react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { shouldBlockConcurrentBookingCreate } from '../scenario';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { createBookingThunk } from '../store/slices/bookingsSlice';
import { loadAvailability } from '../store/slices/availabilitySlice';
import { useBootstrap } from './useBootstrap';
import sharedStyles from './shared.module.css';

export function CreateBookingPage() {
  useBootstrap();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const employees = useAppSelector((state) => state.employees.items);
  const rooms = useAppSelector((state) => state.rooms.items);
  const availability = useAppSelector((state) => state.availability.current);
  const availabilityStatus = useAppSelector(
    (state) => state.availability.status,
  );
  const createStatus = useAppSelector((state) => state.bookings.createStatus);
  const createError = useAppSelector((state) => state.bookings.createError);
  const [employeeId, setEmployeeId] = useState('emp-1');
  const [roomId, setRoomId] = useState('room-1');
  const [startTime, setStartTime] = useState('2026-05-27T09:00');
  const [endTime, setEndTime] = useState('2026-05-27T10:00');

  useEffect(() => {
    if (!roomId || !startTime || !endTime) {
      return;
    }

    void dispatch(
      loadAvailability({
        roomId,
        startTime: new Date(startTime).toISOString(),
        endTime: new Date(endTime).toISOString(),
      }),
    );
  }, [dispatch, endTime, roomId, startTime]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const action = await dispatch(
      createBookingThunk({
        employeeId,
        roomId,
        startTime: new Date(startTime).toISOString(),
        endTime: new Date(endTime).toISOString(),
      }),
    );

    if (createBookingThunk.fulfilled.match(action)) {
      navigate('/');
    }
  }

  return (
    <section className={sharedStyles.stack}>
      <div>
        <h2>Create Booking</h2>
        <p>
          Create a new room booking and review availability before submitting.
        </p>
      </div>

      <form className={sharedStyles.card} onSubmit={handleSubmit}>
        <div className={sharedStyles.stack}>
          <div className={sharedStyles.field}>
            <label htmlFor="employeeId">Employee</label>
            <select
              id="employeeId"
              value={employeeId}
              onChange={(event) => setEmployeeId(event.target.value)}
            >
              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.name}
                </option>
              ))}
            </select>
          </div>

          <div className={sharedStyles.field}>
            <label htmlFor="roomId">Room</label>
            <select
              id="roomId"
              value={roomId}
              onChange={(event) => setRoomId(event.target.value)}
            >
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name}
                </option>
              ))}
            </select>
          </div>

          <div className={sharedStyles.field}>
            <label htmlFor="startTime">Start time</label>
            <input
              id="startTime"
              type="datetime-local"
              value={startTime}
              onChange={(event) => setStartTime(event.target.value)}
            />
          </div>

          <div className={sharedStyles.field}>
            <label htmlFor="endTime">End time</label>
            <input
              id="endTime"
              type="datetime-local"
              value={endTime}
              onChange={(event) => setEndTime(event.target.value)}
            />
          </div>

          <div className={sharedStyles.card}>
            <h3>Availability</h3>
            {availabilityStatus === 'loading' && (
              <p>Checking availability...</p>
            )}
            {availability && (
              <p
                className={
                  availability.available
                    ? sharedStyles.success
                    : sharedStyles.error
                }
              >
                {availability.available
                  ? 'Room is available for the selected time.'
                  : 'Room is not available for the selected time.'}
              </p>
            )}
          </div>

          {createError && <p className={sharedStyles.error}>{createError}</p>}

          <div className={sharedStyles.buttonRow}>
            <button
              className={sharedStyles.primaryButton}
              disabled={
                shouldBlockConcurrentBookingCreate() &&
                createStatus === 'loading'
              }
              type="submit"
            >
              {createStatus === 'loading' ? 'Creating...' : 'Create booking'}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
