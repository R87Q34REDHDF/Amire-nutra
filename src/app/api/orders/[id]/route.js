import { requireRecord, respond } from '@/lib/api';
import { requireUser } from '@/lib/session';
import { readBody, recordId, statusValue } from '@/lib/validate';
import Order, { orderStatuses } from '@/models/Order';

export async function PUT(request, { params }) {
  return respond(async () => {
    await requireUser(request, 'admin');
    const id = recordId((await params).id);
    const status = statusValue((await readBody(request)).status, orderStatuses);
    const order = await Order.findByIdAndUpdate(id, { $set: { status } }, {
      returnDocument: 'after',
      runValidators: true,
    });
    return requireRecord(order);
  });
}

export async function DELETE(request, { params }) {
  return respond(async () => {
    await requireUser(request, 'admin');
    const id = recordId((await params).id);
    const record = await Order.findByIdAndDelete(id).select('_id');
    return requireRecord(record);
  });
}
