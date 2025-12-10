import { connectDB } from "@/lib/mongodb";
import Order from "@/models/Order";
import Razorpay from "razorpay";

const rzp = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

export async function POST(req){
  await connectDB();
  const body = await req.json();
  const { customerId, items, totalAmount, customerSnapshot } = body;
  if(!customerId || !items || !totalAmount) return new Response(JSON.stringify({ error:'Invalid' }), { status:400 });

  const order = await Order.create({ customerId, customerSnapshot, items, totalAmount, status:'pending' });
  const options = { amount: totalAmount, currency: 'INR', receipt: `rcpt_${order._id}`, payment_capture: 1 };
  const razorOrder = await rzp.orders.create(options);
  order.razorpayOrderId = razorOrder.id;
  await order.save();

  return new Response(JSON.stringify({ orderId: order._id, razorpayOrderId: razorOrder.id, amount: options.amount }), { status: 200 });
}
