import React, { useEffect, useState } from 'react';
import {
  FiArrowDown,
  FiArrowUpRight,
  FiCode,
  FiDatabase,
  FiGithub,
  FiLayers,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiServer,
  FiX,
} from 'react-icons/fi';
import Footer from './Footer';

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Selected work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
];

const experience = [
  {
    company: 'Vernost',
    role: 'Software Developer',
    date: 'Jan 2025 — Present',
    details: [
      'Managed hotel booking workflows across the hotel domain.',
      'Built a feedback section for the IndiGo client.',
      'Created a new IROPS (Irregular Operations) bookings panel.',
    ],
  },
  {
    company: 'AVN Business Solutions · Shipyaari',
    role: 'Software Developer',
    date: 'Mar 2024',
    details: [
      'Connected Shopify, Unicommerce and EasyEcom to streamline order and inventory workflows.',
      'Built courier-priority rules, communication preferences and shipment issue-resolution tools.',
      'Developed a Python label-generation service and automated alerts for affected shipments.',
    ],
  },
  {
    company: 'SlashRTC Software Services',
    role: 'Software Developer',
    date: 'Oct 2022 — Dec 2023',
    details: [
      'Designed and maintained 14+ Node.js microservices for a scalable contact-center platform.',
      'Delivered real-time WebSocket features and improved MongoDB and SQL data workflows.',
      'Introduced Redis caching and resolved security findings, including CSV injection and unsafe uploads.',
    ],
  },
];

const projects = [
  {
    number: '01',
    category: 'LOGISTICS · AUTOMATION',
    title: 'Shipment operations toolkit',
    description:
      'A collection of seller and admin workflows for courier selection, order communication and lost or damaged shipment resolution.',
    tags: ['Node.js', 'Rules engine', 'Python'],
    icon: <FiLayers aria-hidden="true" />,
  },
  {
    number: '02',
    category: 'BACKEND · MICROSERVICES',
    title: 'Event-driven contact center',
    description:
      'A modular contact-center backend with 14+ microservices, real-time collaboration and performance-focused data services.',
    tags: ['Microservices', 'WebSockets', 'Redis'],
    icon: <FiServer aria-hidden="true" />,
  },
  {
    number: '03',
    category: 'REAL-TIME · APPLICATION',
    title: 'Room-based chat',
    description:
      'A Socket.io chat application that connects participants in real time using dedicated room IDs.',
    tags: ['Socket.io', 'Node.js', 'Real-time'],
    icon: <FiCode aria-hidden="true" />,
  },
];

const skillGroups = [
  {
    title: 'Backend & architecture',
    icon: <FiServer aria-hidden="true" />,
    skills: ['Node.js', 'TypeScript', 'Microservices', 'MVC'],
  },
  {
    title: 'Real-time & messaging',
    icon: <FiCode aria-hidden="true" />,
    skills: ['WebSockets', 'Kafka', 'RabbitMQ'],
  },
  {
    title: 'Data & caching',
    icon: <FiDatabase aria-hidden="true" />,
    skills: ['MongoDB', 'MySQL', 'Redis', 'Elasticsearch'],
  },
  {
    title: 'Frontend & cloud',
    icon: <FiLayers aria-hidden="true" />,
    skills: [
      'React',
      'Redux',
      'AWS',
      'Docker',
      'Jenkins',
      'Git',
      'Linux',
    ],
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const sections = document.querySelectorAll('main section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (
      prefersReducedMotion ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return undefined;
    }

    const targets = document.querySelectorAll('.scroll-reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((target) => {
      target.classList.add('is-ready');
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio">
      <header className="site-header">
        <nav className="navigation page-width" aria-label="Main navigation">
          <a className="wordmark" href="#home" onClick={closeMenu}>
            VP<span>.</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
          <div className={`navigation-links${menuOpen ? ' is-open' : ''}`}>
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={activeSection === item.href.slice(1) ? 'is-active' : undefined}
                aria-current={activeSection === item.href.slice(1) ? 'location' : undefined}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
            <a
              className={`navigation-contact${activeSection === 'contact' ? ' is-active' : ''}`}
              href="#contact"
              aria-current={activeSection === 'contact' ? 'location' : undefined}
              onClick={closeMenu}
            >
              Get in touch <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero page-width" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> VIKASH PRASAD · SOFTWARE DEVELOPER</p>
            <h1>
              Scalable
              <br />
              backends.
              <br />
              <span>Real-time apps.</span>
            </h1>
            <p className="hero-intro">
              I’m Vikash Prasad, a software developer focused on Node.js
              microservices, real-time applications and logistics platforms.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Let’s connect <FiArrowUpRight aria-hidden="true" />
              </a>
              <a className="text-link" href="#experience">
                Explore my work <FiArrowDown aria-hidden="true" />
              </a>
            </div>
            <div className="hero-socials" aria-label="Social links">
              <a
                href="https://www.linkedin.com/in/vikash-prasad-706973250"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
              >
                <FiLinkedin />
              </a>
              <a
                href="https://github.com/vikashlp"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
              >
                <FiGithub />
              </a>
              <span className="social-divider" />
              <span className="hero-location">India · IST</span>
            </div>
          </div>

          <aside className="hero-card" aria-label="Professional highlights">
            <div className="card-orbit orbit-one" />
            <div className="card-orbit orbit-two" />
            <div className="hero-card-top">
              <span className="card-label">Engineering snapshot</span>
              <span className="card-mark">01 — 03</span>
            </div>
            <div className="hero-stat">
              <span className="stat-number">14<span>+</span></span>
              <div className="hero-stat-copy">
                <span className="stat-label">MICROSERVICES</span>
                <p>Designed and maintained for a contact-center platform.</p>
              </div>
            </div>
            <div className="card-rule" />
            <div className="capability-list">
              <div className="capability-item">
                <span>01</span>
                <div>
                  <strong>Event-driven backends</strong>
                  <p>Node.js · Kafka · RabbitMQ</p>
                </div>
              </div>
              <div className="capability-item">
                <span>02</span>
                <div>
                  <strong>Real-time experiences</strong>
                  <p>WebSockets · Socket.io</p>
                </div>
              </div>
              <div className="capability-item">
                <span>03</span>
                <div>
                  <strong>Commerce integrations</strong>
                  <p>Shopify · Unicommerce · EasyEcom</p>
                </div>
              </div>
            </div>
          </aside>
        </section>

        <section className="about section-pad" id="about">
          <div className="page-width about-grid">
            <p className="section-index">01 / ABOUT</p>
            <div className="about-content scroll-reveal">
              <h2>
                I build software that works <span>behind the scenes</span> —
                and holds up when it matters.
              </h2>
              <div className="about-lower">
                <p>
                  Experienced across backend and full-stack development, I focus
                  on scalable Node.js services, real-time features and practical
                  integrations. I care about clean architecture, useful
                  collaboration and solving the actual problem.
                </p>
                <div className="about-facts">
                  <div><span>Focus</span><strong>Backend systems</strong></div>
                  <div><span>Approach</span><strong>Practical &amp; reliable</strong></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="experience section-pad page-width" id="experience">
          <div className="section-heading">
            <p className="section-index">02 / EXPERIENCE</p>
            <h2>Where I’ve made<br /><span>an impact.</span></h2>
          </div>
          <div className="experience-list scroll-reveal">
            {experience.map((job) => (
              <article className="experience-item" key={job.company}>
                <div className="experience-meta">
                  <span className="experience-date">{job.date}</span>
                  <span className="experience-company">{job.company}</span>
                </div>
                <div className="experience-details">
                  <h3>{job.role}</h3>
                  <ul>
                    {job.details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                </div>
                <FiArrowUpRight className="experience-arrow" aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section className="work section-pad" id="work">
          <div className="page-width">
            <div className="section-heading work-heading">
              <p className="section-index">03 / SELECTED WORK</p>
              <h2>Built to solve<br /><span>real problems.</span></h2>
              <p className="heading-aside">
                A few examples of the systems and features I’ve worked on.
              </p>
            </div>
            <div className="project-grid scroll-reveal">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-topline">
                    <span>{project.number} / 03</span>
                    <span className="project-icon">{project.icon}</span>
                  </div>
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="skills section-pad page-width" id="skills">
          <div className="section-heading skills-heading">
            <p className="section-index">04 / TOOLKIT</p>
            <h2>Good tools.<br /><span>Better solutions.</span></h2>
          </div>
          <div className="skill-grid scroll-reveal">
            {skillGroups.map((group) => (
              <article className="skill-group" key={group.title}>
                <div className="skill-group-heading">
                  <span className="skill-icon">{group.icon}</span>
                  <h3>{group.title}</h3>
                </div>
                <div className="skill-tags">
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="education section-pad" id="education">
          <div className="page-width education-grid">
            <div className="section-heading">
              <p className="section-index">05 / EDUCATION</p>
              <h2>A strong<br /><span>foundation.</span></h2>
            </div>
            <div className="education-list scroll-reveal">
              <article>
                <span className="education-level">B.E. · INFORMATION TECHNOLOGY</span>
                <h3>ARMIET</h3>
                <p>6.61 CGPA</p>
              </article>
              <article>
                <span className="education-level">HIGHER SECONDARY · H.S.C.</span>
                <h3>L. D. Sonawane College</h3>
                <p>60.46%</p>
              </article>
              <article>
                <span className="education-level">SECONDARY · S.S.C.</span>
                <h3>Sri Vani Vidyashala High School</h3>
                <p>72.91%</p>
              </article>
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="page-width contact-inner scroll-reveal">
            <p className="section-index">06 / CONTACT</p>
            <h2>Have something<br />good in <span>mind?</span></h2>
            <p className="contact-copy">
              If you’re building something meaningful, I’d love to hear about it.
            </p>
            <a className="button button-light" href="mailto:prasadvikash6@gmail.com">
              <FiMail aria-hidden="true" /> prasadvikash6@gmail.com
              <FiArrowUpRight aria-hidden="true" />
            </a>
            <div className="contact-socials">
              <a href="https://www.linkedin.com/in/vikash-prasad-706973250" target="_blank" rel="noreferrer">
                LinkedIn <FiArrowUpRight aria-hidden="true" />
              </a>
              <a href="https://github.com/vikashlp" target="_blank" rel="noreferrer">
                GitHub <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
