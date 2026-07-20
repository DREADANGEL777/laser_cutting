import "./styles/global.css";


import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Services from "./components/Services/Services";
import Products from "./components/Products/Products";
import Gallery from "./components/Gallery/Gallery";
import Advantages from "./components/Advantages/Advantages";
import Process from "./common/Process/Process";
import FAQ from "./components/FAQ/FAQ";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import SEO from "./components/SEO/SEO";


function App() {

  return (

    <>
      <SEO/>

      <Header />
      <Hero />
      <About/>
      <Services/>
      <Products/>
      <Advantages/>
      <Gallery/>
      <Process/>
      <FAQ/>
      <Contact/>
      <Footer/>
    </>

  );

}


export default App;