"use client";
import Navbar from "@/components/Navbar";
import axios from "axios";
import { useEffect, useState } from "react";

export default function Checkout(){
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  useEffect(()=> { setCart(JSON.parse(localStorage.getItem('cart')||'[]')); setUser(JSON.parse(localStorage.getItem('user')||'null')); const s=document.createElement('script'); s.src='https://checkout.razorpay.com/v1/checkout.js'; document.body.appendChild(s); }, []);
  const totalPaise = cart.reduce((s,it)=> s + it.unitPrice * it.qty, 0);

  async function payNow(){
    if(!user){ alert('Please login'); window.location.href='/login'; return; }
    const res = await axios.post('/api/orders/create', { customerId: user._id, items: cart, totalAmount: totalPaise, customerSnapshot: { name:user.name, phone:user.phone, address_line:user.address_line, house_no:user.house_no, pincode:user.pincode }});
    const { razorpayOrderId, amount } = res.data;
    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || window.__NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: amount,
      currency: 'INR',
      order_id: razorpayOrderId,
      handler: async function(response) {
        await axios.post('/api/payments/verify', response);
        alert('Payment successful');
        localStorage.removeItem('cart');
        window.location.href = '/';
      },
      prefill: { name: user.name, email: user.email, contact: user.phone }
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  }

  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-4">Checkout</h2>
        <div className="bg-white p-4 rounded shadow">
          <div>Deliver to: {user ? `${user.name} - ${user.phone}` : 'Not logged in'}</div>
          <div className="mt-2">Total: ₹{(totalPaise/100).toFixed(2)}</div>
          <button onClick={payNow} className="mt-4 bg-brand text-white px-4 py-2 rounded">Pay Now</button>
        </div>
      </main>
    </>
  );
}
