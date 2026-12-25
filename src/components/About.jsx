
import {
  Target,
  Lightbulb,
  Rocket,
  CheckCircle2,
  ArrowUpRight
} from "lucide-react";

import "./About.css";

const aboutItems = [
  {
    number: "01",
    icon: Target,
    title: "Mission",
    description:
      "To help businesses and individuals establish a strong online presence through thoughtful design and useful digital solutions."
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Vision",
    description:
      "To make modern web experiences more accessible by turning ideas into simple, engaging and practical digital products."
  },
  {
    number: "03",
    icon: Rocket,
    title: "Approach",
    description:
      "Projects focus on understanding requirements, creating user-friendly designs and building reliable web solutions."
  }
];

const highlights = [
  "Modern and user-friendly designs",
  "Responsive development for all devices",
  "Solutions built around your requirements"
];

function About() {
  return (
    <section className="about section" id="about">
      <div className="about-container">

        {/* Main About Content */}
        <div className="about-content">

          <div className="about-text">
            <span className="about-tag">
              ABOUT WEBGROW STUDIO
            </span>

            <h2>
              Turning Ideas Into
              <br />
              <span>Digital Experiences.</span>
            </h2>

            <p className="about-intro">
              WebGrow Studio is based in Palghar, Maharashtra.
              Khushi Singh, a Full Stack Developer, builds responsive
              websites and practical digital solutions for businesses.
            </p>

            <p className="about-description">
              WebGrow Studio offers responsive business websites,
              landing pages, e-commerce experiences and custom
              web applications aligned with each client's goals.
              Each project combines thoughtful design, practical
              functionality and reliable development.
            </p>

            {/* Highlights */}
            <div className="about-highlights">
              {highlights.map((highlight) => (
                <div className="about-highlight" key={highlight}>
                  <CheckCircle2 size={19} />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>

            <a href="#contact" className="about-cta">
              Start a Conversation
              <ArrowUpRight size={18} />
            </a>
          </div>

          {/* About Visual */}
          <div className="about-visual">
            <div className="about-visual-glow"></div>

            <div className="about-main-card">
              <div className="about-card-icon">
                <Rocket size={34} />
              </div>

              <span className="about-card-label">
                WEBGROW APPROACH
              </span>

              <h3>
                Good Ideas.
                <br />
                Thoughtful Design.
                <br />
                <span>Better Experiences.</span>
              </h3>

              <p>
                Building digital experiences with purpose,
                creativity and attention to detail.
              </p>

              <div className="about-card-line"></div>

              <div className="about-card-footer">
                <span>WEBGROW STUDIO</span>
                <Code2Icon />
              </div>
            </div>

            <div className="about-floating-note">
              <CheckCircle2 size={19} />
              <div>
                <strong>Built Around You</strong>
                <span>Your goals come first.</span>
              </div>
            </div>
          </div>

        </div>

        {/* Mission, Vision and Approach */}
        <div className="about-values">
          {aboutItems.map((item) => {
            const Icon = item.icon;

            return (
              <article className="about-value-card" key={item.number}>
                <div className="about-value-top">
                  <div className="about-value-icon">
                    <Icon size={25} />
                  </div>

                  <span>{item.number}</span>
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

function Code2Icon() {
  return (
    <span className="about-code-symbol">
      {"</>"}
    </span>
  );
}

export default About;
