import mongoose from 'mongoose';
import { ApiError } from './api';

const cache = globalThis.admireMongo ??= { pending: null };

export default async function dbConnect() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) throw new ApiError(503, 'Database service is not configured.');
  if (mongoose.connection.readyState === 1) return mongoose;

  // Share concurrent attempts, but allow a later request to retry after failure.
  if (!cache.pending) {
    cache.pending = mongoose.connect(uri, {
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000,
    }).finally(() => {
      cache.pending = null;
    });
  }
  try {
    return await cache.pending;
  } catch {
    throw new ApiError(503, 'Database service is unavailable. Please try again.');
  }
}
