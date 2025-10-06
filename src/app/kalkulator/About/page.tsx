import React from "react";
import Image from "next/image";
import kalkulator from "./kalkulator.webp";

export default function Page() {
  return (
    <div>
      <nav className="bg-cyan-600 flex justify-between items-center px-6 py-3 shadow-lg shadow-black/30 sticky top-0 z-50">
        <ul className="flex gap-10 text-white font-bold text-2xl">
          <li>Home</li>
          <li>Note</li>
          <li>Setting</li>
        </ul>
      </nav>
      <div className="min-h-screen bg-sky-400 flex flex-col justify-center items-center">
        <div className="flex items-center space-x-6 max-w-4xl">
          <Image
            src={kalkulator}
            alt="kalkulator"
            width={200}
            height={200}
            className="rounded-full border-4 border-white shadow-lg drop-shadow-[0_0_35px_rgba(34,211,238,0.9)]"
          />
          <p className="text-white text-lg leading-relaxed">
            Hello guys, my name is{" "}
            <span className="font-bold">Ahmad Rezky Permana</span>, but everyone
            calls me <span className="italic">Rezky or Obama</span>.Apps and websites
            that use artificial intelligence (AI) to solve math problems and
            provide step-by-step explanations, such as Photomath and Mathway,
            which can scan problems with a camera or recognize typed text.
          </p>
        </div>
      </div>

      <footer>
        &copi; 2025 Ahmad Rezky Permana All rights reserved.
      </footer>
    </div>
  );
}
