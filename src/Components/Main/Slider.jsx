import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const movies = [
  {
    title: "The Godfather Part I",
    img: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
  },
  {
    title: "Schindler's List",
    img: "https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg",
  },
  {
    title: "12 Angry Men",
    img: "https://image.tmdb.org/t/p/w500/ppd84D2i9W8jXmsyInGyihiSyqz.jpg",
  },
  {
    title: "Spirited Away",
    img: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
  },
  {
    title: "The Dark Knight",
    img: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  },
   {
    title: "The Dark Knight",
    img: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  },
   {
    title: "The Dark Knight",
    img: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  },
];

const Slider = () => {
  return (
    
    <section className="bg-black w-full py-10 sm:py-14">

      {/* TITLE */}
      <div className="px-4 sm:px-10 lg:px-16 mb-6 sm:mb-10">
        <h1 className="text-xl sm:text-2xl md:text-3xl text-white">
          Explore our wide variety of categories
        </h1>
        <p className="text-gray-500 mt-3 max-w-3xl text-sm sm:text-base">
          Whether you're looking for a comedy to make you laugh, a drama to make
          you think, or a documentary to learn something new
        </p>
      </div>

      <Swiper
        modules={[Autoplay]}
        loop
        spaceBetween={20}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        breakpoints={{
          0: { slidesPerView: 1.4 },
          480: { slidesPerView: 2.2 },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
        }}
        className="px-4 sm:px-10 lg:px-16"
      >
        {movies.map((movie, i) => (
          <SwiperSlide key={i}>
            <div className="bg-zinc-900 rounded-2xl overflow-hidden group">

              <img
                src={movie.img}
                alt={movie.title}
                className="w-full h-[220px] sm:h-[260px] lg:h-[280px]
                object-cover transition-transform duration-300
                group-hover:scale-105"
              />

              <p className="text-white text-xs sm:text-sm text-center py-2 px-2">
                {movie.title}
              </p>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>

    </section>
  )
}

export default Slider