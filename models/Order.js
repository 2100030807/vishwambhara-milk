import mongoose from 'mongoose';
const OrderItemSchema = new mongoose.Schema({
  productId: String,
  variantIndex: Number,
  name: String,
  unitPrice: Number,
  quantity: Number
});
const OrderSchema = new mongoose.Schema({
  customerId: mongoose.Types.ObjectId,
  customerSnapshot: Object,
  items: [OrderItemSchema],
  totalAmount: Number,
  status: { type: String, default: 'pending' },
  razorpayOrderId: String,
  razorpayPaymentId: String,
  razorpaySignature: String,
  createdAt: { type: Date, default: Date.now }
});
export default mongoose.models.Order || mongoose.model('Order', OrderSchema);
