import Link from "next/link";
import Image from "next/image";
import ToolNameStream from "../components/tool-name-stream";
import MotionProjectCard from "../components/motion-project-card";
import ScrollExperience from "../components/scroll-experience";

const emailAddress = "suyashsingh.mit@gmail.com";
const mailtoUrl = `mailto:${emailAddress}`;
const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}`;

const projects = [
  {
    number: "01",
    category: "Cloud monitoring",
    title: "AWS Monitoring AI Agent",
    text: "A Python agent that checks EC2, S3 and CloudWatch, then uses a local Qwen model to summarize cost, health and security issues.",
    tech: ["Python", "Boto3", "AWS", "Ollama"],
  },
  {
    number: "02",
    category: "Infrastructure",
    title: "AWS Infrastructure with Terraform",
    text: "A multi-AZ AWS network with public and private subnets, routing, security groups, IAM policies and locked Terraform state.",
    tech: ["Terraform", "AWS", "HCL"],
  },
  {
    number: "03",
    category: "Automation",
    title: "Ansible Server Automation",
    text: "Playbooks for Ubuntu servers, Docker, Nginx, firewall rules, user access and CloudWatch alerts through SNS.",
    tech: ["Ansible", "Ubuntu", "Docker", "CloudWatch"],
  },
  {
    number: "04",
    category: "Container platform",
    title: "EaseSubmit v2",
    text: "A containerized document submission portal built with MERN, deployed on AWS EC2 behind Nginx.",
    tech: ["React", "Node.js", "MongoDB", "Docker"],
  },
];

const skills = [
  ["Cloud", "AWS, OCI, Vercel, Render, Supabase"],
  ["DevOps", "GitHub Actions, Terraform, Ansible, Docker, OpenShift"],
  ["Linux", "RHEL, Ubuntu, SSH, permissions, troubleshooting"],
  ["Web", "Nginx, Apache, SSL/TLS, DNS, UFW"],
  ["Code", "Python, Bash, SQL basics"],
];

export default function Home() {
  return (
    <main className="portfolio-shell" id="top">
      <ScrollExperience />
      <nav className="nav shell" aria-label="Primary navigation">
        <Link className="brand" href="#top">
          <span className="brand-mark">SS</span>
          <span className="brand-copy"><strong>Suyash Singh</strong><small>DEVOPS ENGINEER</small></span>
        </Link>
        <div className="nav-links">
          <Link href="#about">About</Link>
          <Link href="#experience">Experience</Link>
          <Link href="#projects">Projects</Link>
          <Link href="#credentials">Credentials</Link>
          <Link href="#contact">Contact</Link>
        </div>
        <div className="nav-social" aria-label="Social profiles">
          <a href="https://github.com/Suyashrsingh" target="_blank" rel="noreferrer" aria-label="GitHub">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.5 1.4-4.5-2.5-6.3-3m12.6 6v-3.5a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 18.7 7a4.3 4.3 0 0 0-.1-3.1S17.5 3.6 15 5.3a13.4 13.4 0 0 0-7 0C5.5 3.6 4.4 3.9 4.4 3.9A4.3 4.3 0 0 0 4.3 7a4.7 4.7 0 0 0-1.3 3.2c0 4.7 2.8 5.7 5.5 6a3 3 0 0 0-.8 2.3V22"/></svg>
          </a>
          <a href="https://www.linkedin.com/in/suyashsingh/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v11M4 4h.01M9 20v-6a5 5 0 0 1 10 0v6M9 9v11"/></svg>
          </a>
        </div>
        <details className="mobile-nav">
          <summary aria-label="Open navigation menu">Menu</summary>
          <div className="mobile-nav-links">
            <Link href="#about">About</Link>
            <Link href="#experience">Experience</Link>
            <Link href="#projects">Projects</Link>
            <Link href="#credentials">Credentials</Link>
            <Link href="#contact">Contact</Link>
          </div>
        </details>
        <a className="nav-contact" href={gmailComposeUrl} target="_blank" rel="noopener noreferrer">
          Get in touch <span>↗</span>
        </a>
      </nav>

      <section className="hero shell" id="hero">
        <div className="hero-copy">
          <h1>DevOps Engineer<br /><em>Cloud systems.</em></h1>
          <p className="lede">I automate infrastructure and releases using AWS, Linux, Terraform and CI/CD.</p>
          <div className="actions">
            <Link className="button primary" href="#projects">View my projects <b>↗</b></Link>
            <a className="button secondary" href="/SuyashSingh_Resume.pdf" download>Download resume <b>↓</b></a>
          </div>
          <div className="proof">
            <div><strong>9.50</strong><span>CGPA</span></div>
            <div><strong>RHCSA</strong><span>Red Hat certified</span></div>
            <div><strong>OCI</strong><span>Foundations certified</span></div>
          </div>
        </div>

        <div className="hero-stage" aria-label="Portrait with floating DevOps tool names">
          <ToolNameStream />
          <div className="portrait-glow" aria-hidden="true" />
          <div className="portrait-depth">
            <Image
              className="portrait-image"
              src="/suyash-singh-black.webp"
              alt="Portrait of Suyash Singh"
              width={1207}
              height={1303}
              sizes="(max-width: 760px) 100vw, (max-width: 1080px) 44vw, 580px"
              loading="eager"
            />
          </div>
        </div>
        <aside className="hero-rail" aria-label="Page sections">
          <a href="#hero" aria-label="Home"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9Z"/></svg></a>
          <a href="#about" aria-label="About"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg></a>
          <a href="#projects" aria-label="Projects"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg></a>
          <a href="#experience" aria-label="Experience"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5m8 14V5m8 14V5M2 19h20"/></svg></a>
          <a href="#contact" aria-label="Contact"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg></a>
        </aside>
      </section>

      <div className="stack-strip" aria-label="Technical skills">
        <div>
          <span>AWS</span><i /><span>TERRAFORM</span><i /><span>ANSIBLE</span><i /><span>DOCKER</span><i /><span>GITHUB ACTIONS</span><i /><span>LINUX</span><i /><span>NGINX</span><i /><span>CLOUDWATCH</span>
        </div>
      </div>

      <section className="section shell" id="about">
        <div className="section-title" data-reveal>
          <p className="eyebrow"><span>02</span> About</p>
          <h2>Cloud systems.<br /><em>Clear operations.</em></h2>
        </div>
        <div className="about-grid">
          <article className="glass profile-card" data-reveal>
            <p className="label">PROFILE</p>
            <p>I am a Computer Science Engineering student specializing in Cloud Computing and DevOps. I have experience with AWS, Linux, Terraform, Ansible, Docker and CI/CD. I focus on secure setup, repeatable automation and clear monitoring.</p>
            <p className="location"><b>⌖</b> Mumbai, Maharashtra, India</p>
          </article>
          <div className="skill-list" data-stagger>
            {skills.map(([title, detail], index) => (
              <div className="skill-row" key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{title}</strong>
                <p>{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell" id="experience">
        <div className="section-title" data-reveal>
          <p className="eyebrow"><span>03</span> Experience</p>
          <h2>Infrastructure<br /><em>and release work.</em></h2>
        </div>
        <div className="timeline">
          <article className="glass timeline-card" data-reveal>
            <div className="timeline-date"><strong>2026</strong><span>3 months</span></div>
            <div>
              <p className="label">HUNTRIFY PLATFORM · DEVOPS INTERN</p>
              <h3>Release engineering and CI/CD</h3>
              <ul>
                <li>Built GitHub Actions workflows for Vite builds, TypeScript checks, Prisma migrations and Jest tests.</li>
                <li>Automated staging and production releases across Vercel, Render, Supabase and MongoDB Atlas.</li>
                <li>Added uptime monitoring and production approval gates to the release workflow.</li>
              </ul>
            </div>
          </article>
          <article className="glass timeline-card" data-reveal>
            <div className="timeline-date"><strong>2024—25</strong><span>1.5 years</span></div>
            <div>
              <p className="label">GOVERNMENT DENTAL COLLEGE · WEBSITE SPECIALIST</p>
              <h3>Linux and website operations</h3>
              <ul>
                <li>Maintained live servers and configured Apache and Nginx for public websites.</li>
                <li>Configured UFW rules and reviewed server logs for routine health checks.</li>
                <li>Managed users, permissions, file systems and Git-based deployments.</li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="section shell" id="projects">
        <div className="section-title heading-row" data-reveal>
          <div>
            <p className="eyebrow"><span>04</span> Selected projects</p>
            <h2>Cloud and<br /><em>automation projects.</em></h2>
          </div>
          <a className="text-link" href="https://github.com/Suyashrsingh" target="_blank" rel="noreferrer">GitHub profile ↗</a>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <div className="project-frame" data-reveal key={project.title}>
              <MotionProjectCard className="glass project-card">
                <div className="project-head"><span>{project.number} / {project.category}</span><i /></div>
                <div className={`project-art art-${project.number}`} aria-hidden="true">
                  {project.number === "01" && (
                    <div className="monitor-visual">
                      <div className="visual-head"><span>CloudWatch</span><i /></div>
                      <div className="monitor-content">
                        <div className="signal-chart">
                          <svg viewBox="0 0 280 90" preserveAspectRatio="none">
                            <path className="chart-fill" d="M0 68 C24 68 23 48 48 52 S81 70 105 45 S144 52 166 32 S206 46 226 24 S258 35 280 10 V90 H0Z" />
                            <path className="chart-line" d="M0 68 C24 68 23 48 48 52 S81 70 105 45 S144 52 166 32 S206 46 226 24 S258 35 280 10" />
                          </svg>
                        </div>
                        <div className="signal-readout"><i /><i /><i /><i /></div>
                      </div>
                      <div className="monitor-foot"><span>EC2</span><span>S3</span><span>ALERTS</span></div>
                    </div>
                  )}
                  {project.number === "02" && (
                    <div className="infra-visual">
                      <div className="infra-title"><span>AWS NETWORK</span><b>VPC</b></div>
                      <div className="infra-subnets">
                        <div><span>PUBLIC SUBNET</span><i /><i /></div>
                        <div><span>PRIVATE SUBNET</span><i /><i /><i /></div>
                      </div>
                      <div className="infra-routes"><i /><i /><i /></div>
                    </div>
                  )}
                  {project.number === "03" && (
                    <div className="terminal-visual">
                      <div className="terminal-head"><span><i /><i /><i /></span><b>ANSIBLE PLAYBOOK</b></div>
                      <div className="terminal-body">
                        <p><i>$</i> ansible-playbook</p>
                        <p><b>TASK</b> configure web servers</p>
                        <p><span>OK</span> nginx configured</p>
                        <p><span>OK</span> monitoring enabled</p>
                      </div>
                    </div>
                  )}
                  {project.number === "04" && (
                    <div className="container-visual">
                      <div className="container-title"><span>DEPLOYMENT</span><b>DOCKER</b></div>
                      <div className="container-nodes"><i>WEB</i><i>API</i><i>DB</i></div>
                      <div className="container-link" />
                      <div className="container-target"><span>NGINX</span><b>EC2</b></div>
                    </div>
                  )}
                </div>
                <div className="project-copy">
                  <h3>{project.title}</h3>
                  <p>{project.text}</p>
                  <div className="tags">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
                </div>
              </MotionProjectCard>
            </div>
          ))}
        </div>
      </section>

      <section className="section shell" id="credentials">
        <div className="section-title" data-reveal>
          <p className="eyebrow"><span>05</span> Credentials and education</p>
          <h2>Training and<br /><em>education.</em></h2>
        </div>
        <div className="credential-grid">
          <article className="glass credential" data-reveal><span>01</span><div><p>RED HAT</p><h3>RHCSA</h3><small>Certified System Administrator</small></div></article>
          <article className="glass credential" data-reveal><span>02</span><div><p>ORACLE</p><h3>OCI Foundations Associate</h3><small>OCI 1Z0-1085-26 · Score 70%</small></div></article>
          <article className="glass credential" data-reveal><span>03</span><div><p>RED HAT</p><h3>DO188 & CCA</h3><small>OpenShift and container training · In progress</small></div></article>
        </div>
        <article className="glass education" data-reveal>
          <div><p className="label">EDUCATION</p><h3>B.Tech in Computer Science and Engineering</h3></div>
          <div><strong>9.50 / 10</strong><span>CGPA through 6th semester</span></div>
          <div><strong>Maharashtra Institute of Technology</strong><span>2023 — Present · Cloud Computing Honors</span></div>
        </article>
        <div className="leadership" data-stagger aria-label="Leadership">
          <article className="glass leadership-card">
            <span>01</span><strong>President</strong>
            <p>Computer Society of India student club · 300+ students</p>
          </article>
          <article className="glass leadership-card">
            <span>02</span><strong>Bridge Captain</strong>
            <p>Alumni Cell, CSE Department</p>
          </article>
          <article className="glass leadership-card">
            <span>03</span><strong>SIH Team Member</strong>
            <p>Smart India Hackathon · 2024 and 2025</p>
          </article>
        </div>
      </section>

      <section className="section shell" id="contact">
        <div className="glass contact-panel" data-reveal>
          <div>
            <p className="eyebrow"><span>06</span> Contact</p>
            <h2>Let’s talk<br /><em>about DevOps.</em></h2>
          </div>
          <div className="contact-side">
            <a className="button primary" href={gmailComposeUrl} target="_blank" rel="noopener noreferrer" aria-label="Compose an email in Gmail to Suyash Singh">Send an email <b>↗</b></a>
            <a className="contact-detail" href={mailtoUrl}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
              <span>{emailAddress}</span>
            </a>
            <a className="contact-detail" href="tel:+919890066495">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h3l2 5-2 2a14 14 0 0 0 4 4l2-2 5 2v3c0 1.1-.9 2-2 2C10 19 5 14 5 5c0-1.1.9-2 2-2Z" /></svg>
              <span>+91 9890066495</span>
            </a>
            <div className="socials">
              <a href="https://github.com/Suyashrsingh" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/suyashrsingh/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer shell">
        <Link className="brand" href="#top" aria-label="Suyash Singh, back to top"><span className="brand-mark">SS</span></Link>
        <p>© 2026 Suyash Singh</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
