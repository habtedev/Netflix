import React, { useState, useEffect } from 'react';
import './SignIn.scss';
import { useNavigate } from 'react-router-dom';
import Loader from '../../../components/Loader/Loader';


const SignIn = ({ onSuccess }) => {
  const [step, setStep] = useState(1);
  // Always start at step 1 when mounted
  useEffect(() => {
    setStep(1);
    setEmail('');
    setPassword('');
    setError('');
    setForgotSent(false);
  }, []);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);
  const navigate = useNavigate();

  const handleNext = (e) => {
    e.preventDefault();
    setError('');
    if (!email) {
      setError('Please enter your Gmail address');
      return;
    }
    setStep(2);
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('http://localhost:8500/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');
      localStorage.setItem('accessToken', data.accessToken);
      if (data.user && data.user._id) {
        localStorage.setItem('userId', data.user._id);
      }
      setEmail('');
      setPassword('');
      if (onSuccess) onSuccess();
      navigate('/home');
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  // Instead of inline forgot logic, navigate to the forget password page
  const handleForgot = (e) => {
    e.preventDefault();
    navigate('/authflow/forget');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: `linear-gradient(to top, rgba(0,0,0,0.85) 10%, rgba(0,0,0,0.2) 70%, rgba(0,0,0,0.7) 100%), url('/baground_banner.png')`,
      backgroundSize: 'cover',
      width: '100vw',
      height: '100vh',
      backgroundPosition: 'center',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      {loading && <Loader message="Signing in..." />}
      <form className="signin-form" onSubmit={step === 1 ? handleNext : handleSignIn}>
        <h2>Sign In</h2>
        {error && <p className="error">{error}</p>}
        {step === 1 && (
          <>
            <input
              type="email"
              placeholder="Gmail address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="sign-in-btn">Next &rarr;</button>
          </>
        )}
        {step === 2 && (
          <>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="sign-in-btn" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
            <div style={{ marginTop: '0.5rem', textAlign: 'right' }}>
              <button
                type="button"
                className="sign-in-btn"
                style={{ background: 'transparent', color: '#e50914', boxShadow: 'none', padding: 0, fontWeight: 500, fontSize: '1em' }}
                onClick={handleForgot}
              >
                Forgot password?
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
};

export default SignIn;
