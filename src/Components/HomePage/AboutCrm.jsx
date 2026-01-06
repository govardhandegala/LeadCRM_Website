import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import { useState } from "react";
import playstore from "../../Assets/images/playstore_icon.png";
import { IoStar } from "react-icons/io5";
import profile_one from "../../Assets/images/avatar-one.png";
import profile_two from "../../Assets/images/avatar-two.png";
import profile_three from "../../Assets/images/avatar-three.png";

const AboutCrm = () => {
  const [startIndex, setStartIndex] = useState(0);

  const isMobile = window.innerWidth < 992;
  const cardsToShow = isMobile ? 1 : 3;
  const totalCards = 4;

  const handleNext = () => {
    if (startIndex < totalCards - cardsToShow) {
      setStartIndex(startIndex + 1);
    }
  };

  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

  return (
    <div className="container">
      <div className="about-crm">
        <div className="heading-container d-flex justify-content-between align-items-center">
          <h1>What people are saying about LeadCRM</h1>

          <div className="about-crm-arrows">
            <IoChevronBack
              className="arrow-icon"
              onClick={() => handlePrev()}
            />
            <IoChevronForward
              className="arrow-icon"
              onClick={() => handleNext()}
            />
          </div>
        </div>

        <div className="about-crm-slider-wrapper">
          <div
            className="row mt-5 about-crm-section"
            style={{
              transform: `translateX(-${startIndex * (100 / cardsToShow)}%)`,
              transition: "transform 0.4s ease",
              flexWrap: "nowrap",
            }}
          >
            <div className="col-lg-4">
              <div className="about-crm-card">
                <h6>
                  “Reliable Data Sync I’ve only had to refresh the extension a
                  couple of times. The multi-contact enrichment is still a huge
                  plus, and support is very responsive.“
                </h6>

                <div className="rating-section">
                  <img className="play_store_icon" src={playstore} alt="" />
                  <div>
                    <IoStar className="star-icon" />
                    <IoStar className="star-icon" />
                    <IoStar className="star-icon" />
                    <IoStar className="star-icon" />
                    <IoStar className="star-icon" />
                  </div>
                </div>

                <div className="about-crm-divider"></div>

                <div className="profile-container">
                  <img className="avatar-img" src={profile_one} alt="" />
                  <div>
                    <h3>David Fincher</h3>
                    <h6>On Capterra</h6>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="about-crm-card">
                <h6>
                  My experience with LeadCRM has been excellent. It has
                  streamlined my workflow, improved lead tracking, and made
                  follow-ups more efficient. The responsive customer support is
                  a big plus. Highly recommend it for reliable lead management!”
                </h6>

                <div className="rating-section">
                  <img className="play_store_icon" src={playstore} alt="" />
                  <div>
                    <IoStar className="star-icon" />
                    <IoStar className="star-icon" />
                    <IoStar className="star-icon" />
                    <IoStar className="star-icon" />
                    <IoStar className="star-icon" />
                  </div>
                </div>

                <div className="about-crm-divider"></div>

                <div className="profile-container">
                  <img className="avatar-img" src={profile_two} alt="" />
                  <div>
                    <h3>Lillian Williams</h3>
                    <h6>On Capterra</h6>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="about-crm-card">
                <h6>
                  “Reliable Data Sync I’ve only had to refresh the extension a
                  couple of times. The multi-contact enrichment is still a huge
                  plus, and support is very responsive.“
                </h6>

                <div className="rating-section">
                  <img className="play_store_icon" src={playstore} alt="" />
                  <div>
                    <IoStar className="star-icon" />
                    <IoStar className="star-icon" />
                    <IoStar className="star-icon" />
                    <IoStar className="star-icon" />
                    <IoStar className="star-icon" />
                  </div>
                </div>

                <div className="about-crm-divider"></div>

                <div className="profile-container">
                  <img className="avatar-img" src={profile_three} alt="" />
                  <div>
                    <h3>Michael</h3>
                    <h6>On Capterra</h6>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="about-crm-card">
                <h6>
                  “LeadCRM has saved our sales team hours every week. The data
                  accuracy and CRM sync are top-notch. A must-have tool for
                  LinkedIn prospecting.”
                </h6>

                <div className="rating-section">
                  <img className="play_store_icon" src={playstore} alt="" />
                  <div>
                    <IoStar className="star-icon" />
                    <IoStar className="star-icon" />
                    <IoStar className="star-icon" />
                    <IoStar className="star-icon" />
                    <IoStar className="star-icon" />
                  </div>
                </div>

                <div className="about-crm-divider"></div>

                <div className="profile-container">
                  <img className="avatar-img" src={profile_one} alt="" />
                  <div>
                    <h3>Sarah Johnson</h3>
                    <h6>On Capterra</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutCrm;
