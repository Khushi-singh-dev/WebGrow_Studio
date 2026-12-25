
import { useState } from "react";

import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  CheckCircle2,
  Send
} from "lucide-react";

import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));

    setSubmitted(false);
    setErrorMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSubmitted(false);
    setErrorMessage("");

    const name = formData.name.trim();
    const email = formData.email.trim();
    const company = formData.company.trim();
    const message = formData.message.trim();
    const allowedServices = [
      "Business Website",
      "E-commerce Website",
      "Landing Page",
      "Custom Web Application",
      "Other"
    ];

    if (
      name.length < 1 ||
      name.length > 100 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 254 ||
      company.length > 150 ||
      !allowedServices.includes(formData.service) ||
      message.length < 1 ||
      message.length > 2000
    ) {
      setErrorMessage("Please check your details and complete all required fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      const [{ db }, { collection, addDoc, serverTimestamp }] =
        await Promise.all([
          import("../firebase"),
          import("firebase/firestore")
        ]);

      await addDoc(collection(db, "enquiries"), {
        name,
        email,
        company,
        service: formData.service,
        message,
        createdAt: serverTimestamp(),
        status: "Pending"
      });

      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        company: "",
        service: "",
        message: ""
      });

    } catch (error) {
      console.error("Firebase Error:", error);

      setErrorMessage(
        "Something went wrong. Please try again."
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact section" id="contact">

      <div className="contact-container">

        {/* Contact Information */}

        <div className="contact-info">

          <span className="contact-tag">
            GET IN TOUCH
          </span>

          <h2>
            Build Your Next
            <span> Digital Project.</span>
          </h2>

          <p className="contact-description">
            Share your goals and requirements using the enquiry form.
            Email and phone contact details are also listed here.
          </p>

          <div className="contact-details">

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <Mail size={21} />
              </div>

              <div>
                <span>Email</span>
                <a href="mailto:khushisatishsingh211@gmail.com">
                  khushisatishsingh211@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <Phone size={21} />
              </div>

              <div>
                <span>Phone</span>
                <a href="tel:+919137677334">+91 91376 77334</a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <MapPin size={21} />
              </div>

              <div>
                <span>Location</span>
                <strong>Palghar, Maharashtra, India</strong>
              </div>
            </div>

          </div>

          <div className="contact-bottom-note">
            <div className="contact-note-icon">
              <ArrowUpRight size={20} />
            </div>

            <p>
              Every great project starts with a conversation.
            </p>
          </div>

        </div>

        {/* Contact Form */}

        <div className="contact-form-wrapper">

          <div className="contact-form-heading">
            <span>START A PROJECT</span>
            <h3>Share your project idea.</h3>
            <p>
              Submit your details to start a project conversation.
            </p>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <div className="contact-input-row">

              <div className="contact-field">
                <label htmlFor="contact-name">
                  Your Name *
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  maxLength={100}
                  autoComplete="name"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">
                  Email Address *
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  maxLength={254}
                  autoComplete="email"
                  required
                />
              </div>

            </div>

            <div className="contact-field">
              <label htmlFor="contact-company">
                Business / Company Name
              </label>

              <input
                id="contact-company"
                type="text"
                name="company"
                placeholder="Enter your business name"
                value={formData.company}
                onChange={handleChange}
                maxLength={150}
                autoComplete="organization"
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-service">
                What service do you need? *
              </label>

              <select
                id="contact-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Select a service
                </option>

                <option value="Business Website">
                  Business Website
                </option>

                <option value="E-commerce Website">
                  E-commerce Website
                </option>

                <option value="Landing Page">
                  Landing Page
                </option>

                <option value="Custom Web Application">
                  Custom Web Application
                </option>

                <option value="Other">
                  Other
                </option>
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">
                Project Details *
              </label>

              <textarea
                id="contact-message"
                name="message"
                placeholder="Describe your project, goals and requirements..."
                rows={5}
                value={formData.message}
                onChange={handleChange}
                maxLength={2000}
                required
              />
            </div>

            <button
              type="submit"
              className="contact-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                "Submitting..."
              ) : (
                <>
                  Send Enquiry
                  <Send size={17} />
                </>
              )}
            </button>

            {submitted && (
              <div className="contact-success-message" role="status">
                <CheckCircle2 size={19} />
                <span>
                  Your enquiry has been submitted successfully!
                </span>
              </div>
            )}

            {errorMessage && (
              <p className="contact-error-message" role="alert">
                {errorMessage}
              </p>
            )}

            <p className="contact-form-footer">
              Your project details will be handled with care.
            </p>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;
