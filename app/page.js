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

  // delete function
  const handleDelete = async (id) => {
    try {
      await fetch(`/api/employees?id=${id}`, {
        method: "DELETE",
      });

      setEmployees((prev) => prev.filter((emp) => emp._id !== id));
    } catch (error) {
      console.log("Delete error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900">

      {/* Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 border-b pb-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Employee Information
          </h1>

          <Link href="/add">
            <button className="bg-gradient-to-r from-orange-500 to-orange-400 text-white px-5 py-2 rounded-lg font-medium shadow-md hover:shadow-lg hover:scale-[1.02] transition">
              + Add New
            </button>
          </Link>
        </div>

        {/* ================= DESKTOP/TABLET TABLE ================= */}
        <div className="hidden md:block border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-gray-700">
              <tr className="text-left">
                <th className="px-6 py-3 font-semibold">Name</th>
                <th className="px-6 py-3 font-semibold">Email</th>
                <th className="px-6 py-3 font-semibold">Phone</th>
                <th className="px-6 py-3 font-semibold">Address</th>
                <th className="px-6 py-3 font-semibold">Position</th>
                <th className="px-6 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((emp) => (
                <tr
                  key={emp._id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4 font-medium">{emp.name}</td>
                  <td className="px-6 py-4 text-gray-600">{emp.email}</td>
                  <td className="px-6 py-4 text-gray-600">{emp.phone}</td>
                  <td className="px-6 py-4 text-gray-600">{emp.address}</td>
                  <td className="px-6 py-4 text-gray-600">{emp.position}</td>

                  <td className="px-6 py-4 text-right space-x-4">
                    <Link href={`/edit/${emp._id}`}>
                      <button className="text-orange-500 font-medium hover:underline">
                        Update
                      </button>
                    </Link>

                    <button
                      onClick={() => handleDelete(emp._id)}
                      className="text-gray-700 font-medium hover:text-red-500 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ================= MOBILE CARDS ================= */}
        <div className="md:hidden space-y-4">
          {employees.map((emp) => (
            <div
              key={emp._id}
              className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 hover:shadow-md transition"
            >
              <div className="flex justify-between items-start mb-3">
                <h2 className="text-lg font-semibold text-gray-800">
                  {emp.name}
                </h2>
                <span className="text-xs px-2 py-1 rounded-full bg-orange-100 text-orange-600">
                  {emp.position}
                </span>
              </div>

              <div className="text-sm text-gray-600 space-y-1">
                <p><span className="font-medium">Email:</span> {emp.email}</p>
                <p><span className="font-medium">Phone:</span> {emp.phone}</p>
                <p><span className="font-medium">Address:</span> {emp.address}</p>
              </div>

              <div className="flex justify-end gap-4 mt-4 pt-3 border-t">
                <Link href={`/edit/${emp._id}`}>
                  <button className="text-orange-500 font-medium">
                    Update
                  </button>
                </Link>

                <button
                  onClick={() => handleDelete(emp._id)}
                  className="text-gray-700 font-medium hover:text-red-500"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}