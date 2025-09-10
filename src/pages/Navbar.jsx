import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="h-30 flex justify-between items-center w-full fixed bg-black px-4 md:px-10">
      <h1 className="text-2xl font-bold text-white">Sandeep Saw</h1>

      {/* Desktop menu */}
      <ul className="hidden md:flex list-none gap-10 cursor-pointer">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `font-bold text-white pb-1 hover:text-amber-300 hover:border-b-2 hover:border-yellow-400 ${
              isActive ? "text-amber-300 border-b-2 border-yellow-400" : ""
            }`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="about"
          className={({ isActive }) =>
            `font-bold text-white pb-1 hover:text-amber-300 hover:border-b-2 hover:border-yellow-400 ${
              isActive ? "text-amber-300 border-b-2 border-yellow-400" : ""
            }`
          }
        >
          About
        </NavLink>
        <NavLink
          to="/resume"
          className={({ isActive }) =>
            `font-bold text-white pb-1 hover:text-amber-300 hover:border-b-2 hover:border-yellow-400 ${
              isActive ? "text-amber-300 border-b-2 border-yellow-400" : ""
            }`
          }
        >
          Resume
        </NavLink>
        <NavLink
          to="/service"
          className={({ isActive }) =>
            `font-bold text-white pb-1 hover:text-amber-300 hover:border-b-2 hover:border-yellow-400 ${
              isActive ? "text-amber-300 border-b-2 border-yellow-400" : ""
            }`
          }
        >
          Services
        </NavLink>
        <NavLink
          to="/skill"
          className={({ isActive }) =>
            `font-bold text-white pb-1 hover:text-amber-300 hover:border-b-2 hover:border-yellow-400 ${
              isActive ? "text-amber-300 border-b-2 border-yellow-400" : ""
            }`
          }
        >
          Skills
        </NavLink>
        <NavLink
          to="/project"
          className={({ isActive }) =>
            `font-bold text-white pb-1 hover:text-amber-300 hover:border-b-2 hover:border-yellow-400 ${
              isActive ? "text-amber-300 border-b-2 border-yellow-400" : ""
            }`
          }
        >
          Projects
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `font-bold text-white pb-1 mr-10 hover:text-amber-300 hover:border-b-2 hover:border-yellow-400 ${
              isActive ? "text-amber-300 border-b-2 border-yellow-400" : ""
            }`
          }
        >
          Contact
        </NavLink>
      </ul>

      {/* Mobile menu button */}
      <button
        className="md:hidden text-white"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile menu */}
      {open && (
        <ul className="absolute top-20 left-0 w-full bg-black flex flex-col items-center gap-6 py-6 md:hidden shadow-lg">
          <NavLink
            to="/"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `font-bold text-white pb-1 hover:text-amber-300 hover:border-b-2 hover:border-yellow-400 ${
                isActive ? "text-amber-300 border-b-2 border-yellow-400" : ""
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `font-bold text-white pb-1 hover:text-amber-300 hover:border-b-2 hover:border-yellow-400 ${
                isActive ? "text-amber-300 border-b-2 border-yellow-400" : ""
              }`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/resume"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `font-bold text-white pb-1 hover:text-amber-300 hover:border-b-2 hover:border-yellow-400 ${
                isActive ? "text-amber-300 border-b-2 border-yellow-400" : ""
              }`
            }
          >
            Resume
          </NavLink>
          <NavLink
            to="/service"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `font-bold text-white pb-1 hover:text-amber-300 hover:border-b-2 hover:border-yellow-400 ${
                isActive ? "text-amber-300 border-b-2 border-yellow-400" : ""
              }`
            }
          >
            Services
          </NavLink>
          <NavLink
            to="/skill"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `font-bold text-white pb-1 hover:text-amber-300 hover:border-b-2 hover:border-yellow-400 ${
                isActive ? "text-amber-300 border-b-2 border-yellow-400" : ""
              }`
            }
          >
            Skills
          </NavLink>
          <NavLink
            to="/project"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `font-bold text-white pb-1 hover:text-amber-300 hover:border-b-2 hover:border-yellow-400 ${
                isActive ? "text-amber-300 border-b-2 border-yellow-400" : ""
              }`
            }
          >
            Projects
          </NavLink>
          <NavLink
            to="/contact"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `font-bold text-white pb-1 hover:text-amber-300 hover:border-b-2 hover:border-yellow-400 ${
                isActive ? "text-amber-300 border-b-2 border-yellow-400" : ""
              }`
            }
          >
            Contact
          </NavLink>
        </ul>
      )}
    </div>
  );
};

export default Navbar;
