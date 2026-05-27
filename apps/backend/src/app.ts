import path from 'node:path';
import { fileURLToPath } from 'node:url';

import type { BookingInput } from '@yoffix/shared';
import cors from 'cors';
import express from 'express';

import {
  cancelBooking,
  createBooking,
  getAvailability,
  listBookings,
} from './booking-service.js';
import { db } from './data.js';
import { ApiError } from './errors.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendDist = path.resolve(__dirname, '../../frontend/dist');

export function createApiNotFoundError(method: string, url: string) {
  return new ApiError(404, {
    code: 'NOT_FOUND',
    message: `API route not found: ${method} ${url}`,
  });
}

export function createApp() {
  const app = express();
  const api = express.Router();

  app.use(cors());
  app.use(express.json());

  api.get('/health', (_request, response) => {
    response.json({ status: 'ok' });
  });

  api.get('/employees', (_request, response) => {
    response.json(db.employees);
  });

  api.get('/rooms', (_request, response) => {
    response.json(db.rooms);
  });

  api.get('/bookings', (_request, response) => {
    response.json(listBookings());
  });

  api.post('/bookings', async (request, response) => {
    const scenario = process.env.INTERVIEW_SCENARIO ?? 'baseline';

    if (scenario === 'scenario-2') {
      await new Promise((resolve) => setTimeout(resolve, 350));
    }

    const booking = createBooking(request.body as Partial<BookingInput>);
    response.status(201).json(booking);
  });

  api.delete('/bookings/:id', (request, response) => {
    const booking = cancelBooking(request.params.id);
    response.json(booking);
  });

  api.get('/availability', (request, response) => {
    const roomId = String(request.query.roomId ?? '');
    const startTime = String(request.query.startTime ?? '');
    const endTime = String(request.query.endTime ?? '');

    if (!roomId || !startTime || !endTime) {
      throw new ApiError(400, {
        code: 'VALIDATION_ERROR',
        message: 'Availability query is incomplete.',
        details: ['roomId, startTime, and endTime are required.'],
      });
    }

    if (startTime >= endTime) {
      throw new ApiError(400, {
        code: 'VALIDATION_ERROR',
        message: 'Start time must be before end time.',
      });
    }

    response.json(getAvailability(roomId, startTime, endTime));
  });

  api.use((request, _response, next) => {
    next(createApiNotFoundError(request.method, request.originalUrl));
  });

  app.use('/api', api);

  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(frontendDist));
    app.get('*', (_request, response) => {
      response.sendFile(path.join(frontendDist, 'index.html'));
    });
  }

  app.use(
    (
      error: unknown,
      _request: express.Request,
      response: express.Response,
      next: express.NextFunction,
    ) => {
      void next;

      if (error instanceof ApiError) {
        return response.status(error.status).json(error.payload);
      }

      return response.status(500).json({
        code: 'INTERNAL_ERROR',
        message: 'Unexpected server error.',
      });
    },
  );

  return app;
}
