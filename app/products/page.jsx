"use client";
import Navbar from "@/components/Navbar";
import { products } from "@/lib/products";
import { useState } from "react";

export default function ProductsPage(){
  const [selected, setSelected] = useState({});
  function addToCart(prod, variantIndex){
    const token = localStorage.getItem('token');
    if(!token){ window.location.href='/login'; return; }
    const cart = JSON.parse(localStorage.getItem('cart')||'[]');
    const v = prod.variants[variantIndex];
    cart.push({ productId: prod.id, name: prod.name, variantIndex, variantLabel: v.label, unitPrice: v.pricePaise, qty:1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart');
  }
  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-4">Products</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {products.map(p => (
            <div key={p.id} className="bg-white p-4 rounded shadow">
              <img src={p.img} alt={p.name} className="h-40 w-full object-contain mb-3"/>
              <h3 className="font-semibold">{p.name}</h3>
              <div className="mt-3 space-y-2">
                {p.variants.map((v, i) => (
                  <div key={i} className="flex justify-between items-center border rounded p-2">
                    <div>
                      <div>{v.label}</div>
                      <div className="text-sm text-gray-500">₹{(v.pricePaise/100).toFixed(2)}</div>
                    </div>
                    <button className="bg-brand text-white px-3 py-1 rounded" onClick={()=>addToCart(p,i)}>Add</button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
