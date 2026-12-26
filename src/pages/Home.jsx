import React from 'react'
import HeroSection from '../components/Hero'
import ShopByHealthNeed from '../components/ShopByHealth'
import HomeLicenseCard from '../components/HomeLicenseCard'

const Home = () => {
  return (
    <div>
      <HeroSection/>
      <ShopByHealthNeed/>
      <HomeLicenseCard/>
    </div>
  )
}

export default Home