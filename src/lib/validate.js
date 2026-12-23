import { ApiError } from './api';

export function requireObject(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new ApiError(400, 'Expected a JSON object.');
  }
  return value;
}

export async function readBody(request) {
  const contentType = request.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
  if (contentType !== 'application/json') {
    throw new ApiError(415, 'Send this request as JSON.');
  }
  const limit = 64 * 1024;
  if (Number(request.headers.get('content-length')) > limit) {
    throw new ApiError(413, 'Please shorten the request.');
  }
  const body = await request.text();
  if (Buffer.byteLength(body) > limit) throw new ApiError(413, 'Please shorten the request.');
  let data;
  try {
    data = JSON.parse(body);
  } catch {
    throw new ApiError(400, 'Invalid JSON.');
  }
  return requireObject(data);
}

export function field(value, label, maxLength, required = false) {
  if (value == null || (typeof value === 'string' && !value.trim())) {
    if (required) throw new ApiError(400, label + ' is required.');
    return undefined;
  }
  if (typeof value !== 'string' || value.trim().length > maxLength) {
    throw new ApiError(400, 'Check the ' + label.toLowerCase() + ' field.');
  }
  return value.trim();
}

export function emailAddress(value) {
  const email = field(value, 'Email', 254, true).toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    throw new ApiError(400, 'Enter a valid email address.');
  }
  return email;
}

export function phoneNumber(value) {
  const phone = field(value, 'Phone', 32);
  if (phone && (!/^\+?[\d ().-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, '')))) {
    throw new ApiError(400, 'Enter a valid phone number with country code.');
  }
  return phone;
}

export function recordId(value) {
  if (typeof value !== 'string' || !/^[a-f\d]{24}$/i.test(value)) {
    throw new ApiError(400, 'Invalid record ID.');
  }
  return value;
}

export function statusValue(value, allowed) {
  if (!allowed.includes(value)) throw new ApiError(400, 'Choose a valid status.');
  return value;
}
