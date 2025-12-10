import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req) {
  await connectDB();
  const body = await req.json();
  const { name, phone, email, city, house_no, address_line, pincode, password } = body;
  if(!name || !phone) return new Response(JSON.stringify({ error: 'Name & phone required' }), { status: 400 });

  const existing = await User.findOne({ phone });
  const passwordHash = password ? await bcrypt.hash(password, 10) : undefined;

  let user;
  if(existing){
    existing.name = name; existing.email = email; existing.city = city || 'Guntur';
    existing.house_no = house_no; existing.address_line = address_line; existing.pincode = pincode;
    if(passwordHash) existing.passwordHash = passwordHash;
    user = await existing.save();
  } else {
    user = await User.create({ name, phone, email, city: city || 'Guntur', house_no, address_line, pincode, passwordHash });
  }

  const token = jwt.sign({ id: user._id, phone: user.phone }, process.env.JWT_SECRET, { expiresIn: '30d' });
  return new Response(JSON.stringify({ user, token }), { status: 201 });
}
