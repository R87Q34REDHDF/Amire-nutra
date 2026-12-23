import { respond } from '@/lib/api';
import dbConnect from '@/lib/mongodb';
import { requireUser } from '@/lib/session';
import { emailAddress, field, phoneNumber, readBody } from '@/lib/validate';
import Query from '@/models/Query';

export async function POST(request) {
  return respond(async () => {
    const body = await readBody(request);
    const enquiry = {
      name: field(body.name, 'Name', 120, true),
      email: emailAddress(body.email),
      phone: phoneNumber(body.phone),
      company: field(body.company, 'Company', 160),
      message: field(body.message, 'Message', 6000, true),
      service: field(body.service, 'Service', 180),
    };
    await dbConnect();
    const { _id, status } = await Query.create(enquiry);
    return { _id, status };
  }, 201);
}

export async function GET(request) {
  return respond(async () => {
    await requireUser(request, 'admin');
    return Query.find({}).sort({ createdAt: -1 }).lean();
  });
}
