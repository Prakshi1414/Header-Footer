import "../style.css"; // CSS file
import { useState } from "react";
import { X } from "lucide-react";
import { MdArrowDropDown } from "react-icons/md";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  return (
    <header id="masthead" className="site-header sticky">
      <div id="header-top-section" className="header-top">
        <div className="container">
          {/* Logo Section */}
          <div className="header-logo">
            <aside className="widget logo widget_media_image">
              <img
                src="https://www.sintoro.com.au/wp-content/uploads/sintoro-logo-1.png"
                alt="Logo"
                className="logo-img"
              />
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
                    <i className="fa fa-bars" aria-hidden="true"></i>
                  </button>
                )}

                {/* Menu Items */}
                <ul className={`mega-menu ${menuOpen ? "mobile-active" : ""}`}>
                  <div
                    className="menu-close"
                    onClick={() => setMenuOpen(false)}
                  >
                    <X size={24} className="close-icon" />
                  </div>
                  {/* Outsourced Marketing */}
                  <li
                    className={`mega-menu-item has-children ${activeMenu === "outsourced" ? "active" : ""}`}
                  >
                    <a
                      onClick={() =>
                        setActiveMenu(
                          activeMenu === "outsourced" ? null : "outsourced",
                        )
                      }
                    >
                      Outsourced Marketing
                      <MdArrowDropDown size={14} className="mega-indicator" />
                    </a>
                    <ul className="mega-sub-menu">
                      <div className="sub-text-area">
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
                      </div>
                    </ul>
                  </li>

                  <li className="mega-menu-item">
                    <a>Fractional CMO</a>
                  </li>
                  <li className="mega-menu-item">
                    <a>Go to Market</a>
                  </li>

                  {/* About Us */}
                  <li
                    className={`mega-menu-item has-children ${activeMenu === "about" ? "active" : ""}`}
                  >
                    <a
                      onClick={() =>
                        setActiveMenu(activeMenu === "about" ? null : "about")
                      }
                    >
                      About Us
                      <MdArrowDropDown size={14} className="mega-indicator" />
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
                  <li
                    className={`mega-menu-item has-children ${activeMenu === "news" ? "active" : ""}`}
                  >
                    <a
                      onClick={() =>
                        setActiveMenu(activeMenu === "news" ? null : "news")
                      }
                    >
                      News & Resources
                      <MdArrowDropDown size={14} className="mega-indicator" />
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
                  <li className="mega-menu-item menu-bttn">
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
