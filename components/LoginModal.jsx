"use client";
import { useState } from "react";
import axios from "axios";

export default function LoginModal({ onClose, onLogin }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", house_no: "", address_line: "", pincode: "", password: ""});
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      // register or upsert
      const res = await axios.post('/api/auth/register/route', form).catch(()=>null);
      // if API route path uses route.js, call '/api/auth/register' instead
      const response = await axios.post('/api/auth/register', form);
      const { user, token } = response.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      onLogin && onLogin(user);
      setLoading(false);
      onClose();
    } catch(err) {
      console.error(err);
      alert(err.response?.data?.error || 'Error during register');
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <form onSubmit={submit} className="bg-white p-6 rounded-lg w-96 shadow">
        <h3 className="text-lg font-semibold mb-3">Login / Register</h3>
        <input required placeholder="Name" className="w-full p-2 border rounded mb-2" value={form.name} onChange={e=>setForm({...form, name:e.target.value})}/>
        <input required placeholder="Phone" className="w-full p-2 border rounded mb-2" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})}/>
        <input placeholder="Email" className="w-full p-2 border rounded mb-2" value={form.email} onChange={e=>setForm({...form, email:e.target.value})}/>
        <input placeholder="House No" className="w-full p-2 border rounded mb-2" value={form.house_no} onChange={e=>setForm({...form, house_no:e.target.value})}/>
        <input placeholder="Address" className="w-full p-2 border rounded mb-2" value={form.address_line} onChange={e=>setForm({...form, address_line:e.target.value})}/>
        <input placeholder="Pincode" className="w-full p-2 border rounded mb-2" value={form.pincode} onChange={e=>setForm({...form, pincode:e.target.value})}/>
        <input type="password" placeholder="Password" className="w-full p-2 border rounded mb-2" value={form.password} onChange={e=>setForm({...form, password:e.target.value})}/>
        <div className="flex gap-2">
          <button disabled={loading} className="bg-brand text-white px-4 py-2 rounded">{loading ? 'Saving...' : 'Continue'}</button>
          <button type="button" onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
        </div>
      </form>
    </div>
  );
}
