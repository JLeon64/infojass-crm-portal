import { Box, useColorModeValue } from "@chakra-ui/react";
import { useLandingColors } from "../hooks/useLandingColors";
import Header from "../components/Landing/Header";
import Hero from "../components/Landing/Hero";
import TrustBar from "../components/Landing/TrustBar";
import Services from "../components/Landing/Services";
import Clients from "../components/Landing/Clients";
import Portfolio from "../components/Landing/Portfolio";
import About from "../components/Landing/About";
import Sectors from "../components/Landing/Sectors";
import CTABand from "../components/Landing/CTABand";
import Contact from "../components/Landing/Contact";
import Footer from "../components/Landing/Footer";
import CookieBanner from "../components/Landing/CookieBanner";

import "../assets/css/animations.css";

export default function Landing() {
  const { pageBackground: bg } = useLandingColors();
  const color = useColorModeValue("gray.900", "gray.50"); // ligeramente off-white

  return (
    <Box
      bg={bg}
      color={color}
      fontFamily="'Inter', sans-serif"
      minH="100vh"
      transition="background-color 0.2s, color 0.2s"
    >
      <Header />
      <Box as="main">
        <Hero />
        <TrustBar />
        <Services />
        <Clients />
        <Portfolio />
        <About />
        <Sectors />
        <CTABand />
        <Contact />
      </Box>
      <Footer />
      <CookieBanner />
    </Box>
  );
}
