"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddEmployee() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    position: "",
  });

  const [loading, setLoading] = useState(false); // 🔥 for button state

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/employees", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      await res.json(); // ✅ wait for server

      // ✅ go back and force refresh
      router.push("/");
      router.refresh();

    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="w-full max-w-xl border rounded-lg p-8 shadow-sm">

        <h1 className="text-2xl font-semibold mb-6 text-center">
          Add New Employee
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input type="text" name="name" placeholder="Name" onChange={handleChange} className="w-full border p-3 rounded" required />
          <input type="email" name="email" placeholder="Email" onChange={handleChange} className="w-full border p-3 rounded" required />
          <input type="text" name="phone" placeholder="Phone" onChange={handleChange} className="w-full border p-3 rounded" required />
          <input type="text" name="address" placeholder="Address" onChange={handleChange} className="w-full border p-3 rounded" required />
          <input type="text" name="position" placeholder="Position" onChange={handleChange} className="w-full border p-3 rounded" required />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#ED8C4B] text-white py-3 rounded font-medium hover:opacity-90 transition"
          >
            {loading ? "Saving..." : "Save Employee"}
          </button>

        </form>

      </div>
    </div>
  );
}