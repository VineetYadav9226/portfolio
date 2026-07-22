import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import {
  FaGithub,
  FaLinkedin,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaJs,
} from "react-icons/fa";

import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-left">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="hero-badge">
  🚀 Available for Internship
</div>
<h1>
  Hi, I'm
  <br />
  <span>Vineet Yadav</span>
</h1>

          <TypeAnimation
  sequence={[
    "BCA Student",
    2000,
    "React Developer",
    2000,
    "Frontend Developer",
    2000,
    "JavaScript Developer",
    2000,
    "Web Designer",
    2000,
  ]}
  wrapper="h2"
  speed={50}
  repeat={Infinity}
/>
          <p>
            Building modern and responsive web
            applications using React, JavaScript
            and modern web technologies.
          </p>

          <div className="hero-buttons">

  <a href="/resume.pdf" download>
    <button>Download Resume</button>
  </a>

  <a
    href="https://github.com/VineetYadav9226"
    target="_blank"
    rel="noreferrer"
  >
    <button>View GitHub</button>
  </a>

</div>

<div className="hero-stats">

  <div>
    <h3>10+</h3>
    <p>Technologies</p>
  </div>

  <div>
    <h3>3+</h3>
    <p>Projects</p>
  </div>

  <div>
    <h3>2026</h3>
    <p>BCA Graduate</p>
  </div>

</div>

<div className="socials">

  <a
    href="https://github.com/VineetYadav9226"
    target="_blank"
    rel="noreferrer"
  >
    <FaGithub size={35} />
  </a>

  <a
    href="https://www.linkedin.com/in/vineet-yadav-a61426228"
    target="_blank"
    rel="noreferrer"
  >
    <FaLinkedin size={35} />
  </a>

</div>

<div className="tech-icons">

  <FaHtml5 />
  <FaCss3Alt />
  <FaJs />
  <FaReact />

</div>

</motion.div>

      </div>

      <div className="hero-right">
        <img src={profile} alt="Profile" />
      </div>

      <div className="dot"></div>
      <div className="dot2"></div>

    </section>
  );
}

export default Hero;