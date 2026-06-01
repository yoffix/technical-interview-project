import { NavLink, Outlet } from 'react-router-dom';

import styles from './AppLayout.module.css';

export function AppLayout() {
  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div>
          <p className={styles.kicker}>Yoffix</p>
          <h1>Workspace Booking</h1>
          <p className={styles.copy}>
            Interview-sized module for rooms, bookings, and live debugging.
          </p>
        </div>
        <nav className={styles.nav}>
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/bookings/new">Create Booking</NavLink>
          <NavLink to="/availability">Room Availability</NavLink>
        </nav>
      </aside>
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}
