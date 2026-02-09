import React from 'react'

const Devices = () => {
  return (
     <section className="bg-black text-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* TITLE */}
        <h2 className="
          text-2xl sm:text-3xl lg:text-4xl
          font-semibold mb-4 max-w-4xl
        ">
          We Provide you streaming experience across various devices.
        </h2>

        <p className="
          text-gray-400 max-w-4xl
          mb-10 sm:mb-14 lg:mb-16
          text-sm sm:text-base leading-relaxed
        ">
          With StreamVibe, you can enjoy your favorite movies and TV shows anytime,
          anywhere. Our platform is designed to be compatible with a wide range of
          devices, ensuring that you never miss a moment of entertainment.
        </p>

        {/* GRID */}
        <div className="
          grid grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-6 sm:gap-8 lg:gap-10
        ">

          {/* CARD */}
          {[
            { title: "Smartphones", icon: "/public/img/1icon.png" },
            { title: "Tablet", icon: "/public/img/2Icon.png" },
            { title: "Smart TV", icon: "/public/img/3icon.png" },
            { title: "Laptops", icon: "/public/img/4icon.png" },
            { title: "Gaming Consoles", icon: "/public/img/5icon.png" },
            { title: "VR Headsets", icon: "/public/img/6icon.png" },
          ].map((item, i) => (
            <div
              key={i}
              className="
                bg-[#0F0F0F] border border-white/10
                rounded-2xl
                p-6 sm:p-7 lg:p-8
                hover:border-[#E50000]
                transition-all duration-300
              "
            >
              <div className="flex items-center gap-4 sm:gap-5 mb-5 sm:mb-6">
                <div className="
                  w-12 h-12 sm:w-14 sm:h-14
                  flex items-center justify-center
                  rounded-lg bg-black border border-white/10
                ">
                  <img src={item.icon} alt="" className="w-6 sm:w-7" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold">
                  {item.title}
                </h3>
              </div>

              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                StreamVibe is optimized for both Android and iOS devices.
                Download our app from the Google Play Store or the Apple App Store.
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Devices