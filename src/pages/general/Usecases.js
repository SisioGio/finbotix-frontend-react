import React from 'react';

const useCases = [
  'Customer Support Automation',
  'Lead Qualification & Appointment Setting',
  'Invoice and Document Processing',
  'AI-Personalized Customer Outreach',
  'Onboarding & FAQ Automation',
  'Claims & Dispute Handling',
];

const UseCases = () => (
  <section id="usecases" className="py-16 px-4 bg-white">
    <h3 className="text-3xl font-bold text-center mb-12">Popular Use Cases</h3>
    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
      {useCases.map((useCase, index) => (
        <div key={index} className="bg-gray-100 p-6 rounded-lg shadow hover:shadow-md transition">
          <h4 className="font-semibold text-lg">{useCase}</h4>
          <p className="mt-2 text-gray-700">
            Learn how Finbotix can improve your business operations with AI tailored to your needs.
          </p>
        </div>
      ))}
    </div>
  </section>
);

export default UseCases;
