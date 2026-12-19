import './navbar.css';
import { useEffect, useState } from 'react';

const Navbar = ({ isDarkMode, toggleDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };

    document.addEventListener('keydown', closeOnEscape);
    document.body.classList.add('nav-menu-open');

    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.classList.remove('nav-menu-open');
    };
  }, [isMenuOpen]);

  return (
    <>
      <button
        type="button"
        className={`nav-overlay ${isMenuOpen ? 'open' : ''}`}
        aria-label="Close navigation"
        aria-hidden={!isMenuOpen}
        tabIndex={isMenuOpen ? 0 : -1}
        onClick={() => setIsMenuOpen(false)}
      />

      <aside className={`app-sidebar ${isMenuOpen ? 'open' : ''}`}>
        <a className="navbar-brand" href="/" aria-label="AppVersal home">
          <img
            className="navbar-logo"
            src="https://appversal.com/images/appversal-logo.webp"
            alt="AppVersal"
          />
          <button
            type="button"
            className="nav-close"
            aria-label="Close navigation"
            onClick={() => setIsMenuOpen(false)}
          >
            ×
          </button>
        </a>
        <nav className="navbar-links" aria-label="Main navigation">
          <a className="nav-link active" href="#campaign-setup" aria-current="page" onClick={() => setIsMenuOpen(false)}>
            <span className="nav-icon" aria-hidden="true">▦</span>
            <span>Campaign Setup</span>
          </a>
          <a className="nav-link" href="#templates" onClick={() => setIsMenuOpen(false)}>
            <span className="nav-icon" aria-hidden="true">▤</span>
            <span>Templates</span>
          </a>
          <a className="nav-link" href="#analytics" onClick={() => setIsMenuOpen(false)}>
            <span className="nav-icon" aria-hidden="true">⌁</span>
            <span>Analytics</span>
          </a>
          {/*<a className="nav-link" href="#settings">
            <span className="nav-icon" aria-hidden="true">⚙</span>
            <span>Settings</span>
          </a> */}
        </nav>
        <section className="sidebar-promo" aria-label="Build better surveys">
          <span className="promo-rocket" aria-hidden="true"></span>
          <h2>Veni vidi vici</h2>
          <p>Engage. Collect. Grow.</p>
        </section>
      </aside>

      <header className="top-navbar">
        <div className="builder-heading">
          <button
            type="button"
            className="nav-menu-button"
            aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
          <span className="builder-mark" aria-hidden="true">▱</span>
          <div>
            <h1>Simplified Survey Campaign Builder</h1>
            <p>Create stunning surveys with live preview</p>
          </div>
        </div>
        <div className="header-actions">
          <div className="campaign-status">
            <span>Customer Feedback Survey</span>
          </div>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleDarkMode}
            aria-pressed={isDarkMode}
            aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
          >
            <span aria-hidden="true">{isDarkMode ? "☀" : "☾"}</span>
            {isDarkMode ? "Light mode" : "Dark mode"}
          </button>

          <button className="publish-button" type="button">
            <span aria-hidden="true">➤</span>
            <span className="publish-label">Publish Campaign</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </header>
    </>
  );
};

export default Navbar;