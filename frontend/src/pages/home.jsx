import React from 'react'
import Hero from '../components/hero'
import About from '../components/about'
import CakesShowcase from '../components/CakesShowcase'
import BestsellingCakes from '../components/BestsellingCakes'
import BestsellingDesserts from '../components/BestsellingDesserts'
import BestsellingCupcakes from '../components/BestsellingCupcakes'
import BestsellingSundae from '../components/BestsellingSundae'
import AppDownload from '../components/AppDownload'
import Testimonials from '../components/Testimonials'
import PreFooterSection from '../components/PreFooterSection'

const home = () => {
  return (
    <div>
      <Hero />
      <About />
      <CakesShowcase />
      <BestsellingCakes />
      <BestsellingDesserts />
      <BestsellingCupcakes />
      <BestsellingSundae />
      <AppDownload />
      <Testimonials />
      <PreFooterSection />
    </div>
  )
}

export default home
