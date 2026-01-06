import React from 'react';
import img_one from '../../Assets/images/howitworks_img_one.png';
import img_two from '../../Assets/images/howitworks_img_two.png';
import img_three from '../../Assets/images/howitworks_img_three.png';
import img_four from '../../Assets/images/howitworks_img_four.png';

const HowItWorks = () => {
  return (
    <div className="how-it-works py-5">
      <div className="container">
        <h1 className="how-it-works-heading ">How it Works</h1>
        <p className="how-it-works-para mb-5">
          From setup to success in 4 simple steps
        </p>

        <div className="row g-5">
          <div className="col-12 col-lg-3">
            <div className="how-it-works-card h-100">
              <h1>1</h1>
              <h2>Install the Extension</h2>
              <p>Add LeadCRM to Chrome and connect your CRM in 2 minutes—secure and seamless.</p>
              <img className="how_it_works_img img-fluid" src={img_one} alt="Step 1" />
            </div>
          </div>

          <div className="col-12 col-lg-3">
            <div className="how-it-works-card h-100">
              <h1>2</h1>
              <h2>Browse LinkedIn</h2>
              <p>Use LinkedIn normally, our extension auto-captures data and reveals CRM contacts instantly.</p>
              <img className="how_it_works_img img-fluid" src={img_two} alt="Step 2" />
            </div>
          </div>

          <div className="col-12 col-lg-3">
            <div className="how-it-works-card h-100">
              <h1>3</h1>
              <h2>Get Enriched Data</h2>
              <p>Enrich profiles with verified emails, phones, and company data with 95%+ accuracy guaranteed.</p>
              <img className="how_it_works_img img-fluid" src={img_three} alt="Step 3" />
            </div>
          </div>

          <div className="col-12 col-lg-3">
            <div className="how-it-works-card h-100">
              <h1>4</h1>
              <h2>Sync to CRM</h2>
              <p>Automatically sync enriched leads into your CRM with zero manual work.</p>
              <img className="how_it_works_img img-fluid" src={img_four} alt="Step 4" />
            </div>
          </div>
        </div>

        <button className='how-it-work-btn'>Try LeadCRM Now</button>
      </div>
    </div>
  );
};

export default HowItWorks;
