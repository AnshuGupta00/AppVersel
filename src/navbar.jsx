import './navbar.css';

const Navbar = ({ isDarkMode, toggleDarkMode }) => {
  return (
    <>
      <aside className="app-sidebar">
        <a className="navbar-brand" href="/" aria-label="AppVersal home">
          <img
            className="navbar-logo"
            src="https://appversal.com/images/appversal-logo.webp"
            alt="AppVersal"
          />
        </a>
        <nav className="navbar-links" aria-label="Main navigation">
          <a className="nav-link active" href="#campaign-setup" aria-current="page">
            <span className="nav-icon" aria-hidden="true">▦</span>
            <span>Campaign Setup</span>
          </a>
          <a className="nav-link" href="#templates">
            <span className="nav-icon" aria-hidden="true">▤</span>
            <span>Templates</span>
          </a>
          <a className="nav-link" href="#analytics">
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
            Publish Campaign
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </header>
    </>
  );
};

export default Navbar;