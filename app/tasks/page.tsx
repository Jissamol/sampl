"use client";

import ProtectedRoute from "../components/ProtectedRoute";

export default function TasksPage() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <ProtectedRoute>
      <div className="p-10">
        <h1 className="text-2xl">Welcome {user.name}</h1>
        <img src={user.photo} className="w-20 rounded-full mt-4" />
      </div>
    </ProtectedRoute>
  );
}
