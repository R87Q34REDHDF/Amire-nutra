import mongoose from 'mongoose';

export const orderStatuses = ['pending', 'processing', 'completed', 'cancelled'];

const OrderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  customerName: { type: String, required: true, maxlength: 120 },
  email: { type: String, required: true, maxlength: 254 },
  productType: { type: String, required: true, maxlength: 180 },
  formula: { type: String, maxlength: 4000 },
  quantity: { type: Number, required: true, min: 1, validate: Number.isSafeInteger },
  packaging: { type: String, maxlength: 180 },
  status: { type: String, enum: orderStatuses, default: 'pending', required: true },
  // A browser estimate is never an authorized charge or a quoted invoice.
  totalPrice: { type: Number, min: 0, max: Number.MAX_SAFE_INTEGER },
  priceIsEstimate: { type: Boolean, default: true },
  details: {
    phone: { type: String, maxlength: 32 },
    brandName: { type: String, maxlength: 160 },
    quantityTier: { type: String, maxlength: 40 },
    specialNotes: { type: String, maxlength: 4000 },
  },
}, { timestamps: true });

OrderSchema.index({ user: 1, createdAt: -1 });
export default mongoose.models.Order || mongoose.model('Order', OrderSchema);
