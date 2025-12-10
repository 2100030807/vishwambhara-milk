"use client";
import { useState, useEffect } from "react";

export default function CityPopup() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const selectedCity = localStorage.getItem("city");
    if (!selectedCity) {
      setShow(true);
    }
  }, []);

  const selectCity = () => {
    localStorage.setItem("city", "Guntur");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-80 text-center animate-fadeIn">
        <h2 className="text-xl font-semibold mb-4">Select Your City</h2>
        <p className="mb-4">We currently deliver only in <b>Guntur</b>.</p>
        <button
          onClick={selectCity}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full hover:bg-blue-700 transition"
        >
          Choose Guntur
        </button>
      </div>
    </div>
  );
}
