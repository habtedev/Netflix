import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import Banner from '../../components/Banner/banner';
import RowList from '../../components/Rows/RowList/RowList';
import Loader from '../../components/Loader/Loader';

import "./Home.scss"; // now SCSS

const Home = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200); // 2.2 seconds
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader message="Loading homepage..." />;

  return (
    <div className="home_container">
      {/* Fixed Header */}
      <Header />

      {/* Hero / Banner Section */}
      <section className="home_banner">
        <Banner />
      </section>

      {/* Main Content */}
      <main className="home_content">
        <RowList />
        <button 
          className="authflow_btn"
          style={{ cursor: 'pointer' }}
          // onClick={() => navigate('/language-broser')}
        >
          {/* Use i18n for button text */}
          {typeof window !== 'undefined' && window.i18next ? window.i18next.t('language_browser') : 'Language Browser'}
        </button>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;
