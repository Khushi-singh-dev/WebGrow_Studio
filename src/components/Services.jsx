
import {
  Monitor,
  ShoppingCart,
  Layout,
  Code2,
  ArrowUpRight
} from "lucide-react";

import "./Services.css";

const services = [
  {
    number: "01",
    icon: Monitor,
    title: "Business Websites",
    description:
      "Build a strong digital presence with professional, modern websites that showcase your business and help customers discover your services.",
    features: ["Professional Design", "Mobile Responsive", "SEO Friendly"]
  },
  {
    number: "02",
    icon: ShoppingCart,
    title: "E-commerce Websites",
    description:
      "Showcase your products through an engaging online store designed to make browsing and shopping simple for your customers.",
    features: ["Product Showcase", "Shopping Experience", "Order Management"]
  },
  {
    number: "03",
    icon: Layout,
    title: "Landing Pages",
    description:
      "Make a powerful first impression with focused landing pages that communicate your offer and encourage visitors to take action.",
    features: ["Modern Layout", "Clear Call-to-Action", "Lead Generation"]
  },
  {
    number: "04",
    icon: Code2,
    title: "Custom Web Applications",
    description:
      "Turn your ideas into functional web applications, dashboards and digital tools built around your business requirements.",
    features: ["Custom Functionality", "Admin Dashboards", "Scalable Solutions"]
  }
];

function Services() {
  return (
    <section className="services section" id="services">
      <div className="services-container">

        {/* Section Heading */}
        <div className="section-heading">
          <span className="section-tag">SERVICES</span>

          <h2>
            Digital Solutions
            <br />
            That <span>Move You Forward.</span>
          </h2>

          <p>
            WebGrow Studio builds business websites, landing pages,
            online stores and custom digital solutions around each
            project's goals.
          </p>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.number}>
                <div className="service-card-top">
                  <div className="service-icon">
                    <Icon size={27} strokeWidth={1.9} />
                  </div>

                  <span className="service-number">
                    {service.number}
                  </span>
                </div>

                <h3>{service.title}</h3>

                <p className="service-description">
                  {service.description}
                </p>

                <ul className="service-features">
                  {service.features.map((feature) => (
                    <li key={feature}>
                      <span className="feature-check">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a href="#contact" className="service-link">
                  Discuss Your Project
                  <ArrowUpRight size={17} />
                </a>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="services-bottom">
          <div>
            <h3>Have a different project in mind?</h3>
            <p>
              Discuss your idea and find the right digital solution.
            </p>
          </div>

          <a href="#contact" className="services-cta">
            Contact WebGrow Studio
            <ArrowUpRight size={17} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Services;
