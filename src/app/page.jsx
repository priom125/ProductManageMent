import React from 'react'
import Hero from './Home-Components/Banner'
import FeaturesSection from './Home-Components/FeaturesSection'
import TestimonialsSection from './Home-Components/TestimonialsSection'
import CTABanner from './Home-Components/CTABanner'
import ItemListPage from './Home-Components/ItemListPage'

function HOME() {
  return (
    <div className=''>
      <Hero/>
      <FeaturesSection/>
      <ItemListPage/>
      <TestimonialsSection/>
      <CTABanner/>
    </div>
  )
}

export default HOME