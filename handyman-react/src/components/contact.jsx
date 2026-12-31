import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiFetch } from "../config/api";
import { useAuth } from "../context/AuthContext";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  service: "",
  message: ""
};

const services = [
  "Carpentry",
  "Flooring",
  "Painting",
  "Electrical",
  "Remodeling",
  "Plumbing",
  "Cleaning",
  "Assembly",
  "Other"
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+]?[\d\s()-]{7,20}$/;

function Contact() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const companyPhone = import.meta.env.VITE_COMPANY_PHONE?.trim();
  const companyEmail = import.meta.env.VITE_COMPANY_EMAIL?.trim();
  const companyAddress = import.meta.env.VITE_COMPANY_ADDRESS?.trim();
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, "");
  const whatsappMessage = encodeURIComponent(
    "Hello, I would like to enquire about your handyman services."
  );

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.firstName.trim()) nextErrors.firstName = "First name is required";
    if (!form.lastName.trim()) nextErrors.lastName = "Last name is required";
    if (!form.email.trim()) {
      nextErrors.email = "Email address is required";
    } else if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address";
    }
    if (!form.phone.trim()) {
      nextErrors.phone = "Phone number is required";
    } else {
      const digits = form.phone.replace(/\D/g, "");
      if (!phonePattern.test(form.phone.trim()) || digits.length < 7 || digits.length > 15) {
        nextErrors.phone = "Enter a valid phone number";
      }
    }
    if (!form.service) nextErrors.service = "Please select a service";
    if (!form.message.trim()) {
      nextErrors.message = "Message is required";
    } else if (form.message.trim().length < 10) {
      nextErrors.message = "Message must be at least 10 characters";
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (status) setStatus(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        type: "error",
        message: "Please correct the highlighted fields."
      });
      return;
    }

    setLoading(true);
    setStatus(null);
    try {
      const data = await apiFetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(form)
      });

      if (data.emailSent) {
        setStatus({
          type: "success",
          message: `Thank you! Your enquiry (${data.enquiryId}) was sent successfully.`
        });
      } else {
        setStatus({
          type: "warning",
          message: `Your enquiry (${data.enquiryId}) was saved successfully, but email delivery is currently unavailable.`
        });
      }
      setForm(initialForm);
      setErrors({});
    } catch (error) {
      setStatus({
        type: "error",
        message: error.data?.message || error.message || "Your enquiry could not be submitted. Please try again."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <nav className="contact-navbar" aria-label="Main navigation">
        <Link to="/" className="contact-brand">
          <span className="contact-brand-icon">⌂</span>
          <span>Handyman <strong>Service</strong></span>
        </Link>
        <button
          type="button"
          className="contact-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="contact-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`}></i>
        </button>
        <div id="contact-navigation" className={`contact-nav-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact Us</Link>
          {isAuthenticated ? (
            <>
              <Link to="/account" onClick={() => setMenuOpen(false)}>
                {user?.name || "Account"}
              </Link>
              <button type="button" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/signup" onClick={() => setMenuOpen(false)}>Signup</Link>
            </>
          )}
        </div>
      </nav>

      <main className="contact-shell">
        <section className="contact-form-panel" aria-labelledby="contact-form-heading">
          <div className="contact-form-inner">
            <p className="contact-kicker">How can we help?</p>
            <h1 id="contact-form-heading">Let's Get in Touch</h1>
            <p className="contact-intro">
              Tell us what you need repaired or improved. Our team is ready to help.
            </p>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-field-row">
                <div className="contact-field">
                  <label htmlFor="firstName">First Name</label>
                  <input
                    id="firstName"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="First name"
                    aria-invalid={Boolean(errors.firstName)}
                    aria-describedby={errors.firstName ? "firstName-error" : undefined}
                  />
                  {errors.firstName && <span id="firstName-error" className="contact-error">{errors.firstName}</span>}
                </div>
                <div className="contact-field">
                  <label htmlFor="lastName">Last Name</label>
                  <input
                    id="lastName"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="Last name"
                    aria-invalid={Boolean(errors.lastName)}
                    aria-describedby={errors.lastName ? "lastName-error" : undefined}
                  />
                  {errors.lastName && <span id="lastName-error" className="contact-error">{errors.lastName}</span>}
                </div>
              </div>

              <div className="contact-field-row">
                <div className="contact-field">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && <span id="email-error" className="contact-error">{errors.email}</span>}
                </div>
                <div className="contact-field">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+1 234 567 890"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                  />
                  {errors.phone && <span id="phone-error" className="contact-error">{errors.phone}</span>}
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="service">Service</label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? "service-error" : undefined}
                >
                  <option value="">Select a service</option>
                  {services.map((service) => (
                    <option value={service} key={service}>{service}</option>
                  ))}
                </select>
                {errors.service && <span id="service-error" className="contact-error">{errors.service}</span>}
              </div>

              <div className="contact-field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Describe your project or repair..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && <span id="message-error" className="contact-error">{errors.message}</span>}
              </div>

              {status && (
                <div className={`contact-status ${status.type}`} role="status" aria-live="polite">
                  {status.message}
                </div>
              )}

              <button type="submit" className="contact-submit" disabled={loading}>
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </section>

        <aside className="contact-info-panel" aria-labelledby="contact-info-heading">
          <div className="contact-info-inner">
            <p className="contact-kicker light">Get answers directly</p>
            <h2 id="contact-info-heading">Contact Us</h2>
            <p className="contact-company-intro">
              We provide dependable handyman services for repairs, maintenance, and home improvements.
            </p>

            <div className="contact-info-cards">
              {companyPhone && (
                <a className="contact-info-card" href={`tel:${companyPhone.replace(/[^\d+]/g, "")}`}>
                  <span className="contact-info-icon"><i className="fa-solid fa-phone"></i></span>
                  <span>
                    <small>Phone</small>
                    <strong>{companyPhone}</strong>
                  </span>
                </a>
              )}
              {companyEmail && (
                <a className="contact-info-card" href={`mailto:${companyEmail}`}>
                  <span className="contact-info-icon"><i className="fa-solid fa-envelope"></i></span>
                  <span>
                    <small>Email</small>
                    <strong>{companyEmail}</strong>
                  </span>
                </a>
              )}
              {companyAddress && (
                <div className="contact-info-card">
                  <span className="contact-info-icon"><i className="fa-solid fa-location-dot"></i></span>
                  <span>
                    <small>Address</small>
                    <strong>{companyAddress}</strong>
                  </span>
                </div>
              )}
              {!companyPhone && !companyEmail && !companyAddress && (
                <div className="contact-info-card contact-info-unconfigured">
                  <span className="contact-info-icon"><i className="fa-solid fa-circle-info"></i></span>
                  <span>
                    <small>Company details</small>
                    <strong>Contact details are not configured yet.</strong>
                  </span>
                </div>
              )}
            </div>
          </div>
        </aside>
      </main>

      {whatsappNumber && (
        <a
          className="whatsapp-float"
          href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact us on WhatsApp"
          title="Chat on WhatsApp"
        >
          <i className="fa-brands fa-whatsapp"></i>
        </a>
      )}
    </div>
  );
}

export default Contact;
