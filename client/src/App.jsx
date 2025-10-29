import React, { useEffect, useRef, useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import Home from './assets/pages/Home/Home';
import AuthFlow from './assets/pages/AuthFlow/register/AuthFlow';
import SignIn from './assets/pages/AuthFlow/signin/SignIn';
import ForgetPassword from './assets/pages/AuthFlow/forget/ForgetPassword';
import ResetPassword from './assets/pages/AuthFlow/forget/ResetPassword';
import { Toaster } from 'react-hot-toast';
import TVShows from './assets/pages/TVShows/TVShows';
import Movies from './assets/pages/Movies/Movies';
import Latest from './assets/pages/Latest/Latest';
import MyList from './assets/pages/MyList/MyList';
// import Billing from './assets/pages/billlingPlane/Billing';
// import PaymentMethod from './assets/pages/paymentMethod/PaymentMethod';
// import StripePayment from './assets/pages/billing/stripe/StripePayment';
import PayPalCheckout from './assets/components/PayPalCheckout/PayPalCheckout';
// import LanguagB from './assets/pages/language broser/LanguagB';
import { LanguageProvider } from './LanguageContext';
import Setting from './assets/pages/Setting/Setting';

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showLogoGlobal, setShowLogoGlobal] = useState(false);
  const logoTimeoutRef = useRef(null);

  // Only protect /home route using backend JWT
  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (location.pathname === '/home' && !token) {
      navigate('/');
    }
  }, [location.pathname, navigate]);

  return (
    <LanguageProvider>
      <Toaster position="top-left" toastOptions={{ duration: 3500, style: { background: '#222', color: '#fff' } }} />
      {/* <ToastContainer theme='dark' /> */}
      <Routes>
        <Route path="/" element={<AuthFlow />} />
        <Route path="/home" element={<Home />} />
        <Route path="/tv-shows" element={<TVShows />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/latest" element={<Latest />} />
        <Route path="/my-list" element={<MyList />} />
        {/* Redirect /billing to the PayPal checkout page (Billing component not present) */}
        <Route path="/billing" element={<Navigate to="/billing/paypal" replace />} />
        <Route path="/billing/paypal" element={<PayPalCheckout />} />
        {/* Payment method page placeholder (PaymentMethod component import is commented out) */}
        <Route
          path="/billing/payment"
          element={
            <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
              <div>
                <h2>Payment methods</h2>
                <p>Payment method UI is not currently available. Go to <a href="/billing/paypal">PayPal checkout</a> to proceed.</p>
              </div>
            </div>
          }
        />
        {/* <Route path="/billing/stripe" element={<StripePayment />} /> */}
        {/* <Route path="/language-broser" element={<LanguagB />} /> */}
        <Route path="/authflow/signin" element={
          <div style={{ minHeight: '100vh', background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <SignIn />
          </div>
        } />
        <Route path="/authflow/forget" element={
          <div style={{ minHeight: '100vh', background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ForgetPassword />
          </div>
        } />
        <Route path="/reset-password/:token" element={
          <div style={{ minHeight: '100vh', background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ResetPassword />
          </div>
        } />
        <Route path="/setting" element={<Setting />} />
      </Routes>
    </LanguageProvider>
  );
}

export default App;
