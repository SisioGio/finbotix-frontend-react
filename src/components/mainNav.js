import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";

const MainNav = () => {
  const { logout, auth } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = () => {
    setIsOpen(false); // Close the mobile menu when a link is clicked
  };

  return (
    <nav className="fixed top-0 left-0 w-full h-20 z-50 bg-gradient-to-r  from-blue-500 to-fuchsia-500 shadow-lg">
  <div className="mx-auto flex justify-between items-center px-6 h-full max-w-7xl">
    {/* Logo */}
    <a
      href="/#home"
      className="text-2xl font-bold text-white tracking-wide hover:opacity-80 transition duration-300"
    >
      Finbotix
    </a>

    {/* Mobile Menu Button */}
    <button
      className="xl:hidden text-white text-2xl focus:outline-none hover:text-indigo-500 transition"
      onClick={() => setIsOpen(!isOpen)}
      aria-label="Toggle menu"
    >
      ☰
    </button>

    {/* Nav Links */}
    <ul
  className={`z-30 absolute xl:static top-20 left-0 w-full xl:w-auto px-6 py-4 xl:px-0 transition-all duration-300 ease-in-out transform
    ${isOpen ? 'block shadow-lg xl:shadow-none' : 'hidden xl:block'}
    bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 xl:bg-none xl:bg-transparent
    xl:flex xl:items-center xl:space-x-5`}
>
      {[
        { label: 'Home', href: '/#home' },
        { label: 'Services', href: '/#services' },
        { label: 'Use Cases', href: '/#usecases' },
     
        { label: 'FAQs', href: '/#faqs' },
      ].map((item) => (
        <li
  key={item.label}
  className="py-2 px-3 hover:bg-indigo-600 rounded-md transition"
>
  <a
    href={item.href}
    onClick={handleLinkClick}
    className="text-white text-base font-medium  block w-full text-center"
  >
    {item.label}
  </a>
</li>

      ))}

      {auth ? (
        <>
          <li className="py-2 px-3 text-center">
            <Link to="/demo" onClick={handleLinkClick} className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white px-4 py-2 rounded-md font-medium hover:opacity-90 transition">
              Try it Out!
            </Link>
          </li>
          {/* <li className="py-2 px-3 text-center hover:bg-gray-100 rounded-md">
            <Link to="/account" onClick={handleLinkClick} className="text-white text-base font-medium hover:text-indigo-500">
              Account
            </Link>
          </li> */}
          <li className="py-2 px-3 text-center hover:bg-red-100 rounded-md">
            <button
              onClick={() => {
                logout();
                setIsOpen(false);
              }}
              className="text-red-500 text-base font-medium hover:text-red-600"
            >
              Logout
            </button>
          </li>
        </>
      ) : (
        <>
          <li className="py-2 px-3 text-center">
            <Link to="/login" onClick={handleLinkClick} className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white px-4 py-2 rounded-md font-medium hover:opacity-90 transition">
              Login
            </Link>
          </li>
          <li className="py-2 px-3 text-center">
            <Link to="/register" onClick={handleLinkClick} className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white px-4 py-2 rounded-md font-medium hover:opacity-90 transition">
              Register
            </Link>
          </li>
        </>
      )}
    </ul>
  </div>
</nav>


  );
};

export default MainNav;
