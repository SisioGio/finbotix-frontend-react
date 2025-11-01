import React from 'react';
import { FaRobot, FaComments, FaFileAlt, FaEnvelopeOpenText, FaCogs } from 'react-icons/fa';

const services = [
  {
    icon: <FaRobot size={40} className="text-fuchsia-500" />,
    title: 'Conversational AI Agents',
    description: 'Engage customers with human-like AI agents that understand, converse, and take actions in real-time.',
  },
  {
    icon: <FaComments size={40} className="text-blue-500" />,
    title: 'Intelligent Chatbot Solutions',
    description: 'Automate support with chatbots that adapt to customer needs and scale effortlessly.',
  },
  {
    icon: <FaFileAlt size={40} className="text-fuchsia-500" />,
    title: 'Advanced Document Extraction',
    description: 'Extract and process data from documents for just $0.01 per page — fast, accurate, automated.',
  },
  {
    icon: <FaEnvelopeOpenText size={40} className="text-blue-500" />,
    title: 'AI-Driven Email Marketing',
    description: 'Target the right audience with personalized emails crafted and optimized by AI.',
  },
  {
    icon: <FaCogs size={40} className="text-fuchsia-500" />,
    title: 'Process Automation & Digitalization',
    description: 'Streamline workflows and eliminate inefficiencies with smart, scalable automation.',
  },
];

const Services = () => (
  <section id="services" className="py-16 px-4 bg-gray-100">
    <h3 className="text-3xl font-bold text-center mb-12">Our Expert Services</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {services.map((service, index) => (
        <div key={index} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <div className="mb-4">{service.icon}</div>
          <h4 className="text-xl font-semibold mb-2">{service.title}</h4>
          <p className="text-gray-700">{service.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Services;
