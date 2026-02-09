import React from 'react'

const Footer = () => {
  return (
  <footer className="bg-black text-gray-400 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">

        {/* TOP GRID */}
        <div className="
          grid grid-cols-2
          sm:grid-cols-3
          md:grid-cols-4
          lg:grid-cols-6
          gap-8 sm:gap-10
        ">
          <div>
            <h3 className="text-white font-semibold mb-4">Home</h3>
            <ul className="space-y-2 text-sm">
              <li><a className="hover:text-white" href="#">Categories</a></li>
              <li><a className="hover:text-white" href="#">Devices</a></li>
              <li><a className="hover:text-white" href="#">Pricing</a></li>
              <li><a className="hover:text-white" href="#">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Movies</h3>
            <ul className="space-y-2 text-sm">
              <li><a className="hover:text-white" href="#">Genres</a></li>
              <li><a className="hover:text-white" href="#">Trending</a></li>
              <li><a className="hover:text-white" href="#">New Release</a></li>
              <li><a className="hover:text-white" href="#">Popular</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Shows</h3>
            <ul className="space-y-2 text-sm">
              <li><a className="hover:text-white" href="#">Genres</a></li>
              <li><a className="hover:text-white" href="#">Trending</a></li>
              <li><a className="hover:text-white" href="#">New Release</a></li>
              <li><a className="hover:text-white" href="#">Popular</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><a className="hover:text-white" href="#">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Subscription</h3>
            <ul className="space-y-2 text-sm">
              <li><a className="hover:text-white" href="#">Plans</a></li>
              <li><a className="hover:text-white" href="#">Features</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Connect With Us</h3>
            <div className="flex gap-3">
              {[
                "./icon/Icon.png",
                "./icon/Icon-1.png",
                "./icon/Icon-2.png",
              ].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="
                    w-9 h-9 sm:w-10 sm:h-10
                    bg-[#141414]
                    rounded-md
                    flex items-center justify-center
                    hover:bg-[#1f1f1f]
                    transition
                  "
                >
                  <img src={icon} alt="" className="w-4 sm:w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-800 my-10"></div>

        {/* BOTTOM */}
        <div className="
          flex flex-col
          md:flex-row
          justify-between
          items-center
          gap-4
          pb-8
          text-sm
        ">
          <p>©2023 StreamVibe. All Rights Reserved</p>

          <div className="flex gap-4 sm:gap-6">
            <a href="#" className="hover:text-white">Terms of Use</a>
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Cookie Policy</a>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer