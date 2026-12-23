import { requireRecord, respond } from '@/lib/api';
import { requireUser } from '@/lib/session';
import { readBody, recordId, statusValue } from '@/lib/validate';
import Query, { queryStatuses } from '@/models/Query';

export async function PUT(request, { params }) {
  return respond(async () => {
    await requireUser(request, 'admin');
    const id = recordId((await params).id);
    const status = statusValue((await readBody(request)).status, queryStatuses);
    const enquiry = await Query.findByIdAndUpdate(id, { $set: { status } }, {
      returnDocument: 'after',
      runValidators: true,
    });
    return requireRecord(enquiry);
  });
}
