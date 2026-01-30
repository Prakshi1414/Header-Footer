import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left Section */}
        <div className="footer-left">
          <img
            src="https://www.sintoro.com.au/wp-content/uploads/footer-logo-1.png"
            alt="Sintoro Logo"
            className="footer-logo"
          />

          <p className="footer-text">
            We’ll help you build an approach that hits your goals, generating
            more leads and new clients.
          </p>

          <div className="social-icons">
            <span>
              <FaFacebookF />
            </span>
            <span>
              <FaLinkedinIn />
            </span>
            <span>
              <FaInstagram />
            </span>
          </div>
        </div>

        {/* Right Section */}
        <div className="footer-right">
          <ul className="footer-menu">
            {[
              "Outsourced Marketing Team",
              "Fractional CMO",
              "Go to Market",
              "Who we are",
              "Careers",
              "The Results",
              "News & Resources",
            ].map((item, index) => (
              <li key={index}>
                <IoIosArrowForward /> {item}
              </li>
            ))}
          </ul>

          <p className="copyright">Copyright © 2025 Sintoro.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
