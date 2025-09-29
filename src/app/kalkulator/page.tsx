"use client";
import { useState } from "react";
import React from "react";
import Sidebar from "./first";

export default function Page() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    setExpression((prev) => prev + value);
  };

  const handleClear = () => {
    setExpression("");
    setResult("");
  };

  const handleSubmit = () => {
    try {
      const evalResult = eval(expression.replace(/x/g, "*").replace(/:/g, "/"));
      setResult(evalResult);
    } catch (error) {
      setResult("Error");
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500">
      <Sidebar />

      <main className="flex-1 flex flex-col items-center justify-center p-5">
        <h1 className="text-5xl text-white font-semibold text-center drop-shadow-lg mb-5">
          Calkulator
        </h1>

        <div className="border-2 border-white rounded-lg p-2 w-full max-w-md shadow-xl bg-white/80 backdrop-blur-sm mb-5">
          <input
            type="text"
            value={expression}
            readOnly
            className="w-full p-3 rounded-md border border-gray-300 text-lg"
            placeholder="masukkan angka"
          />
          {result !== "" && (
            <div className="text-right text-xl font-bold text-gray-800 mt-2">
              = {result}
            </div>
          )}
        </div>

        <div className="grid grid-cols-4 gap-4 w-full max-w-md">
          <button
            onClick={handleClear}
            className="p-4 bg-gray-500 rounded-lg text-white font-semibold shadow-md hover:bg-gray-700"
          >
            C
          </button>
          <button onClick={() => handleClick(".")} className="p-4 bg-blue-600 text-white rounded-lg shadow-md hover:bg-purple-700">.</button>
          <button onClick={() => handleClick(",")} className="p-4 bg-blue-600 text-white rounded-lg shadow-md hover:bg-purple-700">,</button>
          <button onClick={() => handleClick(":")} className="p-4 bg-blue-600 text-white rounded-lg shadow-md hover:bg-purple-700">:</button>
          <button onClick={() => handleClick("7")} className="p-4 bg-blue-600 text-white rounded-lg shadow-md hover:bg-purple-700">7</button>
          <button onClick={() => handleClick("8")} className="p-4 bg-blue-600 text-white rounded-lg shadow-md hover:bg-purple-700">8</button>
          <button onClick={() => handleClick("9")} className="p-4 bg-blue-600 text-white rounded-lg shadow-md hover:bg-purple-700">9</button>
          <button onClick={() => handleClick("%")} className="p-4 bg-blue-600 text-white rounded-lg shadow-md hover:bg-purple-700">%</button>
          <button onClick={() => handleClick("4")} className="p-4 bg-blue-600 text-white rounded-lg shadow-md hover:bg-purple-700">4</button>
          <button onClick={() => handleClick("5")} className="p-4 bg-blue-600 text-white rounded-lg shadow-md hover:bg-purple-700">5</button>
          <button onClick={() => handleClick("6")} className="p-4 bg-blue-600 text-white rounded-lg shadow-md hover:bg-purple-700">6</button>
          <button onClick={() => handleClick("+")} className="p-4 bg-blue-600 text-white rounded-lg shadow-md hover:bg-purple-700">+</button>
          <button onClick={() => handleClick("1")} className="p-4 bg-blue-600 text-white rounded-lg shadow-md hover:bg-purple-700">1</button>
          <button onClick={() => handleClick("2")} className="p-4 bg-blue-600 text-white rounded-lg shadow-md hover:bg-purple-700">2</button>
          <button onClick={() => handleClick("3")} className="p-4 bg-blue-600 text-white rounded-lg shadow-md hover:bg-purple-700">3</button>
          <button onClick={() => handleClick("-")} className="p-4 bg-blue-600 text-white rounded-lg shadow-md hover:bg-purple-700">-</button>
          <button onClick={() => handleClick("0")} className="p-4 bg-blue-600 text-white rounded-lg shadow-md hover:bg-purple-700 col-span-2">0</button>
          <button onClick={handleSubmit} className="px-5 py-2 rounded-xl bg-gray-500 text-white font-semibold shadow-md hover:bg-gray-700">
            =
          </button>
          <button onClick={() => handleClick("x")} className="p-4 bg-blue-600 text-white rounded-lg shadow-md hover:bg-purple-700">x</button>
        </div>
      </main>
    </div>
  );
}

