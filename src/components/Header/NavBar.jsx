import React, { useState } from 'react';
import './NavBar.css';

const NavBar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [regDropOpen, setRegDropOpen] = useState(false);
  const [adminDropOpen, setAdminDropOpen] = useState(false);

  const registrationOptions = [
    'New Vehicle Registration',
    'Temporary Registration',
    'Trade Certificate',
    'Dealer Certificate',
  ];

  const adminOptions = [
    'RTO Login',
    'District Admin Login',
    'State Admin Login',
  ];

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar__inner">
        {/* Mobile hamburger */}
        <button
          className="navbar__hamburger"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          <span /><span /><span />
        </button>

        <div className={`navbar__links ${mobileOpen ? 'navbar__links--open' : ''}`}>
          <button className="nav-btn">
            Know Your Payment Transaction Status
          </button>

          <button className="nav-btn">
            Verify Receipt
          </button>

          <button className="nav-btn nav-btn--highlight">
            Click here for Feedback/Complaint
          </button>

          {/* Apply For New Registration dropdown */}
          <div className="nav-dropdown">
            <button
              className="nav-btn nav-btn--dropdown"
              onClick={() => setRegDropOpen(!regDropOpen)}
              aria-haspopup="true"
              aria-expanded={regDropOpen}
            >
              Apply For New Registration
              <span className="dropdown-caret">▼</span>
            </button>
            {regDropOpen && (
              <div className="dropdown-menu" role="menu">
                {registrationOptions.map(opt => (
                  <button key={opt} className="dropdown-item" role="menuitem">
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Admin dropdown - right side */}
        <div className="nav-dropdown nav-dropdown--admin">
          <button
            className="nav-btn nav-btn--dropdown nav-btn--admin"
            onClick={() => setAdminDropOpen(!adminDropOpen)}
            aria-haspopup="true"
            aria-expanded={adminDropOpen}
          >
            Administrative Users
            <span className="dropdown-caret">▼</span>
          </button>
          {adminDropOpen && (
            <div className="dropdown-menu dropdown-menu--right" role="menu">
              {adminOptions.map(opt => (
                <button key={opt} className="dropdown-item" role="menuitem">
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
