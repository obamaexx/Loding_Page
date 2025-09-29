import React from "react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 backdrop-blur-md shadow-xl flex flex-col p-5">
      <h2 className="text-2xl font-bold text-blue-700 mb-8 text-center">
        =
      </h2>
      <nav className="flex flex-col space-y-4">
        <button className="text-left p-4 py-2 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-purple-700 transition">Home</button>
        <button className="text-left p-4 py-2 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-purple-700 transition">page</button>
        <button className="text-left p-4 py-2 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-purple-700 transition">About</button>
        <button className="text-left p-4 py-2 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-purple-700 transition">Settings</button>
      </nav>
   </aside>
  );
}


