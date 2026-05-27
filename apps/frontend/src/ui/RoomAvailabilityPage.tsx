import type { FormEvent } from 'react';
import { useState } from 'react';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loadAvailability } from '../store/slices/availabilitySlice';
import { useBootstrap } from './useBootstrap';
import sharedStyles from './shared.module.css';

export function RoomAvailabilityPage() {
  useBootstrap();
  const dispatch = useAppDispatch();
  const rooms = useAppSelector((state) => state.rooms.items);
  const availability = useAppSelector((state) => state.availability.current);
  const status = useAppSelector((state) => state.availability.status);
  const [roomId, setRoomId] = useState('room-1');
  const [startTime, setStartTime] = useState('2026-05-27T09:00');
  const [endTime, setEndTime] = useState('2026-05-27T10:00');

  async function handleCheck(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await dispatch(
      loadAvailability({
        roomId,
        startTime: new Date(startTime).toISOString(),
        endTime: new Date(endTime).toISOString(),
      }),
    );
  }

  return (
    <section className={sharedStyles.stack}>
      <div>
        <h2>Room Availability</h2>
        <p>Check if a room is free for a specific time range.</p>
      </div>

      <form className={sharedStyles.card} onSubmit={handleCheck}>
        <div className={sharedStyles.stack}>
          <div className={sharedStyles.field}>
            <label htmlFor="availability-room">Room</label>
            <select
              id="availability-room"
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
            <label htmlFor="availability-start">Start time</label>
            <input
              id="availability-start"
              type="datetime-local"
              value={startTime}
              onChange={(event) => setStartTime(event.target.value)}
            />
          </div>

          <div className={sharedStyles.field}>
            <label htmlFor="availability-end">End time</label>
            <input
              id="availability-end"
              type="datetime-local"
              value={endTime}
              onChange={(event) => setEndTime(event.target.value)}
            />
          </div>

          <div className={sharedStyles.buttonRow}>
            <button className={sharedStyles.primaryButton} type="submit">
              Check availability
            </button>
          </div>

          {status === 'loading' && <p>Checking...</p>}
          {availability && (
            <p
              className={
                availability.available
                  ? sharedStyles.success
                  : sharedStyles.error
              }
            >
              {availability.available ? 'Available' : 'Unavailable'}
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
