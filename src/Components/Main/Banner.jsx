import React from 'react'

const Banner = () => {
  return (
    <section className="bg-black py-12 sm:py-16 lg:py-24">
      <div
        className="
          max-w-7xl mx-auto
          bg-[url('/public/img/BgImg.png')]
          bg-cover bg-center
          rounded-2xl
          px-6 py-10
          sm:px-10 sm:py-14
          lg:px-20 lg:py-20
          flex flex-col lg:flex-row
          items-start lg:items-center
          gap-8 lg:gap-20
          justify-between
        "
      >
        {/* TEXT */}
        <div className="max-w-2xl">
          <h1 className="text-xl sm:text-2xl lg:text-[28px] font-bold mb-4 sm:mb-6">
            Start your free trial today!
          </h1>

          <p className="text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed">
            This is a clear and concise call to action that encourages users to
            sign up for a free trial of StreamVibe.
          </p>
        </div>

        {/* BUTTON */}
        <button
          className="
            bg-[#E50000] hover:bg-[#ff0000]
            text-white font-semibold
            py-3 px-6
            rounded-lg
            transition-colors duration-300
            w-full sm:w-auto
          "
        >
          Get Started
        </button>
      </div>
    </section>
  )
}

export default Banner