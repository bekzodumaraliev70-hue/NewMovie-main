import React from 'react'

const Questions = () => {
  return (
     <section className="bg-black text-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">

        {/* TOP */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-12">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl mb-3">
              Frequently Asked Questions
            </h1>
            <p className="text-[#999999] max-w-2xl text-sm sm:text-base">
              Got questions? We've got answers! Check out our FAQ section to find
              answers to the most common questions about StreamVibe.
            </p>
          </div>

          <button className="
            bg-[#E50000] text-white
            px-6 py-3 rounded-lg
            text-sm sm:text-base
            hover:bg-red-700 transition
            self-start lg:self-auto
          ">
            Ask a Question
          </button>
        </div>

        {/* QUESTIONS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* CARD */}
          {[
            {
              icon: "/public/img/img1.png",
              title: "What is StreamVibe?",
              desc: "StreamVibe is a streaming service that allows you to watch movies and shows on demand.",
            },
            {
              icon: "/public/img/2img.png",
              title: "How much does StreamVibe cost?",
            },
            {
              icon: "/public/img/img3.png",
              title: "What content is available on StreamVibe?",
            },
            {
              icon: "/public/img/img4.png",
              title: "How can I watch StreamVibe?",
            },
            {
              icon: "/public/img/img1.png",
              title: "What is StreamVibe?",
            },
            {
              icon: "/public/img/2img.png",
              title: "How much does StreamVibe cost?",
            },
            {
              icon: "/public/img/img3.png",
              title: "What content is available on StreamVibe?",
            },
            {
              icon: "/public/img/img4.png",
              title: "How can I watch StreamVibe?",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="
                flex gap-4 p-5 sm:p-6
                bg-[#0F0F0F]
                border border-white/10
                rounded-xl
                hover:border-[#E50000]
                transition
              "
            >
              <img
                src={item.icon}
                alt=""
                className="w-8 h-8 sm:w-10 sm:h-10"
              />

              <div>
                <h3 className="text-base sm:text-lg mb-1">
                  {item.title}
                </h3>
                {item.desc && (
                  <p className="text-[#999999] text-sm sm:text-base">
                    {item.desc}
                  </p>
                )}
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Questions