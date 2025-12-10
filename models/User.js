import mongoose from 'mongoose';
const UserSchema = new mongoose.Schema({
  name: String,
  phone: { type: String, unique: true },
  email: String,
  city: { type: String, default: 'Guntur' },
  house_no: String,
  address_line: String,
  pincode: String,
  passwordHash: String,
  lat: Number,
  lng: Number,
  createdAt: { type: Date, default: Date.now }
});
export default mongoose.models.User || mongoose.model('User', UserSchema);
