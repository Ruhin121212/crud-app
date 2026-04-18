"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditEmployee() {
  const router = useRouter();
  const params = useParams(); // ✅ FIX
  const id = params.id;

  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    position: "",
  });

  // 🔥 Fetch employee
  useEffect(() => {
    if (!id) return;

    const fetchEmployee = async () => {
      try {
        const res = await fetch(`/api/employees?id=${id}`);
        const data = await res.json();

        setFormData({
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          address: data.address || "",
          position: data.position || "",
        });

        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id]);

  // input handler
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await fetch(`/api/employees?id=${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      router.push("/");
      router.refresh();
    } catch (err) {
      console.log(err);
    }
  };

  if (loading) {
    return <div className="p-10">Loading...</div>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={handleSubmit} className="bg-white p-6 w-[400px] shadow">

        <input name="name" value={formData.name} onChange={handleChange} className="border p-2 w-full mb-2" />
        <input name="email" value={formData.email} onChange={handleChange} className="border p-2 w-full mb-2" />
        <input name="phone" value={formData.phone} onChange={handleChange} className="border p-2 w-full mb-2" />
        <input name="address" value={formData.address} onChange={handleChange} className="border p-2 w-full mb-2" />
        <input name="position" value={formData.position} onChange={handleChange} className="border p-2 w-full mb-4" />

        <button className="bg-orange-500 text-white px-4 py-2 w-full">
          Update Employee
        </button>

      </form>
    </div>
  );
}