import { useState } from "react";
import "./header.css";
import leadcrm_logo from "../Assets/images/Leadcrm-Logo.png";
import { CiLogin } from "react-icons/ci";
import { FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* DESKTOP HEADER */}
      <div className="header desktop-header">
        <img className="logo-crm" src={leadcrm_logo} alt="logo" />

        <ul className="nav-list">
          <li>
            Product <span className="chevron"></span>
          </li>
          <li>
            Pricing <span className="chevron"></span>
          </li>
          <li>
            Resources <span className="chevron"></span>
          </li>
          <li>
            Company <span className="chevron"></span>
          </li>
        </ul>

        <div className="btn-section">
          <button className="header-btn">Get Your Free Account</button>
          <button className="login-btn">
            <CiLogin /> LogIn
          </button>
        </div>
      </div>

      {/* MOBILE HEADER */}
      <div className="mobile-header">
        <img className="logo-crm" src={leadcrm_logo} alt="logo" />

        <button
          className="menu-toggle-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <FaTimes size={26} color="#000" />
          ) : (
            <FaBars size={26} color="#000" />
          )}
        </button>
      </div>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <ul>
          <li onClick={() => setMenuOpen(false)}>Product</li>
          <li onClick={() => setMenuOpen(false)}>Pricing</li>
          <li onClick={() => setMenuOpen(false)}>Resources</li>
          <li onClick={() => setMenuOpen(false)}>Company</li>

          <li>
            <button className="header-btn">Get Your Free Account</button>
          </li>
          <li>
            <button className="login-btn">
              <CiLogin /> LogIn
            </button>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Header;
