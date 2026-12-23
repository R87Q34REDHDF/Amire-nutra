import { respond } from '@/lib/api';
import { requireUser } from '@/lib/session';
import Order from '@/models/Order';

export async function GET(request) {
  return respond(async () => {
    const client = await requireUser(request, 'client');
    return Order.find({ user: client._id })
      .select('customerName productType quantity packaging formula status totalPrice priceIsEstimate details.brandName details.quantityTier createdAt updatedAt')
      .sort({ createdAt: -1 })
      .lean();
  });
}
