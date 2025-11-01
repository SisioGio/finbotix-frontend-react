import React, { useState,useEffect } from 'react';

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import Home from "./pages/general/Home";
import NotFound from "./pages/general/NotFound";

import { useAuth } from './utils/AuthContext';
import ContactForm from './pages/general/ContactForm';

import PrivacyStatement from './components/PrivacyStatement';



import{initGa, trackPageView} from './myGa'
import { useLocation } from "react-router-dom";


const App = () => {

  const { auth } = useAuth();
  const location = useLocation()
  useEffect(() => {
    trackPageView(location.pathname + location.search);
  }, [location]);

  return (

    
     
<Layout>
   
        <Routes>
          <Route path="/" element={<Home />} />
         
          <Route path="/contact" element={<ContactForm />} />

          <Route path ='/privacy-policy' element={<PrivacyStatement/>}/>
         
          
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Layout>
   
  );
};

export default App;
