
import React from "react";

import Hero from "../../HomeComp/Hero/Hero";
import ElevatorShowcase from "../../HomeComp/ElevatorShowcase/ElevatorShowcase";
import BrandIntro from "../../HomeComp/BrandIntro/BrandIntro";
import AboutUs from "../../HomeComp/AboutUs/AboutUs";
import OurElevatorCollection from "../../HomeComp/OurElevatorCollection/OurElevatorCollection";
import SpecializedElevators from "../../HomeComp/SpecializedElevators/SpecializedElevators";
import WhyChooseUs from "../../HomeComp/WhyChooseUs/WhyChooseUs";
import BeforeAfter from "../../HomeComp/BeforeAfter/BeforeAfter";
import OurServices from "../../HomeComp/OurServices/OurServices";
import OurProjects from "../../HomeComp/OurProjects/OurProjects";
import OurClients from "../../HomeComp/OurClients/OurClients";
import ClientTestimonials from "../../HomeComp/ClientTestimonials/ClientTestimonials";
import FAQ from "../../HomeComp/FAQ/FAQ";

const Home = () => {
  return (
    <>
      <Hero />
      <ElevatorShowcase />

      <BrandIntro />

      <OurElevatorCollection />
      <SpecializedElevators />

      {/* <AboutUs /> */}
      <WhyChooseUs />

      <BeforeAfter />

      <OurServices />
      <OurProjects />

      <OurClients />
      <ClientTestimonials />

      <FAQ />
    </>
  );
};

export default Home;
