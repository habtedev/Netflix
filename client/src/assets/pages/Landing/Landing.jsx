
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import backgroundImg from '../../../images/netflixSpinner.webp';

const Landing = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleStart = (e) => {
    e.preventDefault();
    if (email) {
      navigate('/signup', { state: { email } });
    }
  };

  return (
    <div className="landing" style={{
      backgroundImage: `url(${backgroundImg})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      filter: 'blur(0px)'
    }}>
      <div className="landing_overlay">
        <div className="landing_content">
          <h1>Unlimited movies, TV shows, and more</h1>
          <h2>Ready to watch? Enter your email to create or restart your membership.</h2>
          <form onSubmit={handleStart} className="landing_form">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="landing_start_btn">Start</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Landing;
