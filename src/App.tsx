import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Rituales from "./sections/Rituales";
import Atmosfera from "./sections/Atmosfera";
import Experiencias from "./sections/Experiencias";
import Footer from "./sections/Footer";

const App = () => {
  useEffect(() => {
    AOS.init({
      once: true,
      offset: 80,
      duration: 700,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Rituales />
        <Atmosfera />
        <Experiencias />
      </main>
      <Footer />
    </>
  );
}

export default App