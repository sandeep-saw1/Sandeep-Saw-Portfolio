import React from "react";

const Services = () => {
  return (
    <div className="min-h-screen w-full bg-black px-6 md:px-20 py-20">
      {/* Title */}
      <h1 className="text-white text-4xl md:text-5xl mt-20 font-bold text-center">
        Services
      </h1>

      {/* Paragraph */}
      <p className="text-[#999999] text-sm md:text-base mt-5 text-center max-w-3xl mx-auto">
        I provide complete development solutions including modern web design,
        professional photography, and full-stack web development. With expertise
        in HTML, CSS, JavaScript, React, and React Native, I create responsive
        websites and mobile applications that are visually appealing,
        user-friendly, and scalable.
      </p>

      {/* Service Cards */}
      <div className="flex flex-col md:flex-row justify-around gap-6 mt-10">
        {/* Card 1 */}
        <div className="group bg-[#1A1A1A] flex flex-col items-center text-center p-10 rounded-xl shadow-lg hover:bg-amber-400 transition">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1828/1828884.png"
            alt="Web Design"
            className="h-16 w-16 mb-6 transition group-hover:invert"
          />
          <h1 className="text-white font-semibold text-lg tracking-wide transition group-hover:text-black">
            WEB DESIGN
          </h1>
          <div className="w-10 h-[2px] bg-amber-400 mt-3 transition group-hover:bg-black"></div>
        </div>

        {/* Card 2 */}
        <div className="group bg-[#1A1A1A] flex flex-col items-center text-center p-10 rounded-xl shadow-lg hover:bg-amber-400 transition">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2921/2921222.png"
            alt="Photography"
            className="h-16 w-16 mb-6 transition group-hover:invert"
          />
          <h1 className="text-white font-semibold text-lg tracking-wide transition group-hover:text-black">
            PHOTOGRAPHY
          </h1>
          <div className="w-10 h-[2px] bg-amber-400 mt-3 transition group-hover:bg-black"></div>
        </div>

        {/* Card 3 */}
        <div className="group bg-[#1A1A1A] flex flex-col items-center text-center p-10 rounded-xl shadow-lg hover:bg-amber-400 transition">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2920/2920277.png"
            alt="Web Developer"
            className="h-16 w-16 mb-6 transition group-hover:invert"
          />
          <h1 className="text-white font-semibold text-lg tracking-wide transition group-hover:text-black">
            WEB DEVELOPER
          </h1>
          <div className="w-10 h-[2px] bg-amber-400 mt-3 transition group-hover:bg-black"></div>
        </div>
      </div>
    </div>
  );
};

export default Services;
