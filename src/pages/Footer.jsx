import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTwitter,
  faFacebookF,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import {
  faLocationDot,
  faPhone,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-12 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* About */}
        <div>
          <h2 className="text-white text-lg font-semibold mb-4">About</h2>
          <p className="text-gray-400 mb-6">
            Hi, I’m <span className="text-white font-semibold">Sandeep Saw</span>, 
            a B.Tech CSE student passionate about Web Development, AI, and ML.  
            I love building useful projects and sharing knowledge with others.
          </p>
          <div className="flex space-x-4">
            <a href="https://twitter.com" target="_blank" className="bg-gray-800 p-3 rounded-full">
              <FontAwesomeIcon icon={faTwitter} className="text-white" />
            </a>
            <a href="https://facebook.com" target="_blank" className="bg-gray-800 p-3 rounded-full">
              <FontAwesomeIcon icon={faFacebookF} className="text-white" />
            </a>
            <a href="https://instagram.com" target="_blank" className="bg-gray-800 p-3 rounded-full">
              <FontAwesomeIcon icon={faInstagram} className="text-white" />
            </a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h2 className="text-white text-lg font-semibold mb-4">Links</h2>
          <ul className="space-y-3">
            {["Home", "About", "Services", "Projects", "Contact"].map((item) => (
              <li key={item} className="flex items-center space-x-2">
                <span>→</span>
                <a href="#" className="hover:text-white">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h2 className="text-white text-lg font-semibold mb-4">Services</h2>
          <ul className="space-y-3">
            {[
              "Web Development",
              "UI/UX Design",
              "AI & ML Projects",
              "Data Analysis",
              "Educational Content (YouTube)"
            ].map((service) => (
              <li key={service} className="flex items-center space-x-2">
                <span>→</span>
                <a href="#" className="hover:text-white">
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-white text-lg font-semibold mb-4">
            Have a Questions?
          </h2>
          <ul className="space-y-4">
            <li className="flex space-x-3 items-start">
              <FontAwesomeIcon icon={faLocationDot} className="mt-1" />
              <span>
                Nehru Nagar, Bhopal, Madhya Pradesh, India
              </span>
            </li>
            <li className="flex space-x-3 items-center">
              <FontAwesomeIcon icon={faPhone} />
              <span>+91 89-9089-56-67</span>
            </li>
            <li className="flex space-x-3 items-center">
              <FontAwesomeIcon icon={faEnvelope} />
              <span>sandeep@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="mt-12 border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Sandeep Saw | All Rights Reserved.
      </div>
    </footer>
  );
}
