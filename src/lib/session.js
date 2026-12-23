import jwt from 'jsonwebtoken';
import User from '@/models/User';
import { ApiError } from './api';
import dbConnect from './mongodb';

export function signingSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || Buffer.byteLength(secret.trim()) < 32) {
    throw new ApiError(503, 'Sign-in service is not configured.');
  }
  return secret;
}

export function sessionResponse(user, secret) {
  const { _id, name, email, role } = user;
  const token = jwt.sign({ id: String(_id), role }, secret, {
    algorithm: 'HS256',
    expiresIn: role === 'admin' ? '8h' : '7d',
  });
  return { _id, name, email, role, token };
}

export async function requireUser(request, requiredRole) {
  const auth = request.headers.get('authorization') || '';
  const token = /^Bearer\s+(\S+)$/i.exec(auth)?.[1];
  const expired = new ApiError(401, 'Please sign in again.');
  if (!token) throw expired;
  const secret = signingSecret();
  let claims;
  try {
    claims = jwt.verify(token, secret, { algorithms: ['HS256'] });
  } catch {
    throw expired;
  }
  if (typeof claims?.id !== 'string' || !/^[a-f\d]{24}$/i.test(claims.id) ||
      typeof claims.exp !== 'number') throw expired;

  // Jobs and permissions can change after a token was issued.
  await dbConnect();
  const user = await User.findById(claims.id).select('_id role').lean();
  if (!user || claims.role !== user.role) throw expired;
  if (requiredRole && user.role !== requiredRole) {
    throw new ApiError(403, 'This account does not have access.');
  }
  return user;
}
