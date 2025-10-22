import React from 'react'
import Navbar from '../components/Navbar'
import HeroSection from '../components/Homepage/HeroSection'
import FeaturedSection from '../components/Homepage/FeaturedSection'
import BlogSection from '../components/Homepage/BlogSection'
import Footer from '../components/Footer'


const Home = () => {
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <FeaturedSection/>
      <BlogSection/>
      <Footer />
    </div>
  )
}

export default Home