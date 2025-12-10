import { connectDB } from "@/lib/mongodb";
import Order from "@/models/Order";
import crypto from "crypto";

export async function POST(req){
  await connectDB();
  const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = await req.json();
  const generated = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(razorpay_order_id + '|' + razorpay_payment_id)
    .digest('hex');
  if(generated !== razorpay_signature) return new Response(JSON.stringify({ error:'Invalid signature' }), { status:400 });
  const order = await Order.findOneAndUpdate({ razorpayOrderId: razorpay_order_id }, { status:'paid', razorpayPaymentId: razorpay_payment_id, razorpaySignature: razorpay_signature }, { new:true });
  return new Response(JSON.stringify({ ok:true, orderId: order._id }), { status:200 });
}
