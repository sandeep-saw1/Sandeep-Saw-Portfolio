import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark, faEnvelope, faPhone, faDownload } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

const HirePage = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-gray-900 rounded-lg w-full max-w-4xl border border-amber-300 overflow-hidden my-8">
        {/* Header */}
        <div className="bg-amber-400 text-black p-4 flex justify-between items-center">
          <h3 className="font-bold text-2xl">Hire Sandeep Saw</h3>
          <button 
            onClick={onClose}
            className="text-black hover:text-gray-800 p-2 rounded-full hover:bg-amber-500 transition"
          >
            <FontAwesomeIcon icon={faXmark} size="lg" />
          </button>
        </div>
        
        {/* Content */}
        <div className="p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column - Contact Info */}
            <div>
              <h4 className="text-amber-300 text-xl font-bold mb-4">Contact Information</h4>
              
              <div className="space-y-4">
                <div className="flex items-center p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition">
                  <div className="bg-amber-500 p-3 rounded-full mr-4">
                    <FontAwesomeIcon icon={faEnvelope} className="text-white" />
                  </div>
                  <div>
                    <p className="text-amber-300 font-medium">Email</p>
                    <p className="text-white">sandeep@example.com</p>
                  </div>
                </div>
                
                <div className="flex items-center p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition">
                  <div className="bg-amber-500 p-3 rounded-full mr-4">
                    <FontAwesomeIcon icon={faPhone} className="text-white" />
                  </div>
                  <div>
                    <p className="text-amber-300 font-medium">Phone</p>
                    <p className="text-white">+91 98765 43210</p>
                  </div>
                </div>
                
                <div className="flex items-center p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition">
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
                
                <div className="flex items-center p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition">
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
            </div>
            
            {/* Right Column - Skills and Resume */}
            <div>
              <h4 className="text-amber-300 text-xl font-bold mb-4">Skills & Expertise</h4>
              
              <div className="mb-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-amber-500 text-black px-3 py-1 rounded-full text-sm">HTML5</span>
                  <span className="bg-amber-500 text-black px-3 py-1 rounded-full text-sm">CSS3</span>
                  <span className="bg-amber-500 text-black px-3 py-1 rounded-full text-sm">JavaScript</span>
                  <span className="bg-amber-500 text-black px-3 py-1 rounded-full text-sm">React</span>
                  <span className="bg-amber-500 text-black px-3 py-1 rounded-full text-sm">Tailwind CSS</span>
                  <span className="bg-amber-500 text-black px-3 py-1 rounded-full text-sm">Git</span>
                </div>
                
                <p className="text-white mb-4">
                  Frontend developer with experience in building responsive and user-friendly web applications. 
                  Passionate about creating clean, efficient code and intuitive user experiences.
                </p>
              </div>
              
              <div className="bg-amber-400 text-black p-4 rounded-lg">
                <h5 className="font-bold mb-2">Download Resume</h5>
                <p className="mb-3 text-sm">Get a complete overview of my experience and skills</p>
                <button className="flex items-center justify-center gap-2 bg-black text-amber-300 px-4 py-2 rounded-lg hover:bg-gray-800 w-full">
                  <FontAwesomeIcon icon={faDownload} />
                  Download PDF
                </button>
              </div>
            </div>
          </div>
          
          {/* Call to Action */}
          <div className="mt-8 p-4 bg-gray-800 rounded-lg text-center">
            <h4 className="text-amber-300 text-lg font-bold mb-2">Ready to work together?</h4>
            <p className="text-white mb-4">I'm available for freelance projects and full-time opportunities</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 py-3 bg-amber-500 text-black font-bold rounded-lg hover:bg-amber-400 transition">
                Send Message
              </button>
              <button 
                onClick={onClose}
                className="px-6 py-3 border border-amber-500 text-amber-300 font-bold rounded-lg hover:bg-amber-500 hover:text-black transition"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HirePage;