import { ApiError, respond } from '@/lib/api';
import dbConnect from '@/lib/mongodb';
import { requireUser } from '@/lib/session';
import { emailAddress, field, phoneNumber, readBody, requireObject } from '@/lib/validate';
import Order from '@/models/Order';

export async function POST(request) {
  return respond(async () => {
    const body = await readBody(request);
    const details = requireObject(body.details ?? {});
    const { quantity, totalPrice } = body;
    if (!Number.isSafeInteger(quantity) || quantity < 1) {
      throw new ApiError(400, 'Enter a positive whole number of units.');
    }
    if (totalPrice != null && (!Number.isFinite(totalPrice) ||
        totalPrice < 0 || totalPrice > Number.MAX_SAFE_INTEGER)) {
      throw new ApiError(400, 'Check the estimated price.');
    }
    const quote = {
      customerName: field(body.customerName, 'Name', 120, true),
      email: emailAddress(body.email),
      productType: field(body.productType, 'Product type', 180, true),
      formula: field(body.formula, 'Formula', 4000),
      quantity,
      packaging: field(body.packaging, 'Packaging', 180),
      totalPrice: totalPrice ?? undefined,
      priceIsEstimate: true,
      details: {
        phone: phoneNumber(details.phone),
        brandName: field(details.brandName, 'Brand name', 160),
        quantityTier: field(details.quantityTier, 'Quantity tier', 40),
        specialNotes: field(details.specialNotes, 'Special notes', 4000),
      },
    };
    // A submitted email or ID never grants ownership of a project.
    if (request.headers.has('authorization')) {
      const user = await requireUser(request);
      if (user.role === 'client') quote.user = user._id;
    } else {
      await dbConnect();
    }
    const { _id, status } = await Order.create(quote);
    return { _id, status };
  }, 201);
}

export async function GET(request) {
  return respond(async () => {
    await requireUser(request, 'admin');
    return Order.find({}).sort({ createdAt: -1 }).lean();
  });
}
