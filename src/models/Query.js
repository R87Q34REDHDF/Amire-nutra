import mongoose from 'mongoose';

export const queryStatuses = ['new', 'in-progress', 'resolved'];

const QuerySchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 120 },
  email: { type: String, required: true, maxlength: 254 },
  company: { type: String, maxlength: 160 },
  phone: { type: String, maxlength: 32 },
  message: { type: String, required: true, maxlength: 6000 },
  service: { type: String, maxlength: 180 },
  status: { type: String, enum: queryStatuses, default: 'new', required: true },
}, { timestamps: true });

export default mongoose.models.Query || mongoose.model('Query', QuerySchema);
