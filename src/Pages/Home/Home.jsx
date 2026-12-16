import React from 'react'
import Hero from '../../HomeComp/Hero/Hero'
import BrandIntro from '../../HomeComp/BrandIntro/BrandIntro'
import OurElevatorCollection from '../../HomeComp/OurElevatorCollection/OurElevatorCollection'
import AboutUs from '../../HomeComp/AboutUs/AboutUs'
import WhyChooseUs from '../../HomeComp/WhyChooseUs/WhyChooseUs'
import SpecializedElevators from '../../HomeComp/SpecializedElevators/SpecializedElevators'
import OurServices from '../../HomeComp/OurServices/OurServices'
import OurProjects from '../../HomeComp/OurProjects/OurProjects'
import BeforeAfter from '../../HomeComp/BeforeAfter/BeforeAfter'
import ClientTestimonials from '../../HomeComp/ClientTestimonials/ClientTestimonials'
import OurClients from '../../HomeComp/OurClients/OurClients'
import FAQ from '../../HomeComp/FAQ/FAQ'

const Home = () => {
  return (
    <>
    <Hero/>
    <AboutUs/>
    <BrandIntro/>
    <OurElevatorCollection/>
    <WhyChooseUs/>
    <SpecializedElevators/>
    <OurServices/>
    <OurProjects/>
    <BeforeAfter/>
    <ClientTestimonials/>
    <OurClients/>
    <FAQ/>
    </>
  )
}

export default Home