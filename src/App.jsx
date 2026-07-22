import "./index.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Stats from "./components/Stats";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProgressBar from "./components/ProgressBar";
import ThemeToggle from "./components/ThemeToggle";
import ParticlesBackground from "./components/ParticlesBackground";
import Cursor from "./components/Cursor";
import GithubStats from "./components/GithubStats";
import Education from "./components/Education";
import ScrollProgress from "./components/ScrollProgress";
import Loader from "./components/Loader";
import { useEffect, useState } from "react";
import MouseGlow from "./components/MouseGlow";
import Whatsapp from "./components/Whatsapp";

function App() {
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false);
  }, 2000);

  return () => clearTimeout(timer);
}, []);

if (loading) {
  return <Loader />;
}
  return (
    <>
  <ScrollProgress /> 
  <Navbar />
  <Hero />
  <About />
  <Skills />
<Education />
{/*<GithubStats />*/}
  <Stats />
  <Projects />
  <Certificates />
  <Contact />
  <Footer />
  <ProgressBar />
  <ThemeToggle />
  <ParticlesBackground />
  <MouseGlow />
  <Cursor />
  <GithubStats />
  <Whatsapp />
</>
  );
}

export default App;