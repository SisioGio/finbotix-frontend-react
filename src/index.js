import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './utils/AuthContext';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { NotificationProvider } from './components/Notification';

const stripePromise = loadStripe('pk_test_51RI6ryIg3ZMuKFCuqj3tex3tdAsx54Mt67QH9a1pfpnqr3HogTKbpphAtzAJZ8C7seHJZX66VC8arJ8sP58O5qPP00Lr1V7UFU');

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Elements stripe={stripePromise}>
      <BrowserRouter>
      <AuthProvider>
      <NotificationProvider>
      <App />
      </NotificationProvider>
      </AuthProvider>

    </BrowserRouter>
    </Elements>

);
