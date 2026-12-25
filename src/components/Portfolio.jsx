
import {
  ExternalLink,
  Code2,
  Trophy,
  Globe,
  LayoutDashboard,
  ArrowUpRight
} from "lucide-react";

import "./Portfolio.css";

const projects = [
  {
    name: "RNPL Season 2",
    category: "Client Project",
    description:
      "Created a tournament landing page with the original poster, event details, ₹300 registration fee and 1 January 2027 deadline. Registration and payment run through an external system, with an admin dashboard for verification.",
    tech: ["React", "CSS", "Firebase", "Apps Script"],
    status: "Completed",
    statusClass: "completed",
    url: "https://rehmat-nagar-premier-league-season-2.vercel.app/",
    icon: Trophy,
    previewClass: "rnpl-preview",
    previewTitle: "RNPL",
    previewSubtitle: "TOURNAMENT LANDING PAGE",
    previewDescription: "Registration & payment details"
  },
  {
    name: "MahaTour",
    category: "College Competition",
    description:
      "A two-hour travel website project created for a college web-design competition.",
    tech: ["HTML", "CSS", "JavaScript"],
    status: "Completed",
    statusClass: "completed",
    url: "https://khushi-singh-dev.github.io/MahaTour/",
    icon: Globe,
    previewClass: "mahatour-preview",
    previewTitle: "MahaTour",
    previewSubtitle: "COLLEGE COMPETITION",
    previewDescription: "Tourism across Maharashtra"
  },
  {
    name: "My Portfolio",
    category: "Personal Portfolio",
    description:
      "A personal portfolio presenting Khushi Singh's profile, skills, projects and achievements.",
    tech: [],
    status: "Completed",
    statusClass: "completed",
    url: "https://myportfolio-six-zeta-87.vercel.app/",
    icon: Code2,
    previewClass: "webgrow-preview",
    previewTitle: "Khushi Singh",
    previewSubtitle: "FULL STACK DEVELOPER",
    previewDescription: "Skills, projects & achievements"
  },
  {
    name: "WebGrow Studio",
    category: "Agency Website",
    description:
      "The live WebGrow Studio website, presenting services and collecting project enquiries.",
    tech: ["React", "Vite", "CSS", "Firebase"],
    status: "Live",
    statusClass: "live",
    url: "https://web-grow-studio.vercel.app/",
    icon: LayoutDashboard,
    previewClass: "webgrow-preview",
    previewTitle: "WebGrow",
    previewSubtitle: "WEB DEVELOPMENT · PALGHAR",
    previewDescription: "Websites & digital solutions"
  }
];

function Portfolio() {
  return (
    <section className="portfolio section" id="portfolio">
      <div className="portfolio-container">

        {/* Section Heading */}
        <div className="portfolio-heading">
          <span className="portfolio-tag">SELECTED PROJECTS</span>

          <h2>
            Ideas Turned Into
            <br />
            <span>Digital Experiences.</span>
          </h2>

          <p>
            Selected client, competition, portfolio and studio projects
            by Khushi Singh, Full Stack Developer.
          </p>
        </div>

        {/* Projects */}
        <div className="portfolio-grid">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article className="project-card" key={project.name}>

                {/* Project Preview */}
                <div className={`project-preview ${project.previewClass}`}>
                  <div className="preview-browser">
                    <div className="preview-browser-top">
                      <div className="preview-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>

                      <span className="preview-address">Concept preview</span>

                      <ExternalLink size={13} />
                    </div>

                    <div className="preview-screen">
                      <div className="preview-brand">
                        <Icon size={18} />
                        <span>{project.previewTitle}</span>
                      </div>

                      <div className="preview-copy">
                        <span>{project.previewSubtitle}</span>
                        <h3>{project.previewDescription}</h3>
                        <div className="preview-action"></div>
                      </div>

                      <div className="preview-decoration">
                        <div></div>
                        <div></div>
                        <div></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div className="project-info">

                  <div className="project-meta">
                    <span className="project-category">
                      {project.category}
                    </span>

                    <span className={`project-status ${project.statusClass}`}>
                      {project.status}
                    </span>
                  </div>

                  <h3>{project.name}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  {project.tech.length > 0 && (
                    <div className="project-tech">
                      {project.tech.map((technology) => (
                        <span key={technology}>
                          <Code2 size={12} />
                          {technology}
                        </span>
                      ))}
                    </div>
                  )}

                  <a
                    href={project.url}
                    className="project-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Live Project
                    <ArrowUpRight size={17} />
                  </a>

                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="portfolio-bottom">
          <div>
            <span>HAVE AN IDEA?</span>
            <h3>Create something that works for your business.</h3>
            <p>
              Share your project details to discuss a practical solution.
            </p>
          </div>

          <a href="#contact" className="portfolio-cta">
            Start a Project
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Portfolio;
