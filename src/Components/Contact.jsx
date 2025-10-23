import React, { useState } from "react";
import "../styles/contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for reaching out! I’ll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact">
      <div className="contact-container container">
        <h2 className="section-title">
          Get in <span>Touch</span>
        </h2>
        <p className="contact-intro">
          Have a project, question, or just want to say hi? Feel free to reach out.
        </p>

        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info fade-up">
            <h3>Let’s Connect</h3>
            <p>
              You can send me a message through this form or contact me directly
              via social media. I’m always open to discussing new ideas or
              collaborations.
            </p>
            <ul className="contact-details">
              <li><strong>Email:</strong> venjiefundal38@gmail.com</li>
              <li><strong>Location:</strong> Philippines</li>
            </ul>
          </div>

          {/* Contact Form */}
          <form className="contact-form fade-up" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn-send">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
