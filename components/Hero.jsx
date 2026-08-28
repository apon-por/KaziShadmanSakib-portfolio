import {
  ArrowUpRight,
  Github,
  Linkedin,
  Facebook,
  Instagram,
  Mail,
} from "lucide-react";

import profile from "../assets/profile.jpeg";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-left">

        <div className="small-title">
          INFORMATION & COMMUNICATION TECHNOLOGY STUDENT
        </div>

        <h1>
          Hi, I'm <span>KAZI</span>
          <br />
          <span>SHADMAN SAKIB.</span>
        </h1>

        <h2 className="hero-subtitle">
          ICT Student · Software Developer · Web Developer
        </h2>

        <p className="hero-text">
          An Information and Communication Technology student at
          Bangladesh University of Professionals, passionate about
          technology, software development, web development, and
          building practical digital solutions.
        </p>

        <div className="hero-buttons">

          <a href="#projects" className="whatsapp-button">
            VIEW MY WORK
            <ArrowUpRight size={15} />
          </a>

          <a href="#contact" className="email-button">
            LET'S CONNECT
          </a>

        </div>

        <div className="social-links">

          <a
            href="https://github.com/apon-por"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>

          <a
            href="https://www.linkedin.com/in/kazi-shadman-sakib-697740322/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>

          <a
            href="https://www.facebook.com/share/1BNUSPAawg/"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
          >
            <Facebook size={18} />
          </a>

          <a
            href="https://www.instagram.com/apon_por.04"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <Instagram size={18} />
          </a>

          <a
            href="mailto:shadmanapon93@gmail.com"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>

        </div>

      </div>

      <div className="hero-right">

        <div className="profile-wrapper">

          <img
            src={profile}
            alt="Kazi Shadman Sakib"
          />

        </div>

      </div>

    </section>
  );
}

export default Hero;