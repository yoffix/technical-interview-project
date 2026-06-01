import { Link, useParams } from 'react-router-dom';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import { selectDecoratedBookings } from '../store/selectors';
import { cancelBookingThunk } from '../store/slices/bookingsSlice';
import { useBootstrap } from './useBootstrap';
import sharedStyles from './shared.module.css';

export function BookingDetailsPage() {
  useBootstrap();
  const { bookingId } = useParams();
  const dispatch = useAppDispatch();
  const booking = useAppSelector((state) =>
    selectDecoratedBookings(state).find((item) => item.id === bookingId),
  );

  if (!booking) {
    return (
      <section className={sharedStyles.card}>
        <p>Booking not found.</p>
      </section>
    );
  }

  return (
    <section className={sharedStyles.stack}>
      <div>
        <h2>Booking Details</h2>
        <p>Review booking information and cancel if needed.</p>
      </div>

      <article className={sharedStyles.card}>
        <p>
          <strong>Employee:</strong> {booking.employeeName}
        </p>
        <p>
          <strong>Room:</strong> {booking.roomName}
        </p>
        <p>
          <strong>Time:</strong> {new Date(booking.startTime).toLocaleString()}{' '}
          - {new Date(booking.endTime).toLocaleString()}
        </p>
        <p>
          <strong>Status:</strong> {booking.status}
        </p>
        <div className={sharedStyles.buttonRow}>
          <button
            className={sharedStyles.dangerButton}
            disabled={booking.status === 'cancelled'}
            onClick={() => void dispatch(cancelBookingThunk(booking.id))}
            type="button"
          >
            Cancel booking
          </button>
          <Link to="/">Back to dashboard</Link>
        </div>
      </article>
    </section>
  );
}
