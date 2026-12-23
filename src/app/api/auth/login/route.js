import { ApiError, respond } from '@/lib/api';
import dbConnect from '@/lib/mongodb';
import { signingSecret, sessionResponse } from '@/lib/session';
import { emailAddress, readBody } from '@/lib/validate';
import User from '@/models/User';

export async function POST(request) {
  return respond(async () => {
    const body = await readBody(request);
    const email = emailAddress(body.email);
    const invalid = new ApiError(401, 'Invalid email or password.');
    if (typeof body.password !== 'string' || !body.password) throw invalid;

    const secret = signingSecret();
    await dbConnect();
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.matchPassword(body.password))) throw invalid;
    return sessionResponse(user, secret);
  });
}
