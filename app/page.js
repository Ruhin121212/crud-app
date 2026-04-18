"use client";

import { useEffect, useState } from "react";
import Link from "next/link";


export default function Home() {
  const [employees, setEmployees] = useState([]);

  // 🔥 Fetch data from MongoDB API
  useEffect(() => {
    fetch("/api/employees")
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.log("Error fetching:", err));
  }, []);



//delete function
const handleDelete = async (id) => {
  try {
    await fetch(`/api/employees?id=${id}`, {
      method: "DELETE",
    });

    // remove from UI instantly
    setEmployees((prev) => prev.filter((emp) => emp._id !== id));
  } catch (error) {
    console.log("Delete error:", error);
  }
};




  return (
    <div className="min-h-screen bg-white text-gray-900">

      {/* Container */}
      <div className="max-w-[1600px] mx-auto px-6 py-10">

        {/* Header */}
        <div className="flex items-center justify-between mb-8 border-b pb-4">
          <h1 className="text-3xl font-semibold text-black">
            Employee Information
          </h1>

          {/* Add New Button */}
          <Link href="/add">
            <button className="bg-[#ED8C4B] text-white px-5 py-2 rounded-md font-medium hover:opacity-90 transition">
              + Add New
            </button>
          </Link>
        </div>

        {/* Table Wrapper */}
        <div className="border border-gray-200 rounded-lg overflow-hidden shadow-sm">

          <table className="w-full text-sm">

            {/* Head */}
            <thead className="bg-gray-100 text-black">
              <tr className="text-left">
                <th className="px-6 py-3 font-semibold">Name</th>
                <th className="px-6 py-3 font-semibold">Email</th>
                <th className="px-6 py-3 font-semibold">Phone</th>
                <th className="px-6 py-3 font-semibold">Address</th>
                <th className="px-6 py-3 font-semibold">Position</th>
                <th className="px-6 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {employees.map((emp) => (
                <tr
                  key={emp._id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4 font-medium">{emp.name}</td>
                  <td className="px-6 py-4 text-gray-700">{emp.email}</td>
                  <td className="px-6 py-4 text-gray-700">{emp.phone}</td>
                  <td className="px-6 py-4 text-gray-700">{emp.address}</td>
                  <td className="px-6 py-4 text-gray-700">{emp.position}</td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-right space-x-4">
                    <Link href={`/edit/${emp._id}`}>
  <button className="text-[#ED8C4B] font-medium hover:underline">
    Update
  </button>
</Link>
                    <button
  onClick={() => handleDelete(emp._id)}
  className="text-black font-medium hover:text-red-500 transition"
>
  Delete
</button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
}