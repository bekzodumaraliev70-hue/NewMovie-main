import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";



function Header() {

   const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/movies")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setMovies(data);
      })
      .catch(err => console.log(err));
  }, []);

    return (
        <header className="relative min-h-screen overflow-hidden bg-black">

      {movies.length > 0 && (
        <div className="absolute inset-0 z-0 opacity-60 hidden md:block">
          <Marquee speed={35} gradient={false} className="h-[220px] lg:h-[320px]">
            {movies.map(movie => (
              <img
                key={movie.id}
                src={movie.poster}
                alt=""
                className="h-[200px] lg:h-[300px] mx-3 lg:mx-4 rounded-xl object-cover"
              />
            ))}
          </Marquee>

          <Marquee
            speed={25}
            direction="right"
            gradient={false}
            className="h-[220px] lg:h-[320px] mt-4 lg:mt-6"
          >
            {movies.map(movie => (
              <img
                key={movie.id + "-2"}
                src={movie.poster}
                alt=""
                className="h-[200px] lg:h-[300px] mx-3 lg:mx-4 rounded-xl object-cover"
              />
            ))}
          </Marquee>
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/40 z-10"></div>

      <div className="relative z-20 min-h-screen flex items-end">
        <div className="text-center w-full mx-auto px-4 sm:px-6 pb-12 sm:pb-16">

          <div className="flex justify-center mb-5 sm:mb-6">
            <img
              src="/public/img/LogoHero.png"
              alt="Logo"
              className="h-10 sm:h-12 md:h-14"
            />
          </div>

          <h1 className="text-white font-bold mb-4 sm:mb-6
            text-2xl sm:text-4xl md:text-5xl lg:text-6xl">
            The Best Streaming Experience
          </h1>

          <p className="text-[#999999] mb-6 sm:mb-8 max-w-3xl mx-auto
            text-sm sm:text-base md:text-lg leading-relaxed">
            StreamVibe is the best streaming experience for watching your favorite
            movies and shows on demand, anytime, anywhere.
          </p>

          <button className="bg-[#E50000] text-white
            px-6 sm:px-10 py-3 sm:py-4
            rounded-lg hover:bg-red-700 transition
            text-sm sm:text-base
            flex items-center gap-2 mx-auto">
            ▶ Start Watching Now
          </button>

        </div>
      </div>
    </header>
    )
}

export default Header