import React from "react";

const Resume = () => {
  return (
    <div className="min-h-screen w-full pt-20 md:pt-40 px-4 md:px-8 bg-black">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 mt-10 md:mt-1">
          Resume
        </h1>
        <p className="mt-3 text-[#999999] text-sm md:text-base max-w-3xl mx-auto">
          I have built strong skills in <b>Java, HTML, CSS, JavaScript, ReactJS, Tailwind CSS, MySQL,</b> 
          and <b>Object-Oriented Programming</b>. Along my journey, I completed <b>Frontend & Web Development</b> 
          training at KG Coding (2023–2024) and advanced my expertise in <b>React Native Frontend</b> at 
          Sheriyans Coding School (2024–2025). These experiences strengthened my problem-solving ability, 
          design thinking, and real-world project-building skills.
        </p>
      </div>

      {/* Row 1 */}
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 justify-center">
        <div className="bg-[#1A1A1A] p-6 rounded-xl border border-transparent transition-all duration-500 w-full md:flex-1 
                        hover:shadow-[0_0_25px_rgba(255,189,57,0.3)] hover:border-amber-300/20 hover:-translate-y-1">
          <h1 className="text-sm md:text-lg font-bold text-[#FFBD39]">
            2010 - 2021
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-white">
            Class 10 (Matriculation)
          </h2>
          <p className="italic text-[#999999] text-sm md:text-base">
            MKW English Medium School
          </p>
          <p className="mt-3 text-[#999999] text-sm md:text-base">
            I completed my Class 10 in <b>2021</b> from MKW English Medium School, where I built a strong foundation in academics and technology.
          </p>
        </div>

        <div className="bg-[#1A1A1A] p-6 rounded-xl border border-transparent transition-all duration-500 w-full md:flex-1 
                        hover:shadow-[0_0_25px_rgba(255,189,57,0.3)] hover:border-amber-300/20 hover:-translate-y-1">
          <h1 className="text-sm md:text-lg font-bold text-[#FFBD39]">
            2021 - 2023
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-white">
            Class 12 (Science Stream)
          </h2>
          <p className="italic text-[#999999] text-sm md:text-base">
            RLSY College
          </p>
          <p className="mt-3 text-[#999999] text-sm md:text-base">
            I completed my <b>Class 12 in 2023</b> with the Science stream from RLSY College, which helped me explore problem-solving and analytical thinking.
          </p>
        </div>
      </div>

      {/* Row 2 */}
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 justify-center mt-6 md:mt-8">
        {/* Frontend & Web Development */}
        <div className="bg-[#1A1A1A] p-6 rounded-xl border border-transparent transition-all duration-500 w-full md:flex-1 
                        hover:shadow-[0_0_25px_rgba(255,189,57,0.3)] hover:border-amber-300/20 hover:-translate-y-1">
          <h1 className="text-sm md:text-lg font-bold text-[#FFBD39]">
            2023 - 2024
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-white">
            Frontend & Web Development
          </h2>
          <p className="italic text-[#999999] text-sm md:text-base">
            KG Coding
          </p>
          <p className="mt-3 text-[#999999] text-sm md:text-base">
            I completed my <b>Frontend and Web Development</b> training at KG Coding in <b>2024</b>, where I mastered HTML, CSS, JavaScript, and modern frameworks. This helped me build strong problem-solving skills and practical web projects.
          </p>
        </div>

        {/* React Native Frontend */}
        <div className="bg-[#1A1A1A] p-6 rounded-xl border border-transparent transition-all duration-500 w-full md:flex-1 
                        hover:shadow-[0_0_25px_rgba(255,189,57,0.3)] hover:border-amber-300/20 hover:-translate-y-1">
          <h1 className="text-sm md:text-lg font-bold text-[#FFBD39]">
            2024 - 2025
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-white">
            React Native Frontend
          </h2>
          <p className="italic text-[#999999] text-sm md:text-base">
            Sheriyans Coding School
          </p>
          <p className="mt-3 text-[#999999] text-sm md:text-base">
            In <b>2025</b>, I completed my <b>React Native Frontend</b> training from Sheriyans Coding School, where I specialized in building mobile applications with React Native, enhancing my ability to develop responsive and scalable apps.
          </p>
        </div>
      </div>

      {/* Button */}
      <div className="flex justify-center mt-12">
        <a href="https://drive.google.com/file/d/1ycoG5uCij7wWyl3J9uWXMtAWhvhB2gXl/view?usp=drivesdk"> 
          <button className="border font-bold bg-amber-300 px-8 py-3 cursor-pointer rounded-2xl 
                            hover:bg-amber-400 transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg hover:shadow-amber-300/20">
            DOWNLOAD CV
          </button>
        </a>
      </div>
    </div>
  );
};

export default Resume;