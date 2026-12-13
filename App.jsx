import Header from "./Header.jsx";
import Hero from "./Hero.jsx";
import Brands from "./Brands.jsx";
import Gallery from "./Gallery.jsx";
import Services from "./Services.jsx";
import Process from "./Process.jsx";
import About from "./About.jsx";
import Contact from "./Contact.jsx";
import Footer from "./Footer.jsx";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Brands />
        <Gallery />
        <Services />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
