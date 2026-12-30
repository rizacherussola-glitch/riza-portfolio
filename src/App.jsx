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
    title: "Languages",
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
    title: "Quality & tools",
    skills: ["Jest", "Git", "GitHub", "Azure Repos", "Copilot", "Cursor"],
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
          <a href="#about">About</a>
          <a href="#contact" className="nav-contact">
            Let’s talk <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-shell">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="availability-dot" />
              FRONTEND DEVELOPER <span className="eyebrow-divider">/</span>{" "}
              TRIVANDRUM, INDIA
            </p>
            <h1>
              Thoughtful
              <br />
              interfaces.
              <br />
              <span>Reliable</span> impact.
            </h1>
            <p className="hero-intro">
              I’m Riza — a React developer who turns complex product needs into
              responsive, dependable web experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <ArrowUpRight />
              </a>
              <a className="text-link" href="mailto:rizacherussola@gmail.com">
                Get in touch <ArrowUpRight size={15} />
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
                <span className="mono">RXO / CONNECT</span>
              </div>
              <div className="art-card-content">
                <div className="art-card-title">
                  <span className="art-icon">↗</span>
                  <span>
                    <b>Shipment overview</b>
                    <small>All systems operational</small>
                  </span>
                </div>
                <div className="art-metric">
                  <strong>87<span>%</span></strong>
                  <span className="art-metric-label">TEST COVERAGE</span>
                </div>
                <div className="art-chart" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="art-card-bottom">
                  <span>Reliability, by design</span>
                  <span className="art-status">+65%</span>
                </div>
              </div>
            </div>
            <div className="art-note note-one">
              <span className="note-symbol">✳</span>
              <span>Built for people<br />and products</span>
            </div>
            <div className="art-note note-two mono">React · UI · Quality</div>
            <span className="art-index mono">FIG. 01 — A BETTER EXPERIENCE</span>
          </div>

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" />
            <span className="mono">01 / 04</span>
          </div>
        </section>

        <section className="proof-strip" aria-label="Career highlights">
          <div className="proof-inner">
            <div><strong>4+</strong><span>years building for the web</span></div>
            <div><strong>87%</strong><span>unit test coverage achieved</span></div>
            <div><strong>2×</strong><span>Infosys Insta Award recipient</span></div>
            <div><strong>React</strong><span>my everyday toolkit</span></div>
          </div>
        </section>

        <section className="work-section section-shell" id="work">
          <SectionLabel number="01">SELECTED WORK</SectionLabel>
          <div className="section-heading-row">
            <h2>Building things<br />that work <em>beautifully.</em></h2>
            <p>
              Product-minded frontend development, from API-driven enterprise
              tools to responsive applications.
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

        <section className="about-section" id="about">
          <div className="section-shell about-layout">
            <div className="about-main">
              <SectionLabel number="02">A LITTLE ABOUT ME</SectionLabel>
              <h2>Engineering mindset.<br /><em>Human-first</em> interfaces.</h2>
              <p className="about-intro">
                My path into software started with a civil engineering degree
                and a love of solving practical problems. Today, I build
                frontend experiences that are useful, accessible, and made to
                last.
              </p>
              <p className="about-body">
                At Infosys, I work on the RXO Connect customer portal — building
                reusable React modules, integrating REST APIs, and partnering
                with backend, QA, and product teams. I care about the details
                that make an application feel dependable, from a clear loading
                state to a well-tested edge case.
              </p>
              <div className="award-note">
                <span className="award-star">✳</span>
                <span><b>Recognized twice</b> with an Infosys On-the-spot Insta
                  Award for project contributions and migration documentation.</span>
              </div>
            </div>
            <div className="experience-panel">
              <span className="panel-kicker mono">EXPERIENCE</span>
              <div className="timeline-item">
                <span className="timeline-dot" />
                <div>
                  <span className="mono timeline-date">AUG 2022 — PRESENT</span>
                  <h3>Senior Systems Engineer</h3>
                  <p>Infosys · Trivandrum</p>
                  <span className="role-label">React UI Developer</span>
                </div>
              </div>
              <div className="experience-metric">
                <span className="metric-before">22%</span>
                <span className="metric-arrow">→</span>
                <span className="metric-after">87%</span>
                <span className="metric-caption">UNIT TEST COVERAGE<br />IMPROVED WITH JEST</span>
              </div>
              <div className="panel-foot mono">CONSISTENCY IS A FEATURE.</div>
            </div>
          </div>
        </section>

        <section className="skills-section section-shell">
          <SectionLabel number="03">THE TOOLKIT</SectionLabel>
          <div className="skills-heading">
            <h2>Good work starts<br />with <em>good tools.</em></h2>
            <p>From component architecture to the last pixel and test.</p>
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
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner section-shell">
            <SectionLabel number="04">LET’S CONNECT</SectionLabel>
            <p className="contact-kicker mono">HAVE A PROJECT IN MIND?</p>
            <h2>Let’s make<br /><em>something matter.</em></h2>
            <a className="contact-email" href="mailto:rizacherussola@gmail.com">
              rizacherussola@gmail.com <ArrowUpRight size={22} />
            </a>
            <div className="contact-links">
              <a href="https://www.linkedin.com/in/riza-mohammed-c-a7724224a" target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight size={15} />
              </a>
              <a href="mailto:rizacherussola@gmail.com">
                Email <ArrowUpRight size={15} />
              </a>
            </div>
            <p className="contact-location mono">BASED IN TRIVANDRUM, INDIA · OPEN TO GOOD CONVERSATIONS</p>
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
