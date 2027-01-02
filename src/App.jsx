
import React from "react";
import { Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import QuickResponseButton from "./components/QuickResponseButton/QuickResponseButton";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton";

import Home from "./Pages/Home/Home";
import AboutUs from "./Pages/About/About";

import Products from "./Pages/Products/Products";
import ProductsDetails from "./components/ProductsDetails/ProductsDetails";

import Services from "./Pages/Services/Services";
import ServiceDetails from "./Pages/Services/ServiceDetails";
import Projects from "./Pages/Projects/Projects";
import FAQ from "./Pages/FAQ/FAQ";
import WorkingProcess from "./Pages/WorkingProcess/WorkingProcess";
import EmiInstallation from "./Pages/EmiInstallationEmiInstallation/EmiInstallation";
import Contact from "./Pages/Contact/Contact";
import Appointment from "./Pages/Appointment/Appointment";
import GetQuote from "./Pages/GetQuote/GetQuote";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
// import PrivacyPolicy from "./Pages/PrivacyPolicy/PrivacyPolicy";
import TermsAndConditions from "./Pages/TermsAndConditions/TermsAndConditions";
import Sitemap from "./Pages/Sitemap/Sitemap";
import Search from "./Pages/Search/Search";
import TechnologyComponents from "./Pages/TechnologyComponents/TechnologyComponents";
import Applications from "./Pages/Applications/Applications";

const App = () => {
  return (
    <>
    <h1>404 error</h1>
    </>
//     <>
//       <Navbar />

//       <ScrollToTop/>

//       <main>
//         <Routes>

//           {/* HOME */}
//           <Route path="/" element={<Home />} />
//           <Route path="/search" element={<Search />} />

//           {/* ABOUT */}
//           <Route path="/about" element={<AboutUs />} />
//           <Route
//   path="/technology-components"
//   element={
    
//       <TechnologyComponents />
    
//   }
// />

//           {/* PRODUCTS */}
//           <Route path="/products" element={<Products />} />

//           <Route
//             path="/products/:slug"
//             element={<ProductsDetails />}
//           />

//           {/* SERVICES */}
//           <Route path="/services" element={<Services />} />

//           {/* INSTALLATION */}
//           <Route
//             path="/services/installation"
//             element={<ServiceDetails serviceKey="installation" />}
//           />

//           <Route path="/applications" element={<Applications />} />

//           {/* MAINTENANCE */}
//           <Route
//             path="/services/maintenance"
//             element={<ServiceDetails serviceKey="maintenance" />}
//           />

//           {/* AMC */}
//           <Route
//             path="/maintenance-amc"
//             element={<ServiceDetails serviceKey="amc" />}
//           />

//           {/* MODERNIZATION */}
//           <Route
//             path="/elevator-modernization"
//             element={<ServiceDetails serviceKey="modernization" />}
//           />
//           <Route
//   path="/emi-installation"
//   element={<EmiInstallation />}
// />
//           <Route path="/working-process" element={<WorkingProcess />} />

//           {/* REPAIR */}
//           <Route
//             path="/services/repair"
//             element={<ServiceDetails serviceKey="repair" />}
//           />

//           {/* TECHNICAL SUPPORT */}
//           <Route
//             path="/services/technical-support"
//             element={<ServiceDetails serviceKey="technical-support" />}
//           />
//           <Route path="/projects" element={<Projects />} />
//           <Route path="/faqs" element={<FAQ />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="/appointment" element={<Appointment />} />
//           <Route path="/get-quote" element={<GetQuote />} />
// {/* 
//           <Route path="/privacy-policy" element={<PrivacyPolicy />} /> */}
//           <Route
//   path="/terms-and-conditions"
//   element={<TermsAndConditions />}
// />
// <Route path="/sitemap" element={<Sitemap />} />

//         </Routes>
//       </main>

//       <QuickResponseButton />

//       <WhatsAppButton />

//       <Footer />
//     </>
  );
};

export default App;
