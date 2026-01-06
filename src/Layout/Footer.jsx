import './header.css'
import { FaCircleQuestion } from "react-icons/fa6";
import { FiPhoneCall } from "react-icons/fi";
import { IoMailOpenOutline } from "react-icons/io5";
import logoIcon from "../Assets/images/Leadcrm-Logo.png";

const Footer = () => {
  return (
     <div className="footer-bg-section">
      <footer className="footer mt-4">
        <div className="container">
          <div className="row mb-4">
            <div className="col-md-3 mb-4 mb-md-0">
              <img src={logoIcon} alt="Icon" className="footer-icon" />
              <div className="socials-margin">
                <div className="newsletter">
                  <p className="newsletter-subheading">
                    LeadCRM is LinkedIn integration
tool for your CRM.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-2 mb-4 mb-md-0">
              <h3 className="mb-3 footer-links-name">Integrations</h3>
              <ul>
                <li className="mb-2">
                  <a href="#">HubSpot</a>
                </li>
                <li className="mb-2">
                  <a href="#">Salesforce</a>
                </li>
                <li className="mb-2">
                  <a href="#">Pipedrive</a>
                </li>
                <li className="mb-2">
                  <a href="#">Close.io</a>
                </li>
                <li className="mb-2">
                  <a href="#">Insightly</a>
                </li>
              </ul>
            </div>

            <div className="col-md-2 mb-4 mb-md-0">
              <h3 className="mb-3 footer-links-name">Alternative</h3>
              <ul>
                <li className="mb-2">
                   <a href="#">Surfe VS LeadCRM</a>
                </li>
                <li className="mb-2">
                   <a href="#">Linkmatch Alternative</a>
                </li>
              </ul>
            </div>

            <div className="col-md-2 mb-4 mb-md-0">
              <h3 className="mb-3 footer-links-name">Legal</h3>
              <ul>
                <li className="mb-2">
                  <a href="#">Privacy Policy</a>
                </li>
                <li className="mb-2">
                   <a href="#">Terms of Use</a>
                </li>
              </ul>
            </div>

            <div className="col-md-3 mb-4 mb-md-0">
              <h3 className="mb-3 footer-links-name">Contact Us</h3>
              <ul>
                <li><IoMailOpenOutline className='contact-us-icons'/> support@leadcrm.io</li>
                <li><FiPhoneCall className='contact-us-icons'/> +1 231-538-7466</li>
                <li><FaCircleQuestion className='contact-us-icons'/> Help Center</li>
              </ul>
            </div>
            
          </div>
          <div class="footer-bottom">
            <div class="footer-left">
              Copyright © 2025 LeadCRM. All Rights Reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer
