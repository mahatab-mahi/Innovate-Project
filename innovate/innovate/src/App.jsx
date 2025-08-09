import "./App.css";
import Banner from "./components/Banner";
import Content from "./components/Content/Content";

import Customers from "./components/Customers/Customers";
import Features from "./components/Feachers/Features";
import Header from "./components/Header/Header";

import Intergration from "./components/Intergration/Intergration";
import Navbar from "./components/Navbar";
import Platform from "./components/Platform";
import Pricing from "./components/Pricing/Pricing";

import Testimonial from "./components/Testimonial/Testimonial";
import Cta from "./components/CTA/Cta";
import Footer from "./components/footer/Footer";
function App() {
  return (
    <>
      <Header>
        <Navbar></Navbar>
        <Banner></Banner>
      </Header>
      <Platform></Platform>

      <Features></Features>
      <Intergration></Intergration>
      <Content></Content>

      <Customers></Customers>

      <Pricing></Pricing>

      <Testimonial></Testimonial>

      <Cta></Cta>
      <Footer></Footer>
      
    </>
  );
}

export default App;
