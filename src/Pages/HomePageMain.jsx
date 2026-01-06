import React from 'react'
import Banner from '../Components/HomePage/Banner'
import DailyChallenges from '../Components/HomePage/DailyChallenges'
import ProfessionalBanner from '../Components/HomePage/ProfessionalBanner'
import Header from '../Layout/Header'
import Footer from '../Layout/Footer'
import HowItWorks from '../Components/HomePage/HowItWorks'
import AboutCrm from '../Components/HomePage/AboutCrm'
import SalesSolutions from '../Components/HomePage/SalesSolutions'
import OurSupport from '../Components/HomePage/OurSupport'

const HomePageMain = () => {
  return (
    <div>
      <Header/>
      <Banner/>
      <DailyChallenges/>
      <HowItWorks/>
      <AboutCrm/>
      <SalesSolutions/>
      <OurSupport/>
      <ProfessionalBanner/>
      <Footer/>
       
    </div>
  )
}

export default HomePageMain
