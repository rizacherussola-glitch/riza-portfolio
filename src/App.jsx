const ArrowUpRight = ({ size = 16 }) => (
  <svg
    aria-hidden="true"
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
  >
    <path
      d="M5 15 15 5M6 5h9v9"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const DownloadIcon = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none">
    <path
      d="M10 3.5v8m0 0 3-3m-3 3-3-3M4.5 13.5v2a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-2"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const projects = [
  {
    number: "01",
    name: "RXO Logistics",
    type: "Enterprise logistics · Customer portal",
    description:
      "Customer-facing modules for a logistics platform, with dynamic forms powered by API data and a testing strategy built around reliability.",
    stack: ["React", "Redux", "Azure DevOps"],
    visual: "logistics",
  },
  {
    number: "02",
    name: "RXO Marketplace",
    type: "Marketplace · Project training",
    description:
      "A responsive marketplace experience shaped around reusable React components and a clean connection to .NET services.",
    stack: ["React", ".NET", "MySQL"],
    visual: "marketplace",
  },
  {
    number: "03",
    name: "FoodOFest",
    type: "Food delivery · Training project",
    description:
      "A responsive food delivery application with end-to-end CRUD flows, built as part of Infosys training.",
    stack: ["Angular", "Node.js", "MySQL"],
    visual: "food",
  },
];

const skillGroups = [
  {
    title: "Frontend",
    skills: ["React", "Angular", "HTML5", "CSS3", "Material UI", "Bootstrap"],
  },
  {
    title: "JavaScript",
    skills: ["JavaScript", "TypeScript"],
  },
  {
    title: "State & styling",
    skills: ["Redux", "Sass", "SCSS"],
  },
  {
    title: "Backend & data",
    skills: ["Node.js", ".NET", "MongoDB", "MySQL"],
  },
  {
    title: "Testing & delivery",
    skills: ["Jest", "Git", "GitHub", "Azure Repos"],
  },
  {
    title: "AI-assisted tools",
    skills: ["GitHub Copilot", "Cursor AI"],
  },
];

function SectionLabel({ children, number }) {
  return (
    <div className="section-label">
      <span className="mono">{number}</span>
      <span>{children}</span>
    </div>
  );
}

function App() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Riza Mohammed C. home">
          <span className="wordmark-mark">R</span>
          <span>Riza Mohammed C.</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#contact" className="nav-contact">
            Contact <ArrowUpRight size={14} />
          </a>
          <a
            className="nav-resume"
            href="./riza-mohammed-c-resume.pdf"
            download
          >
            Resume <DownloadIcon />
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-shell">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="availability-dot" />
              REACT FRONTEND DEVELOPER <span className="eyebrow-divider">/</span>{" "}
              INFOSYS
            </p>
            <h1>
              React
              <br />
              interfaces
              <br />
              <span>that scale.</span>
            </h1>
            <p className="hero-intro">
              Senior Systems Engineer at Infosys with 4+ years building
              responsive, API-driven web applications. I create reusable React
              interfaces that make complex workflows feel clear and intuitive.
            </p>
            <div className="hero-skill-list" aria-label="Core frontend skills">
              {["React", "JavaScript", "TypeScript", "Redux", "Material UI"].map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
            <div className="hero-actions">
              <a
                className="button button-primary"
                href="./riza-mohammed-c-resume.pdf"
                download
              >
                Download resume <DownloadIcon />
              </a>
              <a className="text-link" href="#work">
                View projects <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <div className="hero-art" aria-label="Abstract interface illustration">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-cross cross-one" />
            <div className="art-cross cross-two" />
            <div className="art-card">
              <div className="art-card-top">
                <span className="art-window-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="mono">REACT / FRONTEND</span>
              </div>
              <div className="art-card-content">
                <div className="art-card-title">
                  <span className="art-icon">↗</span>
                  <span>
                    <b>RXO Connect</b>
                    <small>Customer portal · Enterprise UI</small>
                  </span>
                </div>
                <div className="art-feature-list">
                  <div><span className="feature-check">✓</span><b>Reusable React components</b></div>
                  <div><span className="feature-check">✓</span><b>REST API integration</b></div>
                  <div><span className="feature-check">✓</span><b>Responsive interfaces</b></div>
                </div>
                <div className="art-stack">
                  <span>React</span>
                  <span>Redux</span>
                  <span>TypeScript</span>
                  <span>Jest</span>
                </div>
                <div className="art-card-bottom">
                  <span>Product-minded frontend engineering</span>
                  <span className="art-status">●</span>
                </div>
              </div>
            </div>
            <div className="art-note note-one">
              <span className="note-symbol">R</span>
              <span>Senior Systems Engineer<br />Infosys · Trivandrum</span>
            </div>
            <div className="art-note note-two mono">Components · APIs · UX</div>
            <span className="art-index mono">FRONTEND ENGINEERING / 01</span>
          </div>

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" />
            <span className="mono">01 / 04</span>
          </div>
        </section>

        <section className="proof-strip" aria-label="Career highlights">
          <div className="proof-inner">
            <div><strong>4+ years</strong><span>frontend development</span></div>
            <div><strong>Infosys</strong><span>Senior Systems Engineer</span></div>
            <div><strong>React</strong><span>primary frontend focus</span></div>
            <div><strong>REST APIs</strong><span>enterprise integration</span></div>
          </div>
        </section>

        <section className="skills-section section-shell" id="skills">
          <SectionLabel number="01">FRONTEND TOOLKIT</SectionLabel>
          <div className="skills-heading">
            <h2>Core skills for<br /><em>product teams.</em></h2>
            <p>
              Practical frontend experience across UI development, application
              state, API integration, testing, and delivery.
            </p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <div className="skill-group" key={group.title}>
                <span className="mono skill-index">0{index + 1}</span>
                <h3>{group.title}</h3>
                <div className="skill-items">
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </div>
            ))}
          </div>
          <div className="education-row">
            <span className="mono">EDUCATION</span>
            <p><b>B.Tech, Civil Engineering</b> · Government Engineering College, Thrissur</p>
            <span className="mono education-grade">2018 — 2022 · CGPA 9.31</span>
          </div>
          <div className="languages-row">
            <span className="mono">LANGUAGES</span>
            <p>English <span>·</span> Malayalam <span>·</span> Hindi</p>
          </div>
        </section>

        <section className="work-section section-shell" id="work">
          <SectionLabel number="02">SELECTED WORK</SectionLabel>
          <div className="section-heading-row">
            <h2>Frontend work<br />with <em>real-world impact.</em></h2>
            <p>
              React applications, reusable components, and API-powered
              experiences for logistics and marketplace products.
            </p>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className={`project-visual ${project.visual}`}>
                  {project.visual === "logistics" && (
                    <div className="visual-logistics">
                      <div className="visual-toolbar">
                        <span>LOADS</span><span>TRACKING</span><span>REPORTS</span>
                      </div>
                      <div className="visual-map">
                        <span className="map-route route-a" />
                        <span className="map-route route-b" />
                        <span className="map-pin pin-a">●</span>
                        <span className="map-pin pin-b">●</span>
                        <span className="map-pin pin-c">●</span>
                        <span className="map-caption">DELIVERY IN PROGRESS</span>
                      </div>
                    </div>
                  )}
                  {project.visual === "marketplace" && (
                    <div className="visual-marketplace">
                      <div className="market-title">Good things,<br />moving forward.</div>
                      <div className="market-cards">
                        <span>01<br /><b>Freight</b></span>
                        <span>02<br /><b>Connect</b></span>
                        <span>03<br /><b>Discover</b></span>
                      </div>
                    </div>
                  )}
                  {project.visual === "food" && (
                    <div className="visual-food">
                      <span className="food-spark">✳</span>
                      <div className="food-window">
                        <span className="food-window-label">TODAY'S PICK</span>
                        <span className="food-bowl">◉</span>
                        <b>Good food.<br />Good mood.</b>
                        <span className="food-cta">ORDER NOW ↗</span>
                      </div>
                    </div>
                  )}
                  <span className="project-index mono">{project.number} / 03</span>
                </div>
                <div className="project-details">
                  <div className="project-title-line">
                    <span className="mono project-number">{project.number}</span>
                    <div>
                      <p className="project-type">{project.type}</p>
                      <h3>{project.name}</h3>
                    </div>
                    <span className="project-arrow"><ArrowUpRight size={20} /></span>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <div className="tag-list">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="project-disclaimer">
            Project visuals are illustrative; work was completed as part of
            professional and training projects.
          </p>
        </section>

        <section className="about-section" id="experience">
          <div className="section-shell about-layout">
            <div className="about-main">
              <SectionLabel number="03">CURRENT ROLE & EXPERIENCE</SectionLabel>
              <h2>Growing products<br />at <em>Infosys.</em></h2>
              <p className="about-intro">
                Senior Systems Engineer · React UI Developer
                <br />
                Infosys, Trivandrum · August 2022 — Present
              </p>
              <p className="about-body">
                I develop and maintain frontend modules for the RXO Connect
                customer portal, build reusable UI components, and connect
                product experiences to REST APIs. I work closely with backend,
                QA, and product teams in an Agile environment, and have also
                completed and documented messaging migration activities using
                .NET.
              </p>
              <div className="role-highlights">
                <span>Reusable React modules</span>
                <span>REST API integration</span>
                <span>Responsive customer portal</span>
              </div>
              <div className="award-note">
                <span className="award-star">✳</span>
                <span>
                  <b>Additional impact:</b> improved Jest unit-test coverage
                  from 22% to 87%. Recognized twice with an Infosys On-the-spot
                  Insta Award.
                </span>
              </div>
            </div>
            <div className="experience-panel">
              <span className="panel-kicker mono">CURRENT POSITION</span>
              <div className="timeline-item">
                <span className="timeline-dot" />
                <div>
                  <span className="mono timeline-date">AUGUST 2022 — PRESENT</span>
                  <h3>Infosys</h3>
                  <p>Trivandrum, India</p>
                  <span className="role-label">Senior Systems Engineer</span>
                  <span className="role-sub-label">React UI Developer</span>
                </div>
              </div>
              <div className="experience-focus">
                <span className="mono">FOCUS AREAS</span>
                <div>
                  <span>React UI development</span>
                  <span>Reusable components</span>
                  <span>API integration</span>
                  <span>Jest testing</span>
                </div>
              </div>
              <div className="panel-foot mono">PRODUCT · ENGINEERING · QUALITY</div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner section-shell">
            <SectionLabel number="04">LET’S CONNECT</SectionLabel>
            <p className="contact-kicker mono">HAVE A PROJECT IN MIND?</p>
            <h2>Let’s make<br /><em>something matter.</em></h2>
            <a className="contact-email" href="mailto:rizacherussola@gmail.com">
              rizacherussola@gmail.com <ArrowUpRight size={22} />
            </a>
            <a className="contact-phone" href="tel:+919562243951">
              +91 9562243951 <ArrowUpRight size={18} />
            </a>
            <div className="contact-links">
              <a href="https://www.linkedin.com/in/riza-mohammed-c-a7724224a" target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight size={15} />
              </a>
              <a href="mailto:rizacherussola@gmail.com">
                Email <ArrowUpRight size={15} />
              </a>
              <a href="./riza-mohammed-c-resume.pdf" download>
                Download resume <DownloadIcon />
              </a>
            </div>
            <p className="contact-location mono">TRIVANDRUM, INDIA · REACT FRONTEND DEVELOPER</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#top">
          <span className="wordmark-mark">R</span>
          <span>Riza Mohammed C.</span>
        </a>
        <span className="footer-note">Designed with care. Built with React.</span>
        <span className="mono footer-year">© 2026</span>
      </footer>
    </>
  );
}

export default App;
