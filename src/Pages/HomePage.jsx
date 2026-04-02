import React from 'react'
import Hero from '../Components/Hero.jsx'
import MainLayout from './MainLayout.jsx'
import JobListings from '../Components/JobListings.jsx'
import ViewAll from '../Components/ViewAll.jsx'
import HomeCards from '../Components/HomeCards.jsx'
const HomePage = () => {
  return (
    <>
      <Hero />
      <HomeCards/>
      <JobListings isHome={true}/>
      <ViewAll/>
    </>
  )
}

export default HomePage