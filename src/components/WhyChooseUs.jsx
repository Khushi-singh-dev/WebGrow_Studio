
import {
  Smartphone,
  Zap,
  ShieldCheck,
  Headphones,
  ArrowUpRight
} from "lucide-react";

import "./WhyChooseUs.css";

const features = [
  {
    number: "01",
    icon: Smartphone,
    title: "Responsive Design",
    description:
      "Seamless website experiences across mobile, tablet and desktop devices."
  },
  {
    number: "02",
    icon: Zap,
    title: "Modern Technology",
    description:
      "Modern development tools and technologies to build practical digital solutions."
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Reliable Solutions",
    description:
      "Carefully developed and tested websites designed around your business needs."
  },
  {
    number: "04",
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Helpful assistance with website updates, improvements and maintenance."
  }
];

function WhyChooseUs() {
  return (
    <section className="why section" id="why-us">

      <div className="why-container">

        <div className="why-heading">

          <span className="why-tag">
            WHY WORK WITH US
          </span>

          <h2>
            What Makes Us
            <span> Different?</span>
          </h2>

          <p>
            We combine thoughtful design, modern technology
            and practical solutions to help bring your
            digital ideas to life.
          </p>

        </div>

        <div className="why-grid">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article className="why-card" key={feature.number}>

                <div className="why-card-top">
                  <div className="why-icon">
                    <Icon size={27} />
                  </div>

                  <span className="why-number">
                    {feature.number}
                  </span>
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <div className="why-card-line"></div>

              </article>
            );
          })}

        </div>

        <div className="why-bottom">

          <p>
            Ready to bring your next idea to life?
          </p>

          <a href="#contact">
            Let's Talk
            <ArrowUpRight size={18} />
          </a>

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;
