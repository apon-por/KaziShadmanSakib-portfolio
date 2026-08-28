import profile from "./assets/profile.jpeg";

import project2 from "./assets/project2.jpg";


import certificate1 from "./assets/certificate1.jpg";
import certificate2 from "./assets/certificate2.jpg";

import ieeeLogo from "./assets/ieee-logo.png";
import roboticsLogo from "./assets/robotics-logo.png";

import buplogo from "./assets/buplogo.png";
import ndclogo from "./assets/ndclogo.png";
import mmsclogo from "./assets/mmsclogo.png";


function App() {
  return (
    <div className="portfolio">

      {/* ================= NAVBAR ================= */}

      <header className="navbar">

        <a href="#home" className="logo">
          KAZI <span>SHADMAN SAKIB</span>
        </a>

        <nav>
          <a href="#home">HOME</a>
          <a href="#about">ABOUT</a>
          <a href="#education">EDUCATION</a>
          <a href="#skills">SKILLS</a>
          <a href="#projects">PROJECTS</a>
          <a href="#experience">EXPERIENCE</a>
          <a href="#experience">CLUB ACTIVITIES</a>
          <a href="#achievements">ACHIEVEMENTS</a>
          <a href="#beyond">BEYOND</a>
          <a href="#contact">CONTACT</a>
        </nav>

      </header>


      {/* ================= HERO ================= */}

      <section id="home" className="hero">

        <div className="hero-content">

          <div className="hero-label">
            INFORMATION & COMMUNICATION TECHNOLOGY STUDENT
          </div>

          <h1>
            Hi, I'm
            <br />
            <span>Kazi Shadman</span>
            <br />
            Sakib.
          </h1>

          <h2>
            Software Developer · Web Developer · Technology Enthusiast
          </h2>

          <p>
            I am an Information and Communication Technology student at
            Bangladesh University of Professionals, passionate about
            software development, web technologies, networking and
            building practical digital solutions.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="primary-btn">
              VIEW MY WORK ↗
            </a>

            <a href="#contact" className="secondary-btn">
              LET'S CONNECT
            </a>

          </div>


          {/* SOCIAL LINKS */}

          <div className="social-links">

            <a
              href="https://github.com/apon-por"
              target="_blank"
              rel="noreferrer"
              title="GitHub"
            >
              GH
            </a>

            <a
              href="https://www.linkedin.com/in/kazi-shadman-sakib-697740322/"
              target="_blank"
              rel="noreferrer"
              title="LinkedIn"
            >
              in
            </a>

            <a
              href="https://www.facebook.com/share/1BNUSPAawg/"
              target="_blank"
              rel="noreferrer"
              title="Facebook"
            >
              f
            </a>

            <a
              href="https://www.instagram.com/apon_por.04/"
              target="_blank"
              rel="noreferrer"
              title="Instagram"
            >
              IG
            </a>

            <a
              href="mailto:shadmanapon93@gmail.com"
              title="Email"
            >
              @
            </a>

          </div>

        </div>


        {/* HERO IMAGE */}

        <div className="hero-image-area">

          <div className="image-glow"></div>

          <div className="profile-frame">

            <img
              src={profile}
              alt="Kazi Shadman Sakib"
            />

          </div>

          <div className="floating-tag">
            ICT · 2024
          </div>

        </div>

      </section>


      {/* ================= ABOUT ================= */}

      <section id="about" className="section about-section">

        <div className="section-label">
          01 / ABOUT
        </div>

        <div className="section-heading">

          <h2>
            Curious mind.
            <br />
            <span>Practical builder.</span>
          </h2>

        </div>


        <div className="about-grid">

          <div className="about-main">

            <p className="large-text">
              I am Kazi Shadman Sakib, an Information and Communication
              Technology student at Bangladesh University of Professionals
              (BUP), with a strong interest in software development,
              web technologies, networking and modern technology.
            </p>

          </div>


          <div className="about-details">

            <p>
              I enjoy learning how software, networks and communication
              technologies work together to solve real-world problems.
            </p>

            <p>
              I believe in learning by building. Academic projects,
              personal projects and practical experiments help me improve
              my technical skills and problem-solving ability.
            </p>

            <p>
              My goal is to continuously develop as a technology
              professional while creating useful and meaningful digital
              solutions.
            </p>

          </div>

        </div>

      </section>


{/* ================= EDUCATION ================= */}

<section id="education" className="section">

  <div className="section-label">
    02 / EDUCATION
  </div>

  <div className="section-heading">

    <h2>
      Academic
      <br />
      <span>journey.</span>
    </h2>

  </div>


  <div className="education-list">


    {/* EDUCATION 01 - BUP */}

    <div className="education-item">

      <div className="education-year">
        2024 — PRESENT
      </div>

      <div
        className="education-info"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "24px"
        }}
      >

        <img
          src={buplogo}
          alt="Bangladesh University of Professionals"
          style={{
            width: "82px",
            height: "82px",
            objectFit: "contain",
            borderRadius: "50%",
            flexShrink: 0
          }}
        />

        <div>

          <h3>
            B.Sc. IN INFORMATION &
            <br />
            COMMUNICATION TECHNOLOGY
          </h3>

          <p>
            Bangladesh University of Professionals (BUP)
          </p>

          <span>
            UNDERGRADUATE STUDENT
          </span>

        </div>

      </div>

    </div>


    {/* EDUCATION 02 - NOTRE DAME COLLEGE */}

    <div className="education-item">

      <div className="education-year">
        HSC
      </div>

      <div
        className="education-info"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "24px"
        }}
      >

        <img
          src={ndclogo}
          alt="Notre Dame College"
          style={{
            width: "82px",
            height: "82px",
            objectFit: "contain",
            borderRadius: "50%",
            flexShrink: 0
          }}
        />

        <div>

          <h3>
            HIGHER SECONDARY
            <br />
            CERTIFICATE
          </h3>

          <p>
            Notre Dame College
          </p>

          <span>
            SCIENCE
          </span>

        </div>

      </div>

    </div>


    {/* EDUCATION 03 - MOTIJHEEL MODEL SCHOOL */}

    <div className="education-item">

      <div className="education-year">
        SSC
      </div>

      <div
        className="education-info"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "24px"
        }}
      >

        <img
          src={mmsclogo}
          alt="Motijheel Model School and College"
          style={{
            width: "82px",
            height: "82px",
            objectFit: "contain",
            borderRadius: "50%",
            flexShrink: 0
          }}
        />

        <div>

          <h3>
            SECONDARY SCHOOL
            <br />
            CERTIFICATE
          </h3>

          <p>
            Motijheel Model School and College
          </p>

          <span>
            SCIENCE
          </span>

        </div>

      </div>

    </div>


  </div>

</section>


      {/* ================= SKILLS ================= */}

      <section id="skills" className="section skills-section">

        <div className="section-label">
          03 / SKILLS
        </div>

        <div className="section-heading">

          <h2>
            Skills &
            <br />
            <span>technologies.</span>
          </h2>

        </div>


        <div className="skills-grid">

          <div className="skill-card">
            <span>01</span>
            <h3>PROGRAMMING</h3>
            <p>C · C++ · Python · JavaScript</p>
          </div>

          <div className="skill-card">
            <span>02</span>
            <h3>WEB DEVELOPMENT</h3>
            <p>HTML · CSS · JavaScript · React</p>
          </div>

          <div className="skill-card">
            <span>03</span>
            <h3>NETWORKING</h3>
            <p>CCNA · TCP/IP · Cisco Packet Tracer</p>
          </div>

          <div className="skill-card">
            <span>04</span>
            <h3>DATABASE</h3>
            <p>SQL · MySQL · Database Fundamentals</p>
          </div>

          <div className="skill-card">
            <span>05</span>
            <h3>TOOLS</h3>
            <p>Git · GitHub · VS Code · Linux</p>
          </div>

          <div className="skill-card">
            <span>06</span>
            <h3>ENGINEERING</h3>
            <p>MATLAB · Communication Systems · ICT</p>
          </div>

        </div>

      </section>


      {/* ================= MARQUEE ================= */}

      <div className="marquee">

        <div className="marquee-track">

          <span>SOFTWARE DEVELOPMENT</span>
          <b>•</b>

          <span>WEB TECHNOLOGY</span>
          <b>•</b>

          <span>NETWORKING</span>
          <b>•</b>

          <span>ICT</span>
          <b>•</b>

          <span>PROBLEM SOLVING</span>
          <b>•</b>

          <span>SOFTWARE DEVELOPMENT</span>
          <b>•</b>

          <span>WEB TECHNOLOGY</span>
          <b>•</b>

          <span>NETWORKING</span>
          <b>•</b>

        </div>

      </div>


{/* ================= PROJECTS ================= */}

<section id="projects" className="section">

  <div className="section-label">
    04 / SELECTED WORK
  </div>

  <div className="section-heading">

    <h2>
      Things I've
      <br />
      <span>built.</span>
    </h2>

  </div>


  <div className="projects-grid">


    {/* PROJECT 01 — CPU SCHEDULER */}

    <article className="project-card">

      <div className="project-image">

        <img
          src={project2}
          alt="CPU Scheduler Project"
        />

        <div className="project-number">
          01
        </div>

      </div>


      <div className="project-content">

        <div>

          <small>
            SOFTWARE PROJECT
          </small>

          <h3>
            CPU
            <br />
            SCHEDULER
          </h3>

          <p>
            A CPU Scheduling Simulator that demonstrates
            different process scheduling algorithms and
            displays scheduling results through a practical
            interactive interface.
          </p>

          <div className="tech-tags">
            <span>PROGRAMMING</span>
            <span>CPU SCHEDULING</span>
            <span>OPERATING SYSTEM</span>
          </div>

        </div>


        <a
          href="https://apon-por.github.io/CPU-Scheduler/"
          target="_blank"
          rel="noreferrer"
          className="project-link"
        >
          LIVE PROJECT ↗
        </a>

      </div>

    </article>


  </div>

</section>

      {/* ================= EXPERIENCE ================= */}

<section id="experience" className="section">

  <div className="section-label">
    05 / EXPERIENCE
  </div>

  <div className="section-heading">

    <h2>
      Experience &
      <br />
      <span>leadership.</span>
    </h2>

  </div>


  <div className="experience-list">


    {/* EXPERIENCE 01 */}

    <div className="experience-item">

      <div className="experience-number">
        01
      </div>

      <div className="experience-info">

        <h3>
          ACADEMIC & PROJECT EXPERIENCE
        </h3>

        <p>
          Bangladesh University of Professionals (BUP)
        </p>

        <span>
          Developing academic projects, learning modern
          technologies and applying programming and
          engineering concepts to practical problems.
        </span>

      </div>

    </div>


{/* EXPERIENCE 02 - CLUB & VOLUNTEERING */}

<div className="experience-item">

  <div className="experience-number">
    02
  </div>

  <div className="experience-info">

    <h3>
      CLUB & VOLUNTEERING
    </h3>


    {/* CLUB POSITION 01 */}

    <div
      className="club-experience"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "20px",
        marginTop: "25px",
        marginBottom: "30px"
      }}
    >

      <div
        className="club-icon"
        style={{
          width: "75px",
          height: "75px",
          minWidth: "75px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          background: "#fff"
        }}
      >

        <img
          src={ieeeLogo}
          alt="IEEE Computer Society BUP Student Branch Chapter"
          style={{
            width: "75px",
            height: "75px",
            objectFit: "contain",
            display: "block"
          }}
        />

      </div>

      <div className="club-details">

        <h4>
          Event Management Coordinator
        </h4>

        <p>
          IEEE Computer Society BUP Student Branch Chapter
        </p>

        <span>
          Aug 2026 — Present · 1 mo
        </span>

      </div>

    </div>


    {/* CLUB POSITION 02 */}

    <div
      className="club-experience"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "20px",
        marginTop: "25px"
      }}
    >

      <div
        className="club-icon"
        style={{
          width: "75px",
          height: "75px",
          minWidth: "75px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          background: "#fff"
        }}
      >

        <img
          src={roboticsLogo}
          alt="BUP Robotics Club"
          style={{
            width: "75px",
            height: "75px",
            objectFit: "contain",
            display: "block"
          }}
        />

      </div>

      <div className="club-details">

        <h4>
          Junior Executive
        </h4>

        <p>
          BUP Robotics Club
        </p>

        <span>
          Jan 2024 — Aug 2025 · 1 yr 8 mos
        </span>

        <small>
          Dhaka, Bangladesh
        </small>

        <small className="club-skills">
          ◇ Juniors · Technology Management · +2 skills
        </small>

      </div>

    </div>

  </div>

</div>


    {/* EXPERIENCE 03 */}

    <div className="experience-item">

      <div className="experience-number">
        03
      </div>

      <div className="experience-info">

        <h3>
          VOLUNTEER
        </h3>

        <p>
          Circuit Clash 1.0 — BUP Robotics Club
        </p>

        <span>
          Volunteered at Circuit Clash 1.0 organized by
          BUP Robotics Club, contributing to event activities,
          coordination and teamwork.
        </span>

      </div>

    </div>


  </div>

</section>

      {/* ================= ACHIEVEMENTS ================= */}

      <section id="achievements" className="section">

        <div className="section-label">
          06 / ACHIEVEMENTS
        </div>

        <div className="section-heading">

          <h2>
            Milestones &
            <br />
            <span>achievements.</span>
          </h2>

        </div>


        {/* ACHIEVEMENT CARDS */}

        <div className="achievement-grid">


          <div className="achievement-card">

            <span>01</span>

            <h3>
              ACADEMIC
              <br />
              PROJECTS
            </h3>

            <p>
              Successfully worked on academic projects involving
              software development, digital signal processing
              and technology.
            </p>

          </div>


          <div className="achievement-card">

            <span>02</span>

            <h3>
              TECHNICAL
              <br />
              DEVELOPMENT
            </h3>

            <p>
              Continuously developing skills in programming,
              web development, networking and modern technologies.
            </p>

          </div>


          <div className="achievement-card">

            <span>03</span>

            <h3>
              CONTINUOUS
              <br />
              LEARNING
            </h3>

            <p>
              Exploring new technologies and improving practical
              technical skills through projects and learning.
            </p>

          </div>

        </div>


        {/* ================= CERTIFICATES ================= */}

        <div
          className="certificates-section"
          style={{
            marginTop: "100px",
            paddingTop: "30px"
          }}
        >

          <div
            className="certificate-heading"
            style={{
              marginBottom: "45px"
            }}
          >

            <div className="section-label">
              CERTIFICATES
            </div>

            <h3
              style={{
                fontSize: "42px",
                lineHeight: "1.05",
                margin: "15px 0 0",
                color: "#f5f7fa"
              }}
            >
              Learning &
              <br />
              <span style={{ color: "#238df2" }}>
                certifications.
              </span>
            </h3>

          </div>


          {/* CERTIFICATE GRID */}

          <div
            className="certificate-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "25px",
              width: "100%"
            }}
          >


            {/* CERTIFICATE 01 */}

            <div
              className="certificate-card"
              style={{
                border: "1px solid #24303d",
                background: "#080e16",
                padding: "25px",
                minHeight: "420px",
                transition: "0.3s ease"
              }}
            >

              <div
                className="certificate-number"
                style={{
                  color: "#238df2",
                  fontSize: "15px",
                  fontWeight: "600",
                  marginBottom: "20px"
                }}
              >
                01
              </div>

              <div
                className="certificate-image"
                style={{
                  width: "100%",
                  height: "230px",
                  overflow: "hidden",
                  border: "1px solid #263442",
                  background: "#05090e",
                  marginBottom: "22px"
                }}
              >

                <img
                  src={certificate1}
                  alt="Certificate 1"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block"
                  }}
                />

              </div>

              <div className="certificate-info">

                <h4
                  style={{
                    fontSize: "20px",
                    margin: "0 0 8px",
                    color: "#f5f7fa"
                  }}
                >
                 Volunteering Certificate
                </h4>

                <p
                  style={{
                    margin: "0 0 8px",
                    color: "#8ea4bb",
                    fontSize: "15px"
                  }}
                >
                  Circuit Clash 1.0 , BUP Robotics Club
                </p>

                <span
                  style={{
                    color: "#238df2",
                    fontSize: "14px"
                  }}
                >
                  2026
                </span>

              </div>

            </div>


            {/* CERTIFICATE 02 */}

            <div
              className="certificate-card"
              style={{
                border: "1px solid #24303d",
                background: "#080e16",
                padding: "25px",
                minHeight: "420px",
                transition: "0.3s ease"
              }}
            >

              <div
                className="certificate-number"
                style={{
                  color: "#238df2",
                  fontSize: "15px",
                  fontWeight: "600",
                  marginBottom: "20px"
                }}
              >
                02
              </div>

              <div
                className="certificate-image"
                style={{
                  width: "100%",
                  height: "230px",
                  overflow: "hidden",
                  border: "1px solid #263442",
                  background: "#05090e",
                  marginBottom: "22px"
                }}
              >

                <img
                  src={certificate2}
                  alt="Certificate 2"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block"
                  }}
                />

              </div>

              <div className="certificate-info">

                <h4
                  style={{
                    fontSize: "20px",
                    margin: "0 0 8px",
                    color: "#f5f7fa"
                  }}
                >
                  3rd Place, Tech Reels Segment
                </h4>

                <p
                  style={{
                    margin: "0 0 8px",
                    color: "#8ea4bb",
                    fontSize: "15px"
                  }}
                >
                  IEEE Branchfest 2025 , BUP
                </p>

                <span
                  style={{
                    color: "#238df2",
                    fontSize: "14px"
                  }}
                >
                  2026
                </span>

              </div>

            </div>


            


          </div>

        </div>

      </section>


      {/* ================= BEYOND TECHNOLOGY ================= */}

      <section id="beyond" className="section">

        <div className="section-label">
          07 / BEYOND TECHNOLOGY
        </div>

        <div className="section-heading">

          <h2>
            More than
            <br />
            <span>code.</span>
          </h2>

        </div>


        <div className="interest-grid">

          <div>

            <span>01</span>

            <h3>
              CLUB ACTIVITIES
            </h3>

            <p>
              Interested in collaboration, student activities,
              events and community engagement.
            </p>

          </div>


          <div>

            <span>02</span>

            <h3>
              VOLUNTEERING
            </h3>

            <p>
              Interested in contributing time and skills to
              meaningful activities and causes.
            </p>

          </div>


          <div>

            <span>03</span>

            <h3>
              CREATIVE INTERESTS
            </h3>

            <p>
              Exploring creative ideas and developing skills
              beyond technical work.
            </p>

          </div>


          <div>

            <span>04</span>

            <h3>
              CONTINUOUS LEARNING
            </h3>

            <p>
              Always exploring new technologies, tools and
              ideas to improve myself.
            </p>

          </div>

        </div>

      </section>


      {/* ================= CONTACT ================= */}

      <section id="contact" className="contact-section">

        <div className="contact-left">

          <div className="section-label">
            08 / CONTACT
          </div>

          <h2>
            Let's build
            <br />
            <span>something.</span>
          </h2>

          <p>
            Have a project, opportunity or idea?
            I'd love to connect.
          </p>


          <a
            href="mailto:shadmanapon93@gmail.com"
            className="contact-email"
          >
            shadmanapon93@gmail.com ↗
          </a>


          <p className="phone">
            +880 1758-565929
          </p>

        </div>


        <div className="contact-box">

          <div className="contact-box-title">
            FIND ME ONLINE
          </div>


          <a
            href="https://github.com/apon-por"
            target="_blank"
            rel="noreferrer"
          >
            GITHUB ↗
          </a>


          <a
            href="https://www.linkedin.com/in/kazi-shadman-sakib-697740322/"
            target="_blank"
            rel="noreferrer"
          >
            LINKEDIN ↗
          </a>


          <a
            href="https://www.facebook.com/share/1BNUSPAawg/"
            target="_blank"
            rel="noreferrer"
          >
            FACEBOOK ↗
          </a>


          <a
            href="https://www.instagram.com/apon_por.04/"
            target="_blank"
            rel="noreferrer"
          >
            INSTAGRAM ↗
          </a>


          <a href="mailto:shadmanapon93@gmail.com">
            EMAIL ↗
          </a>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer>

        <span>
          KAZI SHADMAN SAKIB
        </span>

        <span>
          DESIGNED & BUILT WITH REACT
        </span>

        <span>
          © 2026
        </span>

      </footer>

    </div>
  );
}

export default App;