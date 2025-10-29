import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import './AuthFlow.scss';
import { checkEmailExists } from '../../../components/utils/checkEmailExists';

import { useNavigate } from 'react-router-dom';

const AuthFlow = ({ showLogoOverride = false }) => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [emailChecked, setEmailChecked] = useState(false);
  const [isNewUser, setIsNewUser] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [showLogo, setShowLogo] = useState(false);

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const exists = await checkEmailExists(email);
    if (exists) {
      toast.error('Email already exists. Please sign in.');
      setIsNewUser(false);
      setEmailChecked(false);
      setLoading(false);
      return;
    }
    setIsNewUser(true);
    setEmailChecked(true);
    setStep(3);
    setLoading(false);
  };


  const handleLogin = async (e) => {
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
      setShowLogo(true);
      // Optionally: save token to localStorage or context
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };


  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    if (step === 3 && !username) {
      setError('Username is required');
      return;
    }
    if (step === 4 && !password) {
      setError('Password is required');
      return;
    }
    if (step === 5 && password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (step < 5) {
      setStep(step + 1);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('http://localhost:8500/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: username, email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Signup failed');
      setShowLogo(true);
      navigate('/home');
      // Optionally: save token to localStorage or context
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  const handleBack = () => {
    setError('');
    if (step === 3) {
      setStep(1);
      setEmailChecked(false);
      setIsNewUser(false);
      setUsername('');
      setPassword('');
      setConfirmPassword('');
    } else {
      setStep(step - 1);
    }
  };

  // if (showLogo || showLogoOverride) {
  //   return <NetflixLogoAnimation onComplete={() => navigate('/home')} />;
  // }
  return (
    <div className="authflow-container">
      <div className="authflow-header-right-corner">
        <button
          className="sign-in-btn authflow-signin-corner"
          onClick={() => navigate('/authflow/signin')}
        >
          Sign In
        </button>
      </div>
      <img src="/baground_banner.png" alt="Netflix Background" className="authflow-bg" />
      <div className="authflow-blur" />
      <form className="authflow-form" onSubmit={
        !emailChecked ? handleEmailSubmit :
        isNewUser ? handleSignup : handleLogin
      }>
        <div className="landing_content">
          <h1><strong>Unlimited movies, TV shows, and more</strong></h1>
        </div>
        <h5>Ready to watch? Enter your email to create or restart your membership.</h5>
        {error && <p className="error">{error}</p>}
        {step === 1 && (
          <div className="authflow-inline">
            <input
              type="email"
              value={email}
              placeholder="Email"
              onChange={e => setEmail(e.target.value)}
              required
            />
            <button type="submit">
              Get Started <span style={{fontWeight: 'bold', fontSize: '1.3em'}}>&rarr;</span>
            </button>
          </div>
        )}
        {isNewUser && step === 3 && (
          <>
            <label>Username</label>
            <div className="authflow-inline">
              <input type="text" value={username} onChange={e => setUsername(e.target.value)} required placeholder="Username" />
              <button type="submit">Next <span style={{fontWeight: 'bold', fontSize: '1.3em'}}>&rarr;</span></button>
            </div>
            <div className="authflow-back-btn-row">
              <button type="button" className="authflow-back-btn" onClick={handleBack}>
                &larr; Back
              </button>
            </div>
          </>
        )}
        {isNewUser && step === 4 && (
          <>
            <label>Password</label>
            <div className="authflow-inline">
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="Password" />
              <button type="submit">Next <span style={{fontWeight: 'bold', fontSize: '1.3em'}}>&rarr;</span></button>
            </div>
            <div className="authflow-back-btn-row">
              <button type="button" className="authflow-back-btn" onClick={handleBack}>
                &larr; Back
              </button>
            </div>
          </>
        )}
        {isNewUser && step === 5 && (
          <>
            <label>Confirm Password</label>
            <div className="authflow-inline">
              <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required placeholder="Confirm Password" />
              <button type="submit" disabled={loading}>
                {loading ? 'Signing up...' : <>Sign Up <span style={{fontWeight: 'bold', fontSize: '1.3em'}}>&rarr;</span></>}
              </button>
            </div>
            <div className="authflow-back-btn-row">
              <button type="button" className="authflow-back-btn" onClick={handleBack}>
                &larr; Back
              </button>
            </div>
          </>
        )}
        {!isNewUser && step === 2 && (
          <>
            <label>Password</label>
            <div className="authflow-inline">
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
              <button type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
            </div>
            <div className="authflow-back-btn-row">
              <button type="button" className="authflow-back-btn" onClick={handleBack}>
                &larr; Back
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
};

export default AuthFlow;
