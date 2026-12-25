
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
    category: "Tournament Website",
    description:
      "A tournament website featuring player registration, payment reference submission and an owner admin dashboard.",
    tech: ["React", "CSS", "Firebase", "Apps Script"],
    status: "Completed",
    icon: Trophy,
    previewClass: "rnpl-preview",
    previewTitle: "RNPL",
    previewSubtitle: "SEASON 02",
    previewDescription: "The Game. The Passion. The League."
  },
  {
    name: "MahaTour",
    category: "Travel Website",
    description:
      "A travel-focused website created for a college web designing competition, featuring an engaging travel experience.",
    tech: ["HTML", "CSS", "JavaScript"],
    status: "Completed",
    icon: Globe,
    previewClass: "mahatour-preview",
    previewTitle: "MahaTour",
    previewSubtitle: "EXPLORE MAHARASHTRA",
    previewDescription: "Discover. Explore. Experience."
  },
  {
    name: "WebGrow Studio",
    category: "Agency Website",
    description:
      "Our digital agency website, designed to showcase services, projects and manage potential client enquiries.",
    tech: ["React", "Vite", "CSS", "Firebase"],
    status: "In Progress",
    icon: LayoutDashboard,
    previewClass: "webgrow-preview",
    previewTitle: "WebGrow",
    previewSubtitle: "DIGITAL SOLUTIONS",
    previewDescription: "Build Your Online Future."
  }
];

function Portfolio() {
  return (
    <section className="portfolio section" id="portfolio">
      <div className="portfolio-container">

        {/* Section Heading */}
        <div className="portfolio-heading">
          <span className="portfolio-tag">OUR WORK</span>

          <h2>
            Ideas Turned Into
            <br />
            <span>Digital Experiences.</span>
          </h2>

          <p>
            A selection of projects that showcase our approach
            to design, development and creating useful digital solutions.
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

                      <span className="preview-address">
                        {project.name.toLowerCase().replaceAll(" ", "")}.com
                      </span>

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

                    <span
                      className={`project-status ${
                        project.status === "Completed"
                          ? "completed"
                          : "in-progress"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3>{project.name}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-tech">
  {project.tech.map((technology) => (
    <span key={technology}>
      <Code2 size={12} />
      {technology}
    </span>
  ))}
</div>

                  <a href="#contact" className="project-link">
                    Discuss a Similar Project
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
            <h3>Let's create something amazing together.</h3>
            <p>
              Tell us about your project and let's bring your idea to life.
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
