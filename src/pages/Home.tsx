import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

import Hero from "../components/sections/Hero";
import SelectedWork from "../components/sections/SelectedWork";
import Capabilities from "../components/sections/Capabilities";
import Experience from "../components/sections/Experience";
import About from "../components/sections/About";
import Contact from "../components/sections/Contact";

function Home() {
  return (
    <>
      <Header />

      <main className="bg-neutral-950 text-neutral-100">
        <Hero />
        <SelectedWork />
        <Capabilities />
        <Experience />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default Home;