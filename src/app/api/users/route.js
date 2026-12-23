import { ApiError, respond } from '@/lib/api';
import dbConnect from '@/lib/mongodb';
import { signingSecret, sessionResponse } from '@/lib/session';
import { emailAddress, field, phoneNumber, readBody } from '@/lib/validate';
import User from '@/models/User';

export async function POST(request) {
  return respond(async () => {
    const body = await readBody(request);
    const { password } = body;
    if (typeof password !== 'string' || Array.from(password).length < 8 ||
        !password.trim() || Buffer.byteLength(password) > 72) {
      throw new ApiError(400, 'Use at least 8 characters and no more than 72 bytes for your password.');
    }
    const profile = {
      name: field(body.name, 'Name', 120, true),
      email: emailAddress(body.email),
      company: field(body.company, 'Company', 160),
      phone: phoneNumber(body.phone),
      role: 'client',
      password,
    };
    const secret = signingSecret();
    await dbConnect();
    const user = await User.create(profile);
    return sessionResponse(user, secret);
  }, 201);
}
