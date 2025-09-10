import React from "react";

const About = () => {
  return (
    <div className="flex flex-col md:flex-row h-auto md:h-[100vh] w-full">
      {/* Left Section - Image */}
      <div className="w-full md:w-[40%] flex justify-center items-center p-6">
        <img
          className="w-[250px] md:w-[300px] lg:w-[350px] rounded-2xl object-cover mt-30 "
          src={"/iam.jpg"}
          alt="Profile"
        />
      </div>

      {/* Right Section - Content */}
      <div className="w-full md:w-[60%] p-6 md:p-10 lg:p-16 flex flex-col justify-center md:mt-44">
        <h1 className="text-4xl md:text-5xl font-bold text-white">About Me</h1>
        <p className="mt-4 text-gray-300 text-sm md:text-base leading-relaxed">
          I am a <span className="text-amber-300 font-semibold">Frontend Developer</span> with a passion for building modern,
          user-friendly, and fully responsive websites. Using my skills in
          <span className="text-amber-300 font-semibold"> HTML, CSS, JavaScript, React.js, and Tailwind CSS</span>, I create
          clean and interactive web applications that deliver a great user
          experience. I enjoy turning ideas into reality through code and
          constantly improving my skills to stay updated with the latest
          technologies.
        </p>

        {/* Details */}
        <div className="mt-6 space-y-2 text-white">
          <h2 className="font-bold">
            Name: <span className="text-gray-400 ml-2">Sandeep Saw</span>
          </h2>
          <h2 className="font-bold">
            Date of Birth: <span className="text-gray-400 ml-2">August 15, 2006</span>
          </h2>
          <h2 className="font-bold">
            Address: <span className="text-gray-400 ml-2">Bhopal, Madhya Pradesh</span>
          </h2>
          <h2 className="font-bold">
            Zip Code: <span className="text-gray-400 ml-2">462003</span>
          </h2>
          <h2 className="font-bold">
            Email: <span className="text-gray-400 ml-2">sandeep@gmail.com</span>
          </h2>
          <h2 className="font-bold">
            Phone: <span className="text-gray-400 ml-2">7845-00-5678</span>
          </h2>
        </div>

        {/* Projects + Button */}
        <div className="mt-6">
          <h1 className="font-bold text-amber-300 text-2xl md:text-3xl">
            25 <span className="text-white text-lg md:text-2xl">Projects Completed</span>
          </h1>
         <a href="https://drive.google.com/file/d/1ycoG5uCij7wWyl3J9uWXMtAWhvhB2gXl/view?usp=drivesdk">
           <button className="mt-4 px-6 py-3 bg-amber-300 cursor-pointer text-black font-bold rounded-2xl hover:bg-amber-400 transition">
            DOWNLOAD CV
          </button>
         </a>
        </div>
      </div>
    </div>
  );
};

export default About;
