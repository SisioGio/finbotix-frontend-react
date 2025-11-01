import React, { useState } from 'react';

const PrivacyStatement = () => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center z-50 w-full p-4">
      <div className="bg-white rounded-lg p-6 w-full md:w-3/4 lg:w-1/2">
        <h2 className="text-2xl font-bold mb-4">Privacy Policy</h2>
        <p className="text-sm mb-4">Effective Date: April 7th, 2025</p>

        <p className="mb-4">
          I, <strong>Alessio Massimo Giovannini</strong>, creator of <strong>Emailifit.com</strong>, am committed to protecting your privacy and ensuring that any information you share is handled with care and transparency. This privacy policy explains how data is collected, used, and protected when using our email generation tool based on uploaded contact lists.
        </p>

        <h3 className="font-semibold mt-4">What Information We Collect</h3>
        <ul className="list-disc ml-6 mb-4">
          <li><strong>User Email:</strong> Collected at registration or login to authenticate and manage your account.</li>
          <li><strong>Uploaded Contact List:</strong> CSV files you upload containing sender/receiver information to generate personalized emails.</li>
          <li><strong>Technical Data:</strong> Your IP address, browser type, and device info may be logged automatically for performance monitoring and debugging.</li>
        </ul>

        <h3 className="font-semibold mt-4">How We Use Your Information</h3>
        <ul className="list-disc ml-6 mb-4">
          <li>Generate personalized cold emails from uploaded contact data.</li>
          <li>Allow you to export email results and track your usage.</li>
          <li>Provide customer support and respond to requests.</li>
          <li>Improve and secure the platform’s performance.</li>
        </ul>

        <h3 className="font-semibold mt-4">Data Security & Retention</h3>
        <p className="mb-4">
          Uploaded files are stored <strong>temporarily</strong> and processed only for generating content. Files and processed data are <strong>not retained</strong> beyond session requirements unless requested. We use encryption, access controls, and other best practices to protect your data.
        </p>

        <h3 className="font-semibold mt-4">LLM Data Handling</h3>
        <p className="mb-4">
          Your uploaded contact data is passed through a secure Large Language Model (LLM) strictly for generating email content. The data is <strong>not used to train</strong> the model, stored, or reused. All processing is transient and bound to your session.
        </p>

        <h3 className="font-semibold mt-4">Cookies and Analytics</h3>
        <p className="mb-4">
          We may use cookies and analytics to improve your experience and monitor platform usage. Cookies help remember settings and sessions but can be disabled in your browser if preferred.
        </p>

        <h3 className="font-semibold mt-4">Your Rights</h3>
        <ul className="list-disc ml-6 mb-4">
          <li>Request to view, update, or delete your personal data.</li>
          <li>Delete your account and any associated data.</li>
        </ul>
        <p className="mb-4">To request any of the above, email us at <strong>alessiogiovannini@finbotix.de</strong>.</p>

        <h3 className="font-semibold mt-4">Third-Party Services</h3>
        <p className="mb-4">
          We may use third-party tools (e.g., analytics or file processing) to help improve Emailifit. These services act on our behalf and follow strict security guidelines. We do not share or sell your information to advertisers.
        </p>

        <h3 className="font-semibold mt-4">Policy Updates</h3>
        <p className="mb-4">
          This privacy policy may be updated from time to time. Changes will be posted here with a new "Effective Date." Please check back periodically to stay informed.
        </p>

        <h3 className="font-semibold mt-4">Contact</h3>
        <p className="mb-2">If you have any questions or concerns:</p>
        <p><strong>Email:</strong> alessiogiovannini@finbotix.de</p>
      </div>
    </div>
  );
};

export default PrivacyStatement;
