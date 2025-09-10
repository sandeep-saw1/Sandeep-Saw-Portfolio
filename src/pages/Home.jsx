import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLinkedin,
  faInstagram,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";
import { faXmark, faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

// Hire Page Component
const HirePage = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-lg w-full max-w-md border border-amber-300">
        <div className="bg-amber-400 text-black p-4 flex justify-between items-center">
          <h3 className="font-bold text-xl">Get In Touch</h3>
          <button 
            onClick={onClose}
            className="text-black hover:text-gray-800"
          >
            <FontAwesomeIcon icon={faXmark} size="lg" />
          </button>
        </div>
        
        <div className="p-6">
          <div className="space-y-4">
            <div className="flex items-center p-3 bg-gray-800 rounded-lg">
              <div className="bg-amber-500 p-3 rounded-full mr-4">
                <FontAwesomeIcon icon={faEnvelope} className="text-white" />
              </div>
              <div>
                <p className="text-amber-300 font-medium">Email</p>
                <p className="text-white">sandeep@example.com</p>
              </div>
            </div>
            
            <div className="flex items-center p-3 bg-gray-800 rounded-lg">
              <div className="bg-amber-500 p-3 rounded-full mr-4">
                <FontAwesomeIcon icon={faPhone} className="text-white" />
              </div>
              <div>
                <p className="text-amber-300 font-medium">Phone</p>
                <p className="text-white">+91 34-56-2966-00</p>
              </div>
            </div>
            
            <div className="flex items-center p-3 bg-gray-800 rounded-lg">
              <div className="bg-amber-500 p-3 rounded-full mr-4">
                <FontAwesomeIcon icon={faLinkedin} className="text-white" />
              </div>
              <div>
                <p className="text-amber-300 font-medium">LinkedIn</p>
                <a 
                  href="https://www.linkedin.com/in/sandeep-saw-74402b28b/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-amber-300"
                >
                  linkedin.com/in/sandeep-saw
                </a>
              </div>
            </div>
            
            <div className="flex items-center p-3 bg-gray-800 rounded-lg">
              <div className="bg-amber-500 p-3 rounded-full mr-4">
                <FontAwesomeIcon icon={faGithub} className="text-white" />
              </div>
              <div>
                <p className="text-amber-300 font-medium">GitHub</p>
                <a 
                  href="https://github.com/sandeep-saw1" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-amber-300"
                >
                  github.com/sandeep-saw1
                </a>
              </div>
            </div>
          </div>
          
          <button 
            onClick={onClose}
            className="w-full mt-6 py-3 bg-amber-500 text-black font-bold rounded-lg hover:bg-amber-400"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

// Home Component
const Home = () => {
  const [showHirePage, setShowHirePage] = useState(false);

  return (
    <div className="h-auto md:h-[calc(100vh-30px)] flex flex-col md:flex-row">
      {/* Left page */}
      <div className="h-auto md:h-[100vh] w-full md:w-1/2 py-10 px-6 md:py-50 md:px-30 text-center md:text-left">
        <p className="font-bold text-amber-300 mt-20 md:mt-5">HELLO !</p>
        <h1 className="font-bold text-4xl md:text-6xl mt-5 text-white">
          I'm{" "}
          <span className="font-bold text-4xl md:text-6xl text-amber-300">
            Sandeep Saw
          </span>
        </h1>
        <h1 className="font-bold text-2xl md:text-3xl mt-4">
          A Frontend Developer
        </h1>
        <div className="mt-4 flex flex-col md:flex-row items-center md:items-start justify-center md:justify-start gap-4">
          <button 
            onClick={() => setShowHirePage(true)}
            className="px-6 py-3 border rounded-4xl bg-amber-300 font-bold text-black cursor-pointer hover:bg-amber-50"
          >
            HIRE ME
          </button>
          <Link to={'/project'} className="px-6 py-3 border rounded-4xl font-bold text-white cursor-pointer hover:bg-amber-300 hover:text-black">
            MY WORK
          </Link>
        </div>
        <div className="mt-6 flex gap-6 justify-center md:justify-start text-3xl">
          <a
            href="https://github.com/sandeep-saw1"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faGithub} className="text-amber-300 hover:text-gray-600" />
          </a>

          <a
            href="https://www.linkedin.com/in/sandeep-saw-74402b28b/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon
              icon={faLinkedin}
              className="text-blue-600 hover:text-blue-800"
            />
          </a>

          <a
            href="https://www.instagram.com/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon
              icon={faInstagram}
              className="text-pink-500 hover:text-pink-700"
            />
          </a>

          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon
              icon={faFacebook}
              className="text-blue-500 hover:text-blue-700"
            />
          </a>
        </div>
      </div>

      {/* Right page */}
      <div className="h-auto md:h-[100vh] w-full md:w-1/2 flex justify-center items-center">
        <img
          className="h-[50vh] md:h-[70vh] rounded-4xl my-10 md:mt-40 mx-0 md:mx-40"
          src="/iam.jpg"
          alt="Sandeep Saw"
        />
      </div>
      
      {/* Render Hire Page when showHirePage is true */}
      {showHirePage && <HirePage onClose={() => setShowHirePage(false)} />}
    </div>
  );
};

export default Home;