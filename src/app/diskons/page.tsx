import React from "react";

export default function Page() {
  return (
    <div className="flex min-h-screen justify-center items-center bg-gradient-to-br from-sky-400 via-cyan-500 to-blue-700 p-6">
      <div className="bg-white shadow-2xl rounded-3xl w-full max-w-lg p-10 border border-gray-100">
        <h1 className="text-3xl font-semibold text-center text-gray-800 mb-10 tracking-wide">
          Aplikasi Perhitungan Diskon
        </h1>
        <div className="space-y-6">
          <div>
            <input
              type="text"
              placeholder="Masukkan nama barang"
              className="w-full px-5 py-4 border border-blue-400 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:outline-none text-gray-800 shadow-sm"
            />
          </div>
          <div>
            <input
              type="text"
              placeholder="Masukkan kategori barang"
              className="w-full px-5 py-4 border border-blue-400 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:outline-none text-gray-800 shadow-sm"
            />
          </div>
          <div>
            <input
              type="number"
              placeholder="Masukkan harga barang"
              className="w-full px-5 py-4 border border-blue-400 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:outline-none text-gray-800 shadow-sm"
            />
          </div>
          <div>
            <input
              type="number"
              placeholder="Masukkan diskon barang"
              className="w-full px-5 py-4 border border-blue-400 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:outline-none text-gray-800 shadow-sm"
            />
          </div>
          <button 
           type="submit" 
           className="w-full border-blue-400 bg-red-600 px-5 py-5 rounded-xl text-white"
          >Hitung
          </button>
          <button
           type="submit"
           className="w-full border-blue-400 rounded-xl text-white bg-blue-500 px-5 py-5"
          >bersih</button>
        </div>
      </div>
    </div>
  );
}
