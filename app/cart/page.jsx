"use client";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CartPage(){
  const [cart, setCart] = useState([]);
  useEffect(()=> setCart(JSON.parse(localStorage.getItem('cart')||'[]')), []);
  function changeQty(i, delta){
    const c = [...cart]; c[i].qty = Math.max(1, c[i].qty + delta); setCart(c); localStorage.setItem('cart', JSON.stringify(c));
  }
  function removeItem(i){ const c=[...cart]; c.splice(i,1); setCart(c); localStorage.setItem('cart', JSON.stringify(c)); }
  const totalPaise = cart.reduce((s,it)=> s + it.unitPrice * it.qty, 0);
  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-4">Cart</h2>
        {cart.length===0 ? <p>Your cart is empty. <Link href="/products" className="text-brand underline">Shop</Link></p> : (
          <>
            {cart.map((it, idx) => (
              <div key={idx} className="flex justify-between items-center bg-white p-3 rounded shadow mb-3">
                <div>
                  <div className="font-medium">{it.name} — {it.variantLabel}</div>
                  <div className="text-sm text-gray-500">₹{(it.unitPrice/100).toFixed(2)}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={()=>changeQty(idx, -1)} className="px-2 border rounded">-</button>
                  <div>{it.qty}</div>
                  <button onClick={()=>changeQty(idx, 1)} className="px-2 border rounded">+</button>
                  <button onClick={()=>removeItem(idx)} className="ml-4 text-red-500">Remove</button>
                </div>
              </div>
            ))}
            <div className="flex justify-between items-center mt-4">
              <div>Total: <b>₹{(totalPaise/100).toFixed(2)}</b></div>
              <Link href="/checkout" className="bg-brand text-white px-4 py-2 rounded">Checkout</Link>
            </div>
          </>
        )}
      </main>
    </>
  );
}
