import React from "react";
import "./homepage.css";
import workwith_logos from "../../Assets/images/workswith_imglogo.png";
import rating_icons from "../../Assets/images/Rating_icons.png";
import download_source from "../../Assets/images/downloadingSource.png";
import contact_img from "../../Assets/images/contact_img.png";
import cursor_img from "../../Assets/images/cursor_img.png";
import custom_mapping_img from "../../Assets/images/custom_mapping_img.png";
import waterfall_img from "../../Assets/images/waterfall_img.png";
import boost_img from "../../Assets/images/Boot_icon.png";
import banner_icon_one from "../../Assets/images/banner_iconOne.png";
import banner_icon_two from "../../Assets/images/banner_icontwo.png";
import banner_icon_three from "../../Assets/images/banner_iconthree.png";
import chrome_img from "../../Assets/images/chrome_img.png";
const Banner = () => {
  return (
    <div className="container-fluid">
      <div className="banner-content">
        <button className="banner-tag">
          <img className="boost_img" src={boost_img} alt="" /> Thousands of
          Professional using LeadCRM
        </button>
        <h1>
          LinkedIn CRM Integration <br />
          Capture, Sync and Enrich in Both Ways
        </h1>
        <p>
          Automatically sync LinkedIn prospects to your CRM and overlay existing
          CRM contacts on <br /> LinkedIn profiles. Complete bi-directional
          integration with HubSpot, Salesforce, and Pipedrive.
        </p>

        <div className="works_with_section">
          <div>
            <h6>Works With</h6>
          </div>
          <div className="d-flex gap-3">
            <img className="banner_icon" src={banner_icon_one} alt="" />
            <img className="banner_icon" src={banner_icon_two} alt="" />
            <img className="banner_icon" src={banner_icon_three} alt="" />
          </div>
        </div>
        {/* <img className="rating_icons" src={rating_icons} alt="" /> <br /> */}
        <div className="download_section">
          <div className="palystore_section">
            <div>
              <p>Available in <br /> <h6>Chrome Web Store</h6></p>
               
            </div>
            <div>
              <img className="chrome_img" src={chrome_img} alt="" />
            </div>
          </div>
          <div>
            <button className="free_trail_btn">Get a Free Trial Now!</button>
          </div>
        </div>
      </div>

      <div className="topic-section container">
        <div className="d-flex align-items-center">
          <img className="topic_section_icon" src={contact_img} alt="" />
          <h6>
            Access to <span>700M+ Contacts</span>
          </h6>
        </div>

        <div className="d-flex align-items-center">
          <img className="topic_section_icon" src={cursor_img} alt="" />
          <h6>
            One click push <span>to CRM</span>
          </h6>
        </div>

        <div className="d-flex align-items-center">
          <img className="topic_section_icon" src={custom_mapping_img} alt="" />
          <h6>
            Custom Field <span>Mapping</span>
          </h6>
        </div>

        <div className="d-flex align-items-center">
          <img className="topic_section_icon" src={waterfall_img} alt="" />
          <h6>
            Advanced <span>Waterfall Enrichment</span>
          </h6>
        </div>
      </div>
    </div>
  );
};

export default Banner;
