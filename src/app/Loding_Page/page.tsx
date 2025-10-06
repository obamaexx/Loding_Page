import React from "react";
import Image from "next/image";
import obama from "./obama.jpg";
import instagram from "./instagram.svg";
import tiktok from "./tiktok.svg";
import twitter from "./twitter.svg";
import linked from "./Linked.svg";
import HOK from "./HOK.png";
import house from "./house.png";
import SytleScape from "./SytleScape.png";
import Logo from "./Logo.png";

export default function NavBar() {
  return (
    <div className="min-h-screen bg-green-200 flex flex-col">
      <nav className="bg-[#043351] flex justify-between items-center px-6 py-3 shadow-lg shadow-black/30 sticky top-0 z-50">
        <h1 className="text-white font-bold text-2xl">Portofolio</h1>
        <ul className="flex gap-10 text-white font-bold">
          <li>Home</li>
          <li>About</li>
          <li>Skills</li>
          <li>Contact</li>
          <li>My Work</li>
          <li>Portofolio</li>
        </ul>
      </nav>
      <section className="flex flex-1 items-center justify-center bg-[#0d2432] p-10">
        <div className="flex items-center space-x-10">
          <Image
            src={obama}
            alt="obama"
            width={200}
            height={200}
            className="rounded-full border-4 border-white shadow-lg drop-shadow-[0_0_35px_rgba(34,211,238,0.9)]"
          />
          <ul className="text-white font-bold space-y-2">
            <li className="text-2xl">Hello Everyone, It's Me</li>
            <li className="text-4xl">Ahmad Rezky Permana</li>
            <li className="text-2xl">XI RPL 4</li>
            <li className="text-2xl">And I am a Computer Student</li>
            <li className="text-xs">@Ahmdrkyz_</li>
            <li className="text-3xl mt-10">RPL (Rekayasa Perangkat Lunak)</li>
            <li className="text-1xl">My school is SMK Telkom Makassar</li>
            <li className="mt-5">
              <div className="flex gap-3">
                <Image
                  src={instagram}
                  alt="Instagram"
                  width={40}
                  height={40}
                  className="rounded-full p-1 cursor-pointer"
                />
                <Image
                  src={tiktok}
                  alt="TikTok"
                  width={40}
                  height={40}
                  className="rounded-full p-1 cursor-pointer"
                />
                <Image
                  src={twitter}
                  alt="Twitter"
                  width={40}
                  height={40}
                  className="rounded-full p-1 cursor-pointer"
                />
                <Image
                  src={linked}
                  alt="linked"
                  width={40}
                  height={40}
                  className="p-1 cursor-pointer"
                />
              </div>
              <button className="mt-3 px-6 py-3 bg-cyan-400 font-bold text-white rounded-2xl shadow-[0_0_40px_5px_rgba(0,255,255,0.8)] hover:bg-cyan-300 hover:shadow-[0_0_50px_10px_rgba(0,255,255,0.8)] transition hover:-translate-y-1">
                More About me
              </button>
            </li>
          </ul>
        </div>
      </section>
      <section className="min-h-screen flex items-center justify-center bg-[#0d2432] p-10 space-x-10">
        <Image
          src={obama}
          alt="obama"
          width={200}
          height={200}
          className="rounded-full border-4 border-white shadow-lg drop-shadow-[0_0_35px_rgba(34,211,238,0.9)]"
        />
        <div>
          <h2 className="text-white font-bold text-5xl">
            ABO<span className="text-cyan-500">UT ME</span>
          </h2>
          <p className="text-white font-medium text-sm mt-5 max-w-xl leading-relaxed">
            Hello friends, my name is Ahmad Rezky Permana, called Obama. I go to
            school at SMK Telkom Makassar. I am in class XI RPL 4 (Frontend).{" "}
            <br />
            Why do I want to go to SMK Telkom? Because I want to be a good and
            excellent programmer.
          </p>
          <button className="mt-3 px-6 py-3 bg-cyan-400 font-bold text-white rounded-2xl shadow-[0_0_40px_5px_rgba(0,255,255,0.8)] hover:bg-cyan-300 hover:shadow-[0_0_50px_10px_rgba(0,255,255,0.8)] transition hover:-translate-y-1">
            More About me
          </button>
        </div>
      </section>

      {/* MY DEVICES */}
      <section className="bg-[#0d2432] min-h-screen flex flex-col items-center justify-center p-10">
        <h1 className="text-white font-bold text-5xl mb-10">
          MY <span className="text-cyan-500">DEVICES</span>
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-5xl text-white">
          <div className="p-10 bg-slate-800 rounded-2xl border-4 border-cyan-400 shadow-[0_0_40px_5px_rgba(0,255,255,0.7)] transform transition hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:transform-none">
            <div className="h-20 w-20 mb-4">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M16 18L22 12L16 6M8 6L2 12L8 18"
                  stroke="#16ffff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2 className="text-3xl mb-3">UI/UX DESIGN</h2>
            <p className="text-sm mb-5">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
            <button className="mt-3 px-6 py-3 bg-cyan-400 font-bold text-white rounded-2xl shadow-[0_0_40px_5px_rgba(0,255,255,0.8)] hover:bg-cyan-300 hover:shadow-[0_0_50px_10px_rgba(0,255,255,0.8)] transition hover:-translate-y-1">
              Contact Me
            </button>
          </div>
          <div className="p-10 bg-slate-800 rounded-2xl border-4 border-cyan-400 shadow-[0_0_40px_5px_rgba(0,255,255,0.7)] transform transition hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:transform-none">
            <div className="h-20 w-20 mb-4">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 3V14.8C6 15.9201 6 16.4802 6.218 16.908C6.41 17.284 6.716 17.59 7.092 17.782C7.52 18 8.08 18 9.2 18H15M21 18H18M18 21V9.2C18 8.08 18 7.52 17.782 7.092C17.59 6.716 17.284 6.41 16.908 6.218C16.48 6 15.92 6 14.8 6H9M3 6H6"
                  stroke="#16ffff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2 className="text-2xl mb-3">GRAPHIC DESIGN</h2>
            <p className="text-sm mb-5">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
            <button className="mt-3 px-6 py-3 bg-cyan-400 font-bold text-white rounded-2xl shadow-[0_0_40px_5px_rgba(0,255,255,0.8)] hover:bg-cyan-300 hover:shadow-[0_0_50px_10px_rgba(0,255,255,0.8)] transition hover:-translate-y-1">
              Contact Me
            </button>
          </div>
          <div className="p-10 bg-slate-800 rounded-2xl border-4 border-cyan-400 shadow-[0_0_40px_5px_rgba(0,255,255,0.7)] transform transition hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:transform-none">
            <div className="h-20 w-20 mb-4">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M0.228 8.369C0.228 8.369 -0.356 7.943 0.345 7.375L1.98 5.897C1.98 5.897 2.447 5.4 2.942 5.833L18.023 17.375V22.909C18.023 22.909 18.016 23.779 16.912 23.683L0.228 8.369Z"
                  fill="#16ffff"
                />
                <path
                  d="M4.116 11.937L0.228 15.509C0.228 15.509 -0.171 15.809 0.228 16.346L2.033 18.005C2.033 18.005 2.462 18.471 3.095 17.941L7.216 14.783L4.116 11.937Z"
                  fill="#16ffff"
                />
                <path
                  d="M10.94 11.966L18.069 6.464L18.023 0.959C18.023 0.959 17.718 -0.243 16.703 0.383L7.216 9.11L10.94 11.966Z"
                  fill="#16ffff"
                />
                <path
                  d="M16.912 23.69C17.326 24.118 17.828 23.978 17.828 23.978L23.384 21.211C24.095 20.721 23.995 20.113 23.995 20.113V3.588C23.995 2.862 23.26 2.611 23.26 2.611L18.444 0.264C17.392 -0.393 16.703 0.383 16.703 0.383C16.703 0.383 17.589 -0.262 18.023 0.959V22.809C18.023 22.959 17.991 23.107 17.928 23.239C17.801 23.498 17.526 23.739 16.866 23.638L16.912 23.69Z"
                  fill="#16ffff"
                />
              </svg>
            </div>
            <h2 className="text-3xl mb-3">FRONTEND DEV</h2>
            <p className="text-sm mb-5">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>
            <button className="mt-3 px-6 py-3 bg-cyan-400 font-bold text-white rounded-2xl shadow-[0_0_40px_5px_rgba(0,255,255,0.8)] hover:bg-cyan-300 hover:shadow-[0_0_50px_10px_rgba(0,255,255,0.8)] transition hover:-translate-y-1">
              Contact Me
            </button>
          </div>
        </div>
      </section>
      <div className="bg-[#0d2432] text-white font-bold text-5xl text-center py-10">
        <h2>
          MY <span className="text-cyan-500">SKILLS</span>
        </h2>
      </div>

      {/* MY SKILLS */}
      <div className="  bg-[#0d2432]  p-10 min-h-screen">
        <div className="grid grid-cols-2 gap-10 ">
          <div className="flex flex-col items-start space-y-10">
            <p className="text-gray-300 text-4xl underline font-bold">
              Technical Skills
            </p>
            <div className="w-10 h-10">
              <svg viewBox="0 0 32 32" fill="none">
                <path d="M6 28L4 3H28L26 28L16 31L6 28Z" fill="#E44D26" />
                <path d="M26 5H16V29.5L24 27L26 5Z" fill="#F16529" />
                <path
                  d="M9.5 17.5L8.5 8H24L23.5 11H11.5L12 14.5H23L22 24L16 26L10 24L9.5 19H12.5L13 21.5L16 22.5L19 21.5L19.5 17.5H9.5Z"
                  fill="white"
                />
              </svg>
              <div className="text-white text-2xs text-center mb-10">
                <h1>HTML</h1>
              </div>
            </div>
            <div
              className="flex w-115 h-3 bg-gray-200 rounded-full overflow-hidden dark:bg-neutral-700 mb-10"
              role="progressbar"
            >
              <div
                className="flex flex-col justify-center rounded-full overflow-hidden bg-blue-600 text-xs text-white text-center whitespace-nowrap dark:bg-blue-500 transition duration-500"
                style={{ width: "90%" }}
              >
                90%
              </div>
            </div>
            <div className="w-10 h-10">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g id="SVGRepo_bgCarrier" strokeWidth="0" />
                <g
                  id="SVGRepo_tracerCarrier"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <path
                    d="M6 28L4 3H28L26 28L16 31L6 28Z"
                    fill="#1172B8"
                  ></path>{" "}
                  <path d="M26 5H16V29.5L24 27L26 5Z" fill="#33AADD"></path>{" "}
                  <path
                    d="M19.5 17.5H9.5L9 14L17 11.5H9L8.5 8.5H24L23.5 12L17 14.5H23L22 24L16 26L10 24L9.5 19H12.5L13 21.5L16 22.5L19 21.5L19.5 17.5Z"
                    fill="white"
                  ></path>{" "}
                </g>
              </svg>
              <div className="text-white text-2xs text-center mb-10">
                <h1>CSS</h1>
              </div>
            </div>
            <div
              className="flex w-115 h-3 bg-gray-200 rounded-full overflow-hidden dark:bg-neutral-700 mb-10"
              role="progressbar"
            >
              <div
                className="flex flex-col justify-center rounded-full overflow-hidden bg-blue-600 text-xs text-white text-center whitespace-nowrap dark:bg-blue-500 transition duration-500"
                style={{ width: "60%" }}
              >
                60%
              </div>
            </div>
            <div className="w-10 h-10">
              <svg
                viewBox="0 0 32 32"
                xmlns="http://www.w3.org/2000/svg"
                fill="#f5de19"
              >
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  <title>file_type_js_official</title>
                  <rect x="2" y="2" width="28" height="28"></rect>
                  <path d="M20.809,23.875a2.866,2.866,0,0,0,2.6,1.6c1.09,0,1.787-.545,1.787-1.3,0-.9-.716-1.222-1.916-1.747l-.658-.282c-1.9-.809-3.16-1.822-3.16-3.964,0-1.973,1.5-3.476,3.853-3.476a3.889,3.889,0,0,1,3.742,2.107L25,18.128A1.789,1.789,0,0,0,23.311,17a1.145,1.145,0,0,0-1.259,1.128c0,.789.489,1.109,1.618,1.6l.658.282c2.236.959,3.5,1.936,3.5,4.133,0,2.369-1.861,3.667-4.36,3.667a5.055,5.055,0,0,1-4.795-2.691Zm-9.295.228c.413.733.789,1.353,1.693,1.353.864,0,1.41-.338,1.41-1.653V14.856h2.631v8.982c0,2.724-1.6,3.964-3.929,3.964a4.085,4.085,0,0,1-3.947-2.4Z"></path>
                </g>
              </svg>
              <div className="text-white text-2xs text-center mb-10">
                <h1>JS</h1>
              </div>
            </div>
            <div
              className="flex w-115 h-3 bg-gray-200 rounded-full overflow-hidden dark:bg-neutral-700 mb-10"
              role="progressbar"
            >
              <div
                className="flex flex-col justify-center rounded-full overflow-hidden bg-blue-600 text-xs text-white text-center whitespace-nowrap dark:bg-blue-500 transition duration-500"
                style={{ width: "45%" }}
              >
                45%
              </div>
            </div>
            <div className="w-10 h-10">
              <svg
                viewBox="0 0 20 20"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                fill="#000000"
              >
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <title>python [#fb00ff]</title>{" "}
                  <desc>Created with Sketch.</desc> <defs> </defs>{" "}
                  <g
                    id="Page-1"
                    stroke="none"
                    strokeWidth="1"
                    fill="none"
                    fillRule="evenodd"
                  >
                    {" "}
                    <g
                      id="Dribbble-Light-Preview"
                      transform="translate(-340.000000, -7599.000000)"
                      fill="#ff00f7"
                    >
                      {" "}
                      <g
                        id="icons"
                        transform="translate(56.000000, 160.000000)"
                      >
                        {" "}
                        <path
                          d="M296.744,7457.45798 C296.262,7457.45798 295.872,7457.06594 295.872,7456.58142 C295.872,7456.0969 296.262,7455.70587 296.744,7455.70587 C297.226,7455.70587 297.616,7456.0969 297.616,7456.58142 C297.616,7457.06594 297.226,7457.45798 296.744,7457.45798 M294.072,7459 C299.15,7459 298.833,7456.78649 298.833,7456.78649 L298.827,7454.49357 L293.982,7454.49357 L293.982,7453.80499 L300.751,7453.80499 C300.751,7453.80499 304,7454.17591 304,7449.02614 C304,7443.87636 301.165,7444.0583 301.165,7444.0583 L299.472,7444.0583 L299.472,7446.44873 C299.472,7446.44873 299.563,7449.29855 296.682,7449.29855 L291.876,7449.29855 C291.876,7449.29855 289.176,7449.25533 289.176,7451.9222 L289.176,7456.33112 C289.176,7456.33112 288.766,7459 294.072,7459 M291.257,7440.54202 C291.739,7440.54202 292.128,7440.93406 292.128,7441.41858 C292.128,7441.9031 291.739,7442.29413 291.257,7442.29413 C290.775,7442.29413 290.385,7441.9031 290.385,7441.41858 C290.385,7440.93406 290.775,7440.54202 291.257,7440.54202 M293.928,7439 C288.851,7439 289.168,7441.21351 289.168,7441.21351 L289.174,7443.50643 L294.019,7443.50643 L294.019,7444.19501 L287.249,7444.19501 C287.249,7444.19501 284,7443.82409 284,7448.97386 C284,7454.12364 286.836,7453.9417 286.836,7453.9417 L288.528,7453.9417 L288.528,7451.55127 C288.528,7451.55127 288.437,7448.70145 291.319,7448.70145 L296.124,7448.70145 C296.124,7448.70145 298.824,7448.74467 298.824,7446.0778 L298.824,7441.66888 C298.824,7441.66888 299.234,7439 293.928,7439"
                          id="python-[#fb00ff]"
                        >
                          {" "}
                        </path>{" "}
                      </g>{" "}
                    </g>{" "}
                  </g>{" "}
                </g>
              </svg>
              <div className="text-white text-2xs text-center mb-10">
                <h1>PYTHON</h1>
              </div>
            </div>
            <div
              className="flex w-115 h-3 bg-gray-200 rounded-full overflow-hidden dark:bg-neutral-700 mb-10"
              role="progressbar"
            >
              <div
                className="flex flex-col justify-center rounded-full overflow-hidden bg-blue-600 text-xs text-white text-center whitespace-nowrap dark:bg-blue-500 transition duration-500"
                style={{ width: "50%" }}
              >
                50%
              </div>
            </div>
            <div className="w-10 h-10">
              <svg
                viewBox="0 -14 256 256"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                preserveAspectRatio="xMidYMid"
                fill="#000000"
              >
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <g>
                    {" "}
                    <path
                      d="M210.483381,73.8236374 C207.827698,72.9095503 205.075867,72.0446761 202.24247,71.2267368 C202.708172,69.3261098 203.135596,67.4500894 203.515631,65.6059664 C209.753843,35.3248922 205.675082,10.9302478 191.747328,2.89849283 C178.392359,-4.80289661 156.551327,3.22703567 134.492936,22.4237776 C132.371761,24.2697233 130.244662,26.2241201 128.118477,28.2723861 C126.701777,26.917204 125.287358,25.6075897 123.876584,24.3549348 C100.758745,3.82852863 77.5866802,-4.82157937 63.6725966,3.23341515 C50.3303869,10.9571328 46.3792156,33.8904224 51.9945178,62.5880206 C52.5367729,65.3599011 53.1706189,68.1905639 53.8873982,71.068617 C50.6078941,71.9995641 47.4418534,72.9920277 44.4125156,74.0478303 C17.3093297,83.497195 0,98.3066828 0,113.667995 C0,129.533287 18.5815786,145.446423 46.8116526,155.095373 C49.0394553,155.856809 51.3511025,156.576778 53.7333796,157.260293 C52.9600965,160.37302 52.2875179,163.423318 51.7229345,166.398431 C46.3687351,194.597975 50.5500231,216.989464 63.8566899,224.664425 C77.6012619,232.590464 100.66852,224.443422 123.130185,204.809231 C124.905501,203.257196 126.687196,201.611293 128.472081,199.886102 C130.785552,202.113904 133.095375,204.222319 135.392897,206.199955 C157.14963,224.922338 178.637969,232.482469 191.932332,224.786092 C205.663234,216.837268 210.125675,192.78347 204.332202,163.5181 C203.88974,161.283006 203.374826,158.99961 202.796573,156.675661 C204.416503,156.196743 206.006814,155.702335 207.557482,155.188332 C236.905331,145.46465 256,129.745175 256,113.667995 C256,98.2510906 238.132466,83.3418093 210.483381,73.8236374 L210.483381,73.8236374 Z M204.118035,144.807565 C202.718197,145.270987 201.281904,145.718918 199.818271,146.153177 C196.578411,135.896354 192.205739,124.989735 186.854729,113.72131 C191.961041,102.721277 196.164656,91.9540963 199.313837,81.7638014 C201.93261,82.5215915 204.474374,83.3208483 206.923636,84.1643056 C230.613348,92.3195488 245.063763,104.377206 245.063763,113.667995 C245.063763,123.564379 229.457753,136.411268 204.118035,144.807565 L204.118035,144.807565 Z M193.603754,165.642007 C196.165567,178.582766 196.531475,190.282717 194.834536,199.429057 C193.309843,207.64764 190.243595,213.12715 186.452366,215.321689 C178.384612,219.991462 161.131788,213.921395 142.525146,197.909832 C140.392124,196.074366 138.243609,194.114502 136.088259,192.040261 C143.301619,184.151133 150.510878,174.979732 157.54698,164.793993 C169.922699,163.695814 181.614905,161.900447 192.218042,159.449363 C192.740247,161.555956 193.204126,163.621993 193.603754,165.642007 L193.603754,165.642007 Z M87.2761866,214.514686 C79.3938934,217.298414 73.1160375,217.378157 69.3211631,215.189998 C61.2461189,210.532528 57.8891498,192.554265 62.4682434,168.438039 C62.9927272,165.676183 63.6170041,162.839142 64.3365173,159.939216 C74.8234575,162.258154 86.4299951,163.926841 98.8353334,164.932519 C105.918826,174.899534 113.336329,184.06091 120.811247,192.08264 C119.178102,193.65928 117.551336,195.16028 115.933685,196.574699 C106.001303,205.256705 96.0479605,211.41654 87.2761866,214.514686 L87.2761866,214.514686 Z M50.3486141,144.746959 C37.8658105,140.48046 27.5570398,134.935332 20.4908634,128.884403 C14.1414664,123.446815 10.9357817,118.048415 10.9357817,113.667995 C10.9357817,104.34622 24.8334611,92.4562517 48.0123604,84.3748281 C50.8247961,83.3942121 53.7689223,82.4701001 56.8242337,81.6020363 C60.0276398,92.0224477 64.229889,102.917218 69.3011135,113.93411 C64.1642716,125.11459 59.9023288,136.182975 56.6674809,146.725506 C54.489347,146.099407 52.3791089,145.440499 50.3486141,144.746959 L50.3486141,144.746959 Z M62.7270678,60.4878073 C57.9160346,35.9004118 61.1112387,17.3525532 69.1516515,12.6982729 C77.7160924,7.74005624 96.6544653,14.8094222 116.614922,32.5329619 C117.890816,33.6657739 119.171723,34.8514442 120.456275,36.0781256 C113.018267,44.0647686 105.66866,53.1573386 98.6480514,63.0655695 C86.6081646,64.1815215 75.0831931,65.9741531 64.4868907,68.3746571 C63.8206914,65.6948233 63.2305903,63.0619242 62.7270678,60.4878073 L62.7270678,60.4878073 Z M173.153901,87.7550367 C170.620796,83.3796304 168.020249,79.1076627 165.369124,74.9523483 C173.537126,75.9849113 181.362914,77.3555864 188.712066,79.0329319 C186.505679,86.1041206 183.755673,93.4974728 180.518546,101.076741 C178.196419,96.6680702 175.740322,92.2229454 173.153901,87.7550367 L173.153901,87.7550367 Z M128.122121,43.8938899 C133.166461,49.3588189 138.218091,55.4603279 143.186789,62.0803968 C138.179814,61.8439007 133.110868,61.720868 128.000001,61.720868 C122.937434,61.720868 117.905854,61.8411667 112.929865,62.0735617 C117.903575,55.515009 122.99895,49.4217021 128.122121,43.8938899 L128.122121,43.8938899 Z M82.8018984,87.830679 C80.2715265,92.2183886 77.8609975,96.6393627 75.5753239,101.068539 C72.3906004,93.5156998 69.6661103,86.0886276 67.440586,78.9171899 C74.7446255,77.2826781 82.5335049,75.9461789 90.6495601,74.9332099 C87.9610684,79.1268011 85.3391054,83.4302106 82.8018984,87.8297677 L82.8018984,87.830679 L82.8018984,87.830679 Z M90.8833221,153.182899 C82.4979621,152.247395 74.5919739,150.979704 67.289757,149.390303 C69.5508242,142.09082 72.3354636,134.505173 75.5876271,126.789657 C77.8792246,131.215644 80.2993228,135.638441 82.8451877,140.03572 L82.8456433,140.03572 C85.4388987,144.515476 88.1255676,148.90364 90.8833221,153.182899 L90.8833221,153.182899 Z M128.424691,184.213105 C123.24137,178.620587 118.071264,172.434323 113.021912,165.780078 C117.923624,165.972373 122.921029,166.0708 128.000001,166.0708 C133.217953,166.0708 138.376211,165.953235 143.45336,165.727219 C138.468257,172.501308 133.434855,178.697141 128.424691,184.213105 L128.424691,184.213105 Z M180.622896,126.396409 C184.044571,134.195313 186.929004,141.741317 189.219234,148.9164 C181.796719,150.609693 173.782736,151.973534 165.339049,152.986959 C167.996555,148.775595 170.619884,144.430263 173.197646,139.960532 C175.805484,135.438399 178.28163,130.90943 180.622896,126.396409 L180.622896,126.396409 Z M163.724586,134.496971 C159.722835,141.435557 155.614455,148.059271 151.443648,154.311611 C143.847063,154.854776 135.998946,155.134562 128.000001,155.134562 C120.033408,155.134562 112.284171,154.887129 104.822013,154.402745 C100.48306,148.068386 96.285368,141.425078 92.3091341,134.556664 L92.3100455,134.556664 C88.3442923,127.706935 84.6943232,120.799333 81.3870228,113.930466 C84.6934118,107.045648 88.3338117,100.130301 92.276781,93.292874 L92.2758697,93.294241 C96.2293193,86.4385872 100.390102,79.8276317 104.688954,73.5329157 C112.302398,72.9573964 120.109505,72.6571055 127.999545,72.6571055 L128.000001,72.6571055 C135.925583,72.6571055 143.742714,72.9596746 151.353879,73.5402067 C155.587114,79.7888993 159.719645,86.3784378 163.688588,93.2350031 C167.702644,100.168578 171.389978,107.037901 174.724618,113.77508 C171.400003,120.627999 167.720871,127.566587 163.724586,134.496971 L163.724586,134.496971 Z M186.284677,12.3729198 C194.857321,17.3165548 198.191049,37.2542268 192.804953,63.3986692 C192.461372,65.0669011 192.074504,66.7661189 191.654369,68.4881206 C181.03346,66.0374921 169.500286,64.2138746 157.425315,63.0810626 C150.391035,53.0639249 143.101577,43.9572289 135.784778,36.073113 C137.751934,34.1806885 139.716356,32.3762092 141.672575,30.673346 C160.572216,14.2257007 178.236518,7.73185406 186.284677,12.3729198 L186.284677,12.3729198 Z M128.000001,90.8080696 C140.624975,90.8080696 150.859926,101.042565 150.859926,113.667995 C150.859926,126.292969 140.624975,136.527922 128.000001,136.527922 C115.375026,136.527922 105.140075,126.292969 105.140075,113.667995 C105.140075,101.042565 115.375026,90.8080696 128.000001,90.8080696 L128.000001,90.8080696 Z"
                      fill="#00D8FF"
                    >
                      {" "}
                    </path>{" "}
                  </g>{" "}
                </g>
              </svg>
              <div className="text-white text-2xs text-center mb-10">
                <h1 className="">REACT</h1>
              </div>
            </div>
            <div
              className="flex w-115 h-3 bg-gray-200 rounded-full overflow-hidden dark:bg-neutral-700 mb-10"
              role="progressbar"
            >
              <div
                className="flex flex-col justify-center rounded-full overflow-hidden bg-blue-600 text-xs text-white text-center whitespace-nowrap dark:bg-blue-500 transition duration-500"
                style={{ width: "75%" }}
              >
                75%
              </div>
            </div>
          </div>

          {/* Professional skill */}
          <div className="text-right">
            <p className="text-gray-300 text-4xl underline font-bold mb-6">
              Professional Skills
            </p>
            <div className="flex gap-6 justify-end">
              <div className="flex flex-col items-center">
                <div className="relative size-40">
                  <svg
                    className="size-full -rotate-90"
                    viewBox="0 0 36 36"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      fill="none"
                      className="stroke-current text-gray-200 dark:text-neutral-700"
                      strokeWidth="2"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      fill="none"
                      className="stroke-current text-blue-600 dark:text-blue-500"
                      strokeWidth="2"
                      strokeDasharray="100"
                      strokeDashoffset="10"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="text-2xl font-bold text-white dark:text-blue-500">
                      90%
                    </span>
                  </div>
                </div>
                <div className="text-center mt-2 text-white text-xs">
                  <h2>Creativity</h2>
                </div>
                <div className="relative size-40 mt-6">
                  <svg
                    className="size-full -rotate-90"
                    viewBox="0 0 36 36"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      fill="none"
                      className="stroke-current text-gray-200 dark:text-neutral-700"
                      strokeWidth="2"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      fill="none"
                      className="stroke-current text-blue-600 dark:text-blue-500"
                      strokeWidth="2"
                      strokeDasharray="100"
                      strokeDashoffset="25"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="text-2xl font-bold text-white dark:text-blue-500">
                      75%
                    </span>
                  </div>
                </div>
                <div className="text-center mt-2 text-white text-xs">
                  <h2>Problem Solving</h2>
                </div>
              </div>
              <div className="flex flex-col items-center">
                <div className="relative size-40">
                  <svg
                    className="size-full -rotate-90"
                    viewBox="0 0 36 36"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      fill="none"
                      className="stroke-current text-gray-200 dark:text-neutral-700"
                      strokeWidth="2"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      fill="none"
                      className="stroke-current text-blue-600 dark:text-blue-500"
                      strokeWidth="2"
                      strokeDasharray="100"
                      strokeDashoffset="20"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="text-2xl font-bold text-white dark:text-blue-500">
                      80%
                    </span>
                  </div>
                </div>
                <div className="text-center mt-2 text-white text-xs">
                  <h2>Communication</h2>
                </div>

                <div className="relative size-40 mt-6">
                  <svg
                    className="size-full -rotate-90"
                    viewBox="0 0 36 36"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      fill="none"
                      className="stroke-current text-gray-200 dark:text-neutral-700"
                      strokeWidth="2"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      fill="none"
                      className="stroke-current text-blue-600 dark:text-blue-500"
                      strokeWidth="2"
                      strokeDasharray="100"
                      strokeDashoffset="15"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="text-2xl font-bold text-white dark:text-blue-500">
                      85%
                    </span>
                  </div>
                </div>
                <div className="text-center mt-2 text-white text-xs">
                  <h2>TeamWork</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* LATEST PROJECT */}
      <section className="bg-[#0d2432] min-h-screen flex flex-col items-center justify-center p-10">
        <h1 className="text-white font-bold text-5xl mb-10">
          LATEST <span className="text-cyan-500">PROJECT</span>
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 w-full max-w-6xl">
          <div className="bg-slate-800 rounded-2xl border-4 border-cyan-400 shadow-[0_0_40px_5px_rgba(0,255,255,0.7)] overflow-hidden transform transition hover:-translate-y-2 hover:shadow-[0_0_50px_10px_rgba(0,255,255,0.8)]">
            <Image src={HOK} alt="HOK" className="w-full h-56 object-cover" />
            <div className="p-6 text-white">
              <h2 className="text-2xl font-bold mb-3">inggris language</h2>
              <button className="px-5 py-2 bg-cyan-400 font-bold text-white rounded-xl shadow-md hover:bg-cyan-300 transform transition hover:-translate-y-2 hover:shadow-[0_0_50px_10px_rgba(0,255,255,0.8)]">
                hear me
              </button>
            </div>
          </div>
          <div className="bg-slate-800 rounded-2xl border-4 border-cyan-400 shadow-[0_0_40px_5px_rgba(0,255,255,0.7)] overflow-hidden transform transition hover:-translate-y-2 hover:shadow-[0_0_50px_10px_rgba(0,255,255,0.8)]">
            <Image
              src={obama}
              alt="obama"
              className="w-full h-56 object-cover"
            />
            <div className="p-6 text-white">
              <h2 className="text-2xl font-bold mb-3">inggris language</h2>
              <button className="px-5 py-2 bg-cyan-400 font-bold text-white rounded-xl shadow-md hover:bg-cyan-300 transform transition hover:-translate-y-2 hover:shadow-[0_0_50px_10px_rgba(0,255,255,0.8)]">
                pick me
              </button>
            </div>
          </div>
          <div className="bg-slate-800 rounded-2xl border-4 border-cyan-400 shadow-[0_0_40px_5px_rgba(0,255,255,0.7)] overflow-hidden transform transition hover:-translate-y-2 hover:shadow-[0_0_50px_10px_rgba(0,255,255,0.8)]">
            <Image
              src={SytleScape}
              alt="SytleScape"
              className="w-full h-56 object-cover"
            />
            <div className="p-6 text-white">
              <h2 className="text-2xl font-bold mb-3">inggris language</h2>
              <button className="px-5 py-2 bg-cyan-400 font-bold text-white rounded-xl shadow-md hover:bg-cyan-300 transform transition hover:-translate-y-2 hover:shadow-[0_0_50px_10px_rgba(0,255,255,0.8)]">
                call me
              </button>
            </div>
          </div>
          <div className="bg-slate-800 rounded-2xl border-4 border-cyan-400 shadow-[0_0_40px_5px_rgba(0,255,255,0.7)] overflow-hidden transform transition hover:-translate-y-2 hover:shadow-[0_0_50px_10px_rgba(0,255,255,0.8)]">
            <Image
              src={house}
              alt="house"
              className="w-full h-56 object-cover"
            />
            <div className="p-6 text-white">
              <h2 className="text-2xl font-bold mb-3">inggris language</h2>
              <button className="px-5 py-2 bg-cyan-400 font-bold text-white rounded-xl shadow-md hover:bg-cyan-300 transform transition hover:-translate-y-2 hover:shadow-[0_0_50px_10px_rgba(0,255,255,0.8)]">
                choose me
              </button>
            </div>
          </div>
          <div className="bg-slate-800 rounded-2xl border-4 border-cyan-400 shadow-[0_0_40px_5px_rgba(0,255,255,0.7)] overflow-hidden transform transition hover:-translate-y-2 hover:shadow-[0_0_50px_10px_rgba(0,255,255,0.8)]">
            <Image 
              src={HOK} 
              alt="HOK"
              className="w-full h-56 object-cover" 
            />
            <div className="p-6 text-white">
              <h2 className="text-2xl font-bold mb-3">inggris language</h2>
              <button className="px-5 py-2 bg-cyan-400 font-bold text-white rounded-xl shadow-md hover:bg-cyan-300 transform transition hover:-translate-y-2 hover:shadow-[0_0_50px_10px_rgba(0,255,255,0.8)]">
                contact me
              </button>
            </div>
          </div>
          <div className="bg-slate-800 rounded-2xl border-4 border-cyan-400 shadow-[0_0_40px_5px_rgba(0,255,255,0.7)] overflow-hidden transform transition hover:-translate-y-2 hover:shadow-[0_0_50px_10px_rgba(0,255,255,0.8)]">
            <Image 
              src={Logo} 
              alt="Logo" 
              className="w-full h-56 object-cover" 
            />
            <div className="p-6 text-white">
              <h2 className="text-2xl font-bold mb-3">inggris language</h2>
              <button className="px-5 py-2 bg-cyan-400 font-bold text-white rounded-xl shadow-md hover:bg-cyan-300 transform transition hover:-translate-y-2 hover:shadow-[0_0_50px_10px_rgba(0,255,255,0.8)]">
                select me
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="min-h-screen bg-[#0d2432]">
        <section
          id="contact"
          className="bg-[#0d2432] min-h-screen flex flex-col items-center justify-center px-6 py-16"
        >
          <h2 className="text-white font-bold text-5xl mb-10">
            CONTACT <span className="text-cyan-500">ME</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-5xl">
            <div className="flex flex-col space-y-6 text-white">
              <h3 className="text-2xl font-bold">Let's Work Together</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                If you want to collaborate, ask something, or just say hello —
                feel free to reach out. I'll be happy to connect with you.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 text-cyan-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M16 12a4 4 0 01-8 0 4 4 0 018 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 14v7m0 0h-2m2 0h2"
                    />
                  </svg>
                  <span>Makassar,Sulawesi Selatan</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 text-cyan-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M16 12a4 4 0 01-8 0M12 14v7m0 0h-2m2 0h2"
                    />
                  </svg>
                  <span>@ahmdrkyz_</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 text-cyan-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 5h12M9 3v2m0 4v12"
                    />
                  </svg>
                  <span>+62 812-3456-7890</span>
                </div>
                <div className="flex gap-3 mt-30">
                  <Image
                    src={instagram}
                    alt="Instagram"
                    width={40}
                    height={40}
                    className="rounded-full p-1 cursor-pointer"
                  />
                  <Image
                    src={tiktok}
                    alt="TikTok"
                    width={40}
                    height={40}
                    className="rounded-full p-1 cursor-pointer"
                  />
                  <Image
                    src={twitter}
                    alt="Twitter"
                    width={40}
                    height={40}
                    className="rounded-full p-1 cursor-pointer"
                  />
                  <Image
                    src={linked}
                    alt="linked"
                    width={40}
                    height={40}
                    className="p-1 cursor-pointer"
                  />
                </div>
              </div>
            </div>
            <form className="p-8 rounded-2xl shadow-[0_0_40px_5px_rgba(0,255,255,0.3)] space-y-6">
              <div>
                <label className="block text-white mb-2">Your Name</label>
                <textarea
                  rows={1}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 bg-[#0d2432] border border-cyan-500 text-white focus:ring-2 focus:ring-cyan-400 outline-none resize rounded-md"
                ></textarea>
              </div>
              <div>
                <label className="block text-white mb-2">Email</label>
                <textarea
                  rows={1}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 bg-[#0d2432] border border-cyan-500 text-white focus:ring-2 focus:ring-cyan-400 outline-none resize rounded-md"
                ></textarea>
              </div>
              <div>
                <label className="block text-white mb-2">Message</label>
                <textarea
                  rows={4}
                  placeholder="Write your message..."
                  className="w-full px-4 py-3 bg-[#0d2432] border border-cyan-500 text-white focus:ring-2 focus:ring-cyan-400 outline-none resize rounded-md"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-cyan-400 font-bold text-white rounded-xl shadow-[0_0_40px_5px_rgba(0,255,255,0.8)] hover:bg-cyan-300 hover:shadow-[0_0_50px_10px_rgba(0,255,255,0.8)] transition hover:-translate-y-1"
              >
                Send Message
              </button>
            </form>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-[#043351] text-white text-center py-4">
        &copy; 2025 Ahmad Rezky Permana. All rights reserved.
      </footer>
    </div>
  );
}
