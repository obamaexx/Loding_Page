import React from "react";
import Image from "next/image";
import SMK from "./SMK.png";
import users from "./users.png";
import sertifikat from "./sertifikat.png";
import PakOkta from "./PakOkta.jpg";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-300 to-white flex flex-col">
      <header className="w-full bg-white shadow flex justify-between items-center px-6 py-3">
        <div>
          <Image 
           src={SMK} 
           alt="SMK" 
           width={40} 
           height={40} 
           className="p-0" 
          />
        </div>
        <h1 className="text-lg font-bold text-blue-950 mr-230">
          SMK TELKOM MAKASSAR
        </h1>
        <div className="flex items-center gap-3">
          <Image
            src={users}
            alt="users"
            width={50}
            height={50}
            className="rounded-full p-1 cursor-pointer"
          />
          <span className="text-sm font-medium">OKTAVIANTO</span>
        </div>
      </header>
      <main className="flex flex-1 p-4 gap-4">
        <div className="flex flex-col w-2/3 gap-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white shadow rounded-xl p-4 flex flex-col items-center">
              <div></div>
              <h2 className="text-sm font-semibold">Status Kehadiran</h2>
              <div className="flex justify-around w-full mt-2">
                <div className="text-center">
                  <p className="text-2xl font-bold">0</p>
                  <p className="text-xs">Hadir</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">0</p>
                  <p className="text-xs">Tidak Hadir</p>
                </div>
              </div>
            </div>
            <div className="bg-white shadow rounded-xl p-4 flex flex-col items-center">
              <h2 className="text-sm font-semibold">Status Jurnal</h2>
              <div className="flex justify-around w-full mt-2">
                <div className="text-center">
                  <p className="text-2xl font-bold">0</p>
                  <p className="text-xs">Belum</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">0</p>
                  <p className="text-xs">Draft</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">0</p>
                  <p className="text-xs">Simpan</p>
                </div>
              </div>
            </div>
            <div className="bg-white shadow rounded-xl p-4 text-center">
              <div className="flex justify-center items-center">
                <div>
                  <h2 className="text-sm font-semibold">Guru Terbaik</h2>
                  <p className="flex mt-4 text-gray-500 text-xs">
                    Pak Okta Adalah Guru Bhasa Inggris Terbaik Di Dunia 
                  </p>
                </div>
                <Image
                  src={PakOkta}
                  alt="PakOkta"
                  width={50}
                  height={50}
                  className="rounded-full p-1 cursor-pointer"
                />
              </div>

              <div className="mr-100">
                <Image
                  src={PakOkta}
                  alt="PakOkta"
                  width={50}
                  height={50}
                  className="rounded-full p-1 cursor-pointer"
                />
              </div>
            </div>
          </div>
          <div className="bg-white shadow rounded-xl p-6">
            <h2 className="text-sm font-semibold mb-4">Aplikasi</h2>
            <div className="grid grid-cols-4 gap-6 text-center">
              <div>
                <div className="w-12 h-12 mx-auto bg-indigo-100 rounded-lg" />
                <p className="text-xs mt-2">Jurnal Mengajar</p>
              </div>
              <div>
                <div className="w-12 h-12 mx-auto bg-indigo-100 rounded-lg" />
                <p className="text-xs mt-2">Nilai</p>
              </div>
              <div>
                <div className="w-12 h-12 mx-auto bg-indigo-100 rounded-lg" />
                <p className="text-xs mt-2">Akademik</p>
              </div>
              <div>
                <div className="w-12 h-12 mx-auto bg-indigo-100 rounded-lg" />
                <p className="text-xs mt-2">Presensi</p>
              </div>
              <div>
                <div className="w-12 h-12 mx-auto bg-indigo-100 rounded-lg" />
                <p className="text-xs mt-2">Rapor</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white shadow rounded-xl p-4">
              <h2 className="text-sm font-semibold">
                Jadwal Mengajar Hari Ini
              </h2>
              <div className="mt-3 p-3 rounded-lg bg-orange-50 border border-orange-200">
                <p className="text-xs font-medium">
                  Konsentrasi Keahlian RPL - XI RPL 4
                </p>
                <span className="text-[10px] text-gray-500">14:00 - 14:45</span>
              </div>
            </div>
            <div className="bg-white shadow rounded-xl p-4">
              <h2 className="text-sm font-semibold">To Do List</h2>
              <div className="flex gap-2 mt-2 text-xs">
                <span className="px-2 py-1 bg-red-100 rounded">To Do</span>
                <span className="px-2 py-1 bg-yellow-100 rounded">Doing</span>
                <span className="px-2 py-1 bg-green-100 rounded">Done</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col w-1/3 gap-4">
          <div className="bg-white shadow rounded-xl p-4">
            <h2 className="text-sm font-semibold mb-2">News</h2>
            <div className="p-3 border rounded-lg bg-blue-50">
              <p className="text-xs font-bold">Aplikasi CUTI 3.0</p>
              <p className="text-[11px] text-gray-600 mt-1">
                Kami informasikan bahwa aplikasi CUTI telah diperbarui ke versi
                3.0
              </p>
              <span className="text-[10px] text-gray-400">
                6 hari yang lalu
              </span>
            </div>
          </div>
          <div className="bg-white shadow rounded-xl flex flex-col flex-1">
            <h2 className="text-sm font-semibold p-4 border-b">Sapa Guru</h2>
            <div className="flex-1 overflow-y-auto p-3 text-xs space-y-3">
              <div>
                <p className="font-medium">Daniel Duma Tanan</p>
                <p className="text-gray-600">
                  tabe, ada yang liat kunci motor ku?
                </p>
              </div>
              <div>
                <p className="font-medium">Ananda Dzikmah Amalia</p>
                <p className="text-gray-600">Keren sekali ini aplikasinya</p>
              </div>
              <div>
                <p className="font-medium">Risdayant</p>
                <p className="text-gray-600">
                  Malam mingguannya dengan DIGITS. SEMANGAT untuk kita semua
                  Bapak/Ibu
                </p>
              </div>
            </div>
            <div className="p-2 border-t">
              <input
                type="text"
                placeholder="Ketik sesuatu..."
                className="w-full text-xs border rounded-lg px-3 py-2"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
