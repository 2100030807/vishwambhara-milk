import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req){
  await connectDB();
  const { phone, password } = await req.json();
  if(!phone) return new Response(JSON.stringify({ error: 'Phone required' }), { status: 400 });
  const user = await User.findOne({ phone });
  if(!user) return new Response(JSON.stringify({ error: 'User not found' }), { status: 404 });

  if(password){
    const ok = await bcrypt.compare(password, user.passwordHash || '');
    if(!ok) return new Response(JSON.stringify({ error: 'Wrong password' }), { status: 401 });
  }
  const token = jwt.sign({ id: user._id, phone: user.phone }, process.env.JWT_SECRET, { expiresIn: '30d' });
  return new Response(JSON.stringify({ user, token }), { status: 200 });
}
