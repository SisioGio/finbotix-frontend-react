import React from 'react';
import { Mail, MessageSquare, Bot, FileText, Repeat } from 'lucide-react';
import ContactForm from './ContactForm';
import Hero from './Hero';
import Services from './Services';
import UseCases from './Usecases';
import DigitalJourney from './DigitalJournay';
export default function FinbotixLandingPage() {
  return (
    <div className="relative font-sans text-gray-800 bg-white w-full">

      <Hero/>

      <Services/>

      <UseCases/>

      <DigitalJourney/>

      <ContactForm/>
    </div>
  );
}
