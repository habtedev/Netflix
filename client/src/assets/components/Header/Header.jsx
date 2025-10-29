import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Header.scss";
import Netflix from "../../images/Netflix.png";
import SearchResults from './SearchResults';
import SearchIcon from "@mui/icons-material/Search";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useTranslation } from 'react-i18next';

// Mock user (replace with real auth)
const mockUser = {
  name: "Habtamu",
  email: "habtamu@example.com",
  photoURL: "https://i.pravatar.cc/100?img=12",
};

const Header = () => {
  const [searchTerm, setSearchTerm] = useState("");
  // Mock movie data for search (with category)
  const mockMovies = [
    { title: 'Love Actually', category: 'Romance' },
    { title: 'La La Land', category: 'Romance' },
    { title: 'Joker', category: 'Crime' },
    { title: 'Soul', category: 'Animation' },
    { title: 'Roma', category: 'Drama' },
    { title: 'Parasite', category: 'Thriller' },
    { title: 'Coco', category: 'Family' },
    { title: 'Avengers', category: 'Adventure' },
    { title: 'Interstellar', category: 'Science Fiction' },
    { title: 'The Conjuring', category: 'Horror' },
    { title: 'True Grit', category: 'Western' },
  ];

  // Filter movies by search term
  const searchResults = searchTerm
    ? mockMovies.filter(m => m.title.toLowerCase().includes(searchTerm.toLowerCase()))
    : [];
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(mockUser);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [unseenCount, setUnseenCount] = useState(0);
  const { i18n, t } = useTranslation();
  const language = i18n.language;

  // Language selector options
  // Simulate sign-in/register notification (replace with real auth events)
  useEffect(() => {
    // Example: show notification when user signs in
    if (user) {
      setNotifications(prev => [
        ...prev,
        { id: Date.now(), message: `${user.name} signed in`, type: 'signin', seen: false }
      ]);
      setUnseenCount(prev => prev + 1);
    }
    // Example: show notification when user registers (simulate)
    // setNotifications(prev => [...prev, { id: Date.now(), message: `${user.name} registered`, type: 'register' }]);
  }, [user]);
  const languageOptions = [
    { code: "en", name: "English" },
    { code: "fr", name: "Français" },
    { code: "am", name: "አማርኛ (Amharic)" },
    { code: "ar", name: "العربية (Arabic)" },
    { code: "de", name: "Deutsch (German)" },
    { code: "es", name: "Español (Spanish)" },
    { code: "gez", name: "ግዕዝ (Ge'ez)" },
    { code: "ti", name: "ትግርኛ (Tigrigna)" },
    { code: "om", name: "Afaan Oromoo" },
    // Indian languages
    { code: "hi", name: "हिन्दी (Hindi)" },
    { code: "bn", name: "বাংলা (Bengali)" },
    { code: "ta", name: "தமிழ் (Tamil)" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t('home'), path: "/home" },
    { name: t('tv_shows'), path: "/tv-shows" },
    { name: t('movies'), path: "/movies" },
    { name: t('latest'), path: "/latest" },
    { name: t('my_list'), path: "/my-list" },
    // Upgrade now goes directly to the PayPal checkout page
    { name: t('upgrade'), path: "/billing/paypal" },
  ];

  return (
    <header className={`header_outer_container ${scrolled ? "scrolled" : ""}`}>
      <div className="header_container">
        {/* LEFT */}
        <div className="header_left">
          <img
            src={Netflix}
            alt="Netflix Logo"
            className="netflix_logo"
            onClick={() => navigate("/")}
          />

          {/* Mobile overlay for menu */}
          <div className={`mobile_menu_overlay${menuOpen ? " open" : ""}`}></div>

          <ul className={`nav_links${menuOpen ? " open" : ""}`}>
            <li className="close_btn" onClick={() => setMenuOpen(false)}>
              <CloseIcon />
            </li>
            {navLinks.map((link) => (
              <li
                key={link.name}
                className={`${location.pathname === link.path ? "active" : ""} ${
                  link.path === "/billing/paypal" ? "Upgrade" : ""
                }`}
                onClick={() => {
                  navigate(link.path);
                  setMenuOpen(false);
                }}
              >
                {link.name}
              </li>
            ))}
            {/* Language selector dropdown in header */}
            <li style={{ marginLeft: "1rem" }}>
              <select
                value={language}
                onChange={e => i18n.changeLanguage(e.target.value)}
                style={{
                  fontSize: "1rem",
                  padding: "0.3rem 0.7rem",
                  borderRadius: "6px",
                  cursor: "pointer"
                }}
              >
                {languageOptions.map(lang => (
                  <option key={lang.code} value={lang.code}>{lang.name}</option>
                ))}
              </select>
            </li>
          </ul>

          <button
            className="menu_toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Open menu"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* RIGHT */}
        <div className="header_right">
          {/* Search */}
          <div className={`search_container ${searchOpen ? "active" : ""}`}>
            <form style={{ display: 'flex', alignItems: 'center' }} onSubmit={e => e.preventDefault()}>
              <div style={{ position: 'relative', width: '180px', marginRight: '8px' }}>
                <input
                  type="text"
                  className="searchbar-input"
                  placeholder="Search movies, shows..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  style={{ paddingRight: '8px', width: '100%' }}
                />
                <SearchIcon
                  className="icon"
                  style={{ position: 'absolute', right: '-8px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#fff' }}
                />
                <SearchResults results={searchResults} />
              </div>
            </form>
          </div>

          <div style={{ position: 'relative' }}>
            <NotificationsNoneIcon
              className="icon"
              onClick={() => {
                setShowNotifications(!showNotifications);
                // Mark all as seen when opening dropdown
                if (!showNotifications) {
                  setNotifications(prev => prev.map(n => ({ ...n, seen: true })));
                  setUnseenCount(0);
                }
              }}
              style={{ cursor: 'pointer' }}
            />
            {unseenCount > 0 && (
              <span className="notification-badge" style={{
                position: 'absolute',
                top: '-6px',
                right: '-6px',
                background: 'red',
                color: 'white',
                borderRadius: '50%',
                padding: '2px 6px',
                fontSize: '0.8rem',
                fontWeight: 'bold'
              }}>{unseenCount}</span>
            )}
            {showNotifications && (
              <div className="notification-dropdown" style={{
                position: 'absolute',
                top: '32px',
                right: '0',
                background: '#222',
                color: '#fff',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                minWidth: '220px',
                zIndex: 1000,
                padding: '10px'
              }}>
                <h4 style={{ margin: '0 0 8px 0', fontSize: '1rem' }}>Notifications</h4>
                {notifications.length === 0 ? (
                  <p style={{ margin: 0 }}>No notifications</p>
                ) : (
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {notifications.map(n => (
                      <li key={n.id} style={{ padding: '6px 0', borderBottom: '1px solid #333', color: n.seen ? '#aaa' : '#fff' }}>
                        {n.message}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="profile_dropdown">
            {user?.photoURL ? (
              <img src={user.photoURL} alt="User Avatar" className="avatar" />
            ) : (
              <div className="avatar_fallback">{user?.name[0]}</div>
            )}

            <div className="dropdown_menu">
              <div className="user_info">
                <img src={user.photoURL} alt="User Avatar" />
                <div>
                  <p className="name">{user.name}</p>
                  <p className="email">{user.email}</p>
                </div>
              </div>
              <hr />
                <p onClick={() => navigate("/setting")}>Settings</p>
              <p className="logout" onClick={() => logout()}>
                {t('sign_out')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;    