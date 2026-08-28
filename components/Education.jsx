function Education() {
  return (
    <section className="education-section" id="education">

      <div className="education-container">

        <div className="section-label">
          EDUCATION
        </div>

        <h2 className="education-heading">
          Academic
          <br />
          <span>journey.</span>
        </h2>

        <div className="education-list">

          {/* UNIVERSITY */}
          <div className="education-card">

            <div className="education-year">
              2024 — PRESENT
            </div>

            <div className="education-main">

              <h3>
                Bachelor of Science in Information &
                Communication Technology
              </h3>

              <h4>
                Bangladesh University of Professionals (BUP)
              </h4>

              <p>
                Currently pursuing undergraduate studies with a focus on
                software development, networking, communication systems,
                programming, and modern information technologies.
              </p>

              <div className="education-tags">
                <span>Software Development</span>
                <span>Networking</span>
                <span>Programming</span>
                <span>Communication Systems</span>
              </div>

            </div>

          </div>


          {/* HSC */}
          <div className="education-card">

            <div className="education-year">
              2022 — 2024
            </div>

            <div className="education-main">

              <h3>
                Higher Secondary Certificate (HSC)
              </h3>

              <h4>
                Notre Dame College, Dhaka
              </h4>

              <p>
                Completed higher secondary education in the Science group,
                developing a strong foundation in mathematics, science,
                and technology.
              </p>

              <div className="education-tags">
                <span>Science</span>
                <span>Mathematics</span>
                <span>Technology</span>
              </div>

            </div>

          </div>


          {/* SSC */}
          <div className="education-card">

            <div className="education-year">
              2020 — 2022
            </div>

            <div className="education-main">

              <h3>
                Secondary School Certificate (SSC)
              </h3>

              <h4>
                Motijheel Model School and College, Dhaka
              </h4>

              <p>
                Completed secondary education in the Science group with a
                strong academic foundation in science, mathematics, and
                technology.
              </p>

              <div className="education-tags">
                <span>Science</span>
                <span>Mathematics</span>
                <span>Technology</span>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Education;