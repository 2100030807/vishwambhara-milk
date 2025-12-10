"use client";
import { useEffect, useState } from "react";

export default function CityPopup() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const c = localStorage.getItem("selectedCity");
    if (!c) setShow(true);
  }, []);
  function choose() {
    localStorage.setItem("selectedCity", "Guntur");
    setShow(false);
  }
  if (!show) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-80 text-center shadow-lg">
        <h3 className="text-xl font-semibold">Choose your city</h3>
        <p className="mt-2 text-sm text-gray-600">We currently deliver only in Guntur.</p>
        <button onClick={choose} className="mt-4 w-full bg-brand text-white py-2 rounded-lg">Guntur</button>
      </div>
    </div>
  );
}
