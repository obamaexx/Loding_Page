export default function Page() {
  return (
    <div className="m-5 flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-200 to-blue-400">
      <div>
        <h1 className="text-5xl p-3 font-extrabold text-gray-800 drop-shadow-md">
          Kalkulator
        </h1>
      </div>
      <div className="border-2 border-black rounded-lg p-2 w-full max-w-md shadow-lg bg-white">
        <input
          type="text"
          className="w-full p-3 rounded-md border border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
          placeholder="Masukkan angka"
        />
      </div>
      <div className="mt-8">
        <table className="border-collapse border border-gray-400 shadow-md">
          <tbody>
            <tr>
              <td className="border border-black p-6 text-center cursor-pointer hover:bg-blue-300">1</td>
              <td className="border border-black p-6 text-center cursor-pointer hover:bg-blue-300">2</td>
              <td className="border border-black p-6 text-center cursor-pointer hover:bg-blue-300">3</td>
              <td className="border border-black p-6 text-center cursor-pointer hover:bg-blue-300">4</td>
            </tr>
            <tr>
              <td className="border border-black p-6 text-center cursor-pointer hover:bg-blue-300">5</td>
              <td className="border border-black p-6 text-center cursor-pointer hover:bg-blue-300">6</td>
              <td className="border border-black p-6 text-center cursor-pointer hover:bg-blue-300">7</td>
              <td className="border border-black p-6 text-center cursor-pointer hover:bg-blue-300">8</td>
            </tr>
            <tr>
              <td className="border border-black p-6 text-center cursor-pointer hover:bg-blue-300">9</td>
              <td className="border border-black p-6 text-center cursor-pointer hover:bg-blue-300">10</td>
              <td className="border border-black p-6 text-center cursor-pointer hover:bg-blue-300">=</td>
              <td className="border border-black p-6 text-center cursor-pointer hover:bg-blue-300">ok</td>
            </tr>
          </tbody>
        </table>
        <div className="flex gap-4 justify-center mt-6">
          <button className="px-5 py-2 rounded-xl bg-gray-500 text-white font-semibold shadow-md transition transform duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-gray-700">
            Save Changes
          </button>
          <button className="px-5 py-2 rounded-xl bg-blue-600 text-white font-semibold shadow-md transition transform duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-blue-800">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
