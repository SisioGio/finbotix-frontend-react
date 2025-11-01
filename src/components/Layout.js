import React from "react";
import { motion } from 'framer-motion';
import MainNav from './mainNav';
import { FaTwitter, FaFacebook, FaLinkedin, FaInstagram, FaArrowUp } from 'react-icons/fa';
import CookieBanner from "./CookieBanner";
import NewsletterPopup from "./NewsLetterPopUp";
const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-indigo-800 via-purple-800 to-fuchsia-700 ">
    <div id='header' >
    <MainNav/>
    </div>
  
  
    <div id='main-container'className='flex-grow bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 flex items-center' style={{'padding-top':"5rem"}} >
      {/* style={{'margin-top':"5rem"}} */}
   {children}

  
    </div>

    <footer className="bg-black text-white text-center py-6">
    <p>&copy; {new Date().getFullYear()} Finbotix. All rights reserved.</p>
  </footer>
  

    {/* <NewsletterPopup /> */}

  
 
    {/* <CookieBanner /> */}




  </div>
  );
};

export default Layout;
