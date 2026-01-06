import React from 'react'
import './homepage.css'
import professional_img from '../../Assets/images/Product_banner_img.png'
const ProfessionalBanner = () => {
  return (
    <div className='professional-background'>
      <div className='container professional-img-content'>
        <h1>Join Thousands of Professionals Using LeadCRM</h1> <br />
        <img className='product-banner' src={professional_img} alt="" />
      </div>
      <button className='get-start-btn'>Get Started Today </button>
    </div>
  )
}

export default ProfessionalBanner
