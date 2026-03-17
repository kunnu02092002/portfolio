import './AboutMe.css'

export default function AboutMe() {
  return (
    <section className="about-profile-shell">
      <article className="about-profile-card">
        <header className="about-profile-header">
          <p className="about-eyebrow">About Me</p>
          <h2 className="about-name">Kunal Tale</h2>
          <p className="about-contact">
            +91 7028726088 | kunaltale15@gmail.com | Nagpur, India 440023
          </p>

          <div className="about-tags" aria-label="Primary stack">
            <span>React</span>
            <span>Node.js</span>
            <span>Express</span>
            <span>PostgreSQL</span>
          </div>
        </header>

        <section className="about-block">
          <h3 className="about-block-title">Summary</h3>
          <p className="about-paragraph">
            Results-driven Software Developer specializing in JavaScript-based
            architectures. Proficient in building responsive front-end
            interfaces with React and robust back-end services using Node.js
            and Express. Skilled at interpreting complex system designs
            (HLD/LLD) and database schemas (SQL/NoSQL) to implement scalable,
            maintainable code.
          </p>
        </section>

        <section className="about-block">
          <h3 className="about-block-title">Skills</h3>
          <ul className="about-list">
            <li>
              Testing: Manual testing, automation testing, UAT, regression,
              backend/database testing, API testing
            </li>
            <li>Front-End: HTML, CSS, JavaScript, React.js</li>
            <li>Back-End: Node.js, Express.js</li>
            <li>Databases: PostgreSQL, MongoDB, schema validation</li>
            <li>
              Process and Tools: SDLC/STLC, Agile, HLD/LLD analysis,
              defect management, Java, Selenium, Eclipse, Rally, JIRA,
              Postman, Git, GitHub
            </li>
          </ul>
        </section>

        <section className="about-block">
          <h3 className="about-block-title">Experience</h3>

          <div className="about-experience-card">
            <p className="about-role-line">
              <strong>Programmer Analyst</strong>, Cognizant Technology Solutions
            </p>
            <p className="about-meta">October 2024 - January 2026 | Chennai</p>
            <ul className="about-list">
              <li>
                Managed end-to-end testing lifecycle from requirement gathering
                and QA/UAT to production deployment.
              </li>
              <li>
                Developed and maintained automation scripts to reduce manual
                regression effort.
              </li>
              <li>
                Analyzed HLD/LLD and application architecture to design
                comprehensive testing strategies.
              </li>
              <li>
                Collaborated with performance and database teams to troubleshoot
                bottlenecks and validate schema/data mapping.
              </li>
              <li>
                Supported batch validations, Agile sprint workflows, and
                high-priority production issue resolution.
              </li>
            </ul>
          </div>
        </section>

        <div className="about-grid">
          <section className="about-block about-compact-block">
            <h3 className="about-block-title">Education</h3>
            <p className="about-paragraph">
              Bachelor of Technology in Mechanical Engineering, Priyadarshini
              College of Engineering, Nagpur (April 2024)
            </p>
          </section>

          <section className="about-block about-compact-block">
            <h3 className="about-block-title">Language</h3>
            <p className="about-paragraph">Japanese (B1 Intermediate)</p>
          </section>
        </div>
      </article>
    </section>
  )
}