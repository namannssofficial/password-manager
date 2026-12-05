import React from 'react'

const navbar = () => {
  return (
    <>
      <nav className="bg-[#3b3a5e] h-20 w-full flex justify-between items-center px-4 md:px-8 shadow-lg rounded-lg border-b-4 border-[rgba(120,119,198,0.5)]">
        <ul className="flex flex-wrap items-center justify-between w-full space-x-4 md:space-x-12">
          <li>
            <ul className="flex items-center space-x-4 md:space-x-6">
              <li>
                <div className="flex text-[rgb(183,180,255)] text-2xl md:text-4xl font-extrabold tracking-wide">
                  <p className="text-[#8882ff]">{"<"}</p>{"Pass"}<p className="text-[#8882ff]">{"OP/>"}</p>
                </div>
              </li>
              <li>
                <a href="#home" className="text-[#6c63ff] text-sm md:text-xl font-semibold hover:underline hover:text-white transition duration-300">
                  Home
                </a>
              </li>
            </ul>
          </li>
          <li>
            <p className="text-[#6c63ff] text-sm md:text-xl font-semibold">
              <button>
                <a
                  href="#info"
                  className="relative text-white text-sm md:text-xl flex justify-center items-center gap-2 font-semibold px-4 py-2 md:px-6 md:py-3 rounded-lg shadow-md hover:scale-105 hover:shadow-lg transition-all duration-300"
                  style={{
                    backgroundImage: `linear-gradient(to right, rgba(108, 99, 255, 0.8), rgba(136, 130, 255, 0.8)), url("src/assets/GitHub.png")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <p>info</p>
                </a>
              </button>
            </p>
          </li>
        </ul>
      </nav>
    </>
  )
}

export default navbar
