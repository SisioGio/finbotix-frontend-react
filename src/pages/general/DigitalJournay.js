import React from 'react';

const steps = [
  {
    title: 'Standardize',
    description: 'Create consistent processes to reduce variability and improve quality.',
  },
  {
    title: 'Digitize',
    description: 'Convert manual records into digital formats for easier access and better efficiency.',
  },
  {
    title: 'Automate',
    description: 'Automate repetitive tasks to save time, reduce errors, and boost productivity.',
  },
  {
    title: 'Integrate AI',
    description: 'Leverage AI to gain insights, predict trends, and make smarter decisions.',
  },
  {
    title: 'Transform',
    description: 'Combine all steps to transform your business for sustainable growth.',
  },
];

const DigitalJourney = () => (
  <section className="py-16 px-4 bg-gray-50">
    <h3 className="text-3xl font-bold text-center mb-12">The Digital Journey</h3>
    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
      {steps.map((step, index) => (
        <div key={index} className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
          <h4 className="text-xl font-semibold mb-2">{step.title}</h4>
          <p className="text-gray-700">{step.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default DigitalJourney;
