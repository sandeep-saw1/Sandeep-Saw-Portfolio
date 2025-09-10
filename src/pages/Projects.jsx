import React, { useState, useEffect } from "react";

const Projects = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Initial check
    checkScreenSize();
    
    // Add event listener for window resize
    window.addEventListener('resize', checkScreenSize);
    
    // Cleanup
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  return (
    <div className="bg-black min-h-screen px-5 md:px-10 py-20">
      {/* Heading */}
      <h1 className="font-bold text-4xl md:text-5xl text-white text-center mt-10 md:mt-20">
        My Projects
      </h1>
      <p className="text-gray-400 text-center mt-3 text-sm md:text-base">
        Showcasing some of my best work in web development and design.
      </p>

      {/* Project Row 1 */}
      <div className="w-full flex flex-col md:flex-row gap-3 mt-10">
        <div className="relative group h-[250px] md:h-[300px] w-full md:w-[30%] overflow-hidden">
          <img
            className="h-full w-full object-cover"
            src="https://static.vecteezy.com/system/resources/previews/011/066/416/original/portfolio-button-portfolio-speech-bubble-portfolio-colorful-web-banner-illustration-vector.jpg"
            alt="Project 1"
          />
          <div className={`absolute inset-0 bg-yellow-400/40 flex flex-col items-center justify-center 
                          ${isMobile ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition`}>
            <span className="text-black font-bold text-xl md:text-2xl text-center px-2">Portfolio App</span>
            <div className="flex mt-4">
              <a href="https://github.com/sandeep-saw1/My-Portfolio-Web">
                <button className="p-2 md:p-3 text-white bg-black cursor-pointer mx-1 md:mx-2 font-bold hover:bg-blue-600 text-sm md:text-base">
                  Code
                </button>
              </a>
              <a href="https://github.com/sandeep-saw1/My-Portfolio-Web">
                <button className="p-2 md:p-3 text-white bg-black cursor-pointer mx-1 md:mx-2 font-bold hover:bg-green-600 text-sm md:text-base">
                  Live View
                </button>
              </a>
            </div>
          </div>
        </div>

        <div className="relative group h-[250px] md:h-[300px] w-full md:w-[70%] overflow-hidden">
          <img
            className="h-full w-full object-cover"
            src="https://static.vecteezy.com/system/resources/previews/004/299/835/original/online-shopping-on-phone-buy-sell-business-digital-web-banner-application-money-advertising-payment-ecommerce-illustration-search-free-vector.jpg"
            alt="Project 2"
          />
          <div className={`absolute inset-0 bg-yellow-400/40 flex flex-col items-center justify-center 
                          ${isMobile ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition`}>
            <span className="text-black font-bold text-xl md:text-2xl text-center px-2">E-Commerce Website</span>
            <div className="flex mt-4">
              <a href="https://github.com/sandeep-saw1/E-Commerce-Websites">
                <button className="p-2 md:p-3 text-white bg-black cursor-pointer mx-1 md:mx-2 font-bold hover:bg-blue-600 text-sm md:text-base">
                  Code
                </button>
              </a>
              <a href="https://egamart.netlify.app/">
                <button className="p-2 md:p-3 text-white bg-black cursor-pointer mx-1 md:mx-2 font-bold hover:bg-green-600 text-sm md:text-base">
                  Live View
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Project Row 2 */}
      <div className="w-full flex flex-col md:flex-row gap-3 mt-10">
        <div className="relative group h-[250px] md:h-[300px] w-full md:w-[70%] overflow-hidden">
          <img
            className="h-full w-full object-cover"
            src="https://img.freepik.com/premium-vector/weather-vector-banner_36298-522.jpg"
            alt="Project 3"
          />
          <div className={`absolute inset-0 bg-yellow-400/40 flex flex-col items-center justify-center 
                          ${isMobile ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition`}>
            <span className="text-black font-bold text-xl md:text-2xl text-center px-2">Weather App</span>
            <div className="flex mt-4">
              <a href="https://github.com/sandeep-saw1/Weather-App">
                <button className="p-2 md:p-3 text-white bg-black cursor-pointer mx-1 md:mx-2 font-bold hover:bg-blue-600 text-sm md:text-base">
                  Code
                </button>
              </a>
              <a href="https://sandeep-saw1.github.io/Weather-App/">
                <button className="p-2 md:p-3 text-white bg-black cursor-pointer mx-1 md:mx-2 font-bold hover:bg-green-600 text-sm md:text-base">
                  Live View
                </button>
              </a>
            </div>
          </div>
        </div>

        <div className="relative group h-[250px] md:h-[300px] w-full md:w-[30%] overflow-hidden">
          <img
            className="h-full w-full object-cover"
            src="https://mir-s3-cdn-cf.behance.net/project_modules/disp/b6b8e464706557.5adb127a78419.jpg"
            alt="Project 4"
          />
          <div className={`absolute inset-0 bg-yellow-400/40 flex flex-col items-center justify-center 
                          ${isMobile ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition`}>
            <span className="text-black font-bold text-xl md:text-2xl text-center px-2">BookFinder App</span>
            <div className="flex mt-4">
              <a href="https://github.com/sandeep-saw1/BookFinder">
                <button className="p-2 md:p-3 text-white bg-black cursor-pointer mx-1 md:mx-2 font-bold hover:bg-blue-600 text-sm md:text-base">
                  Code
                </button>
              </a>
              <a href="https://silver-kheer-a01f5a.netlify.app/">
                <button className="p-2 md:p-3 text-white bg-black cursor-pointer mx-1 md:mx-2 font-bold hover:bg-green-600 text-sm md:text-base">
                  Live View
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Project Row 3 */}
      <div className="w-full flex flex-col md:flex-row gap-3 mt-10">
        <div className="relative group h-[250px] md:h-[300px] w-full md:w-[70%] overflow-hidden">
          <img
            className="h-full w-full object-cover"
            src="https://i1.wp.com/365webresources.com/wp-content/uploads/2018/07/Banners-Collection-For-Sketch.png?ssl=1"
            alt="Project 5"
          />
          <div className={`absolute inset-0 bg-yellow-400/40 flex flex-col items-center justify-center 
                          ${isMobile ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition`}>
            <span className="text-black font-bold text-xl md:text-2xl text-center px-2">To-Do App</span>
            <div className="flex mt-4">
              <a href="https://github.com/sandeep-saw1/To-Do-App">
                <button className="p-2 md:p-3 text-white bg-black cursor-pointer mx-1 md:mx-2 font-bold hover:bg-blue-600 text-sm md:text-base">
                  Code
                </button>
              </a>
              <a href="https://sandeep-saw1.github.io/To-Do-App/">
                <button className="p-2 md:p-3 text-white bg-black cursor-pointer mx-1 md:mx-2 font-bold hover:bg-green-600 text-sm md:text-base">
                  Live View
                </button>
              </a>
            </div>
          </div>
        </div>

        <div className="relative group h-[250px] md:h-[300px] w-full md:w-[30%] overflow-hidden">
          <img
            className="h-full w-full object-cover"
            src="https://cdn.slidesharecdn.com/ss_thumbnails/bankmanagementsystem-230205085234-1196de84-thumbnail.jpg?width=640&height=640&fit=bounds"
            alt="Project 6"
          />
          <div className={`absolute inset-0 bg-yellow-400/40 flex flex-col items-center justify-center 
                          ${isMobile ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition`}>
            <span className="text-black font-bold text-lg md:text-xl text-center px-2">Bank Management System</span>
            <div className="flex mt-4">
              <a href="https://github.com/sandeep-saw1/bank-management-system-project">
                <button className="p-2 md:p-3 text-white bg-black cursor-pointer mx-1 md:mx-2 font-bold hover:bg-blue-600 text-sm md:text-base">
                  Code
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;