import React, { useState } from 'react';
import './ForgetPassword.scss';

const ForgetPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const res = await fetch('http://localhost:8500/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to send reset link');
      setSuccess('Password reset link sent! Check your email.');
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <form className="forget-form" onSubmit={handleSubmit}>
      <h2>Forgot Password</h2>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
      <input
        type="email"
        placeholder="Enter your Gmail address"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
      />
      <button type="submit" className="forget-btn" disabled={loading}>
        {loading ? 'Sending...' : 'Send Reset Link'}
      </button>
    </form>
  );
};

export default ForgetPassword;
