import React from "react";
import "../style.css"; // CSS file
import { useState } from "react";
import { X, Menu } from "lucide-react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header id="masthead" className="site-header sticky">
      <div id="header-top-section" className="header-top">
        <div className="container">
          {/* Logo Section */}
          <div className="header-logo">
            <aside className="widget logo widget_media_image">
              <a href="https://www.sintoro.com.au/">
                <img
                  src="https://www.sintoro.com.au/wp-content/uploads/sintoro-logo-1.png"
                  alt="Logo"
                  className="logo-img"
                />
              </a>
            </aside>
          </div>

          {/* Navigation Menu Section */}
          <div className="header-nav-menu">
            <nav id="site-navigation" className="main-navigation">
              <div className="mega-menu-wrap">
                {/* Toggle Button for Mobile */}
                {!menuOpen && (
                  <button
                    className="mega-menu-toggle"
                    onClick={() => setMenuOpen(true)}
                  >
                    <Menu size={55} />
                  </button>
                )}

                {/* Menu Items */}
                <ul className={`mega-menu ${menuOpen ? "mobile-active" : ""}`}>
                  <div
                    className="menu-close"
                    onClick={() => setMenuOpen(false)}
                  >
                    <X />
                  </div>
                  {/* Outsourced Marketing */}
                  <li className="mega-menu-item has-children">
                    <a>
                      Outsourced Marketing
                      <span className="mega-indicator"></span>
                    </a>
                    <ul className="mega-sub-menu">
                      <li>
                        <a id="subtext">Outsourced Marketing</a>
                      </li>
                      <li>
                        <a id="subtext">Strategy</a>
                      </li>
                      <li>
                        <a id="subtext">Lead Generation</a>
                      </li>
                      <li>
                        <a id="subtext">Content Creation</a>
                      </li>
                      <li>
                        <a id="subtext">Creative Design</a>
                      </li>
                    </ul>
                  </li>

                  <li className="mega-menu-item">
                    <a>Fractional CMO</a>
                  </li>
                  <li className="mega-menu-item">
                    <a>Go to Market</a>
                  </li>

                  {/* About Us */}
                  <li className="mega-menu-item has-children">
                    <a>
                      About Us <span className="mega-indicator"></span>
                    </a>
                    <ul className="mega-sub-menu">
                      <li>
                        <a id="subtext">About Us</a>
                      </li>
                      <li>
                        <a
                          target="_blank"
                          id="subtext"
                          rel="noopener noreferrer"
                        >
                          Careers
                        </a>
                      </li>
                    </ul>
                  </li>

                  <li className="mega-menu-item">
                    <a>The Results</a>
                  </li>

                  {/* News & Resources */}
                  <li className="mega-menu-item has-children">
                    <a>
                      News & Resources <span className="mega-indicator"></span>
                    </a>
                    <ul className="mega-sub-menu">
                      <li>
                        <a id="subtext">News</a>
                      </li>
                      <li>
                        <a id="subtext">Resources</a>
                      </li>
                    </ul>
                  </li>

                  {/* Call to Action */}
                  <li  className="mega-menu-item menu-bttn">
                    <a id="btnstyle">Let's Talk</a>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </div>
      </div>
      {menuOpen && (
        <div className="menu-overlay" onClick={() => setMenuOpen(false)}></div>
      )}
    </header>
  );
};

export default Header;
