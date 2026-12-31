import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function About() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
    {/* Navbar */}
      <nav className="about-navbar">

        {/* LEFT SEARCH */}
        <div className="about-search">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input type="text" placeholder="Search..." />
        </div>

        {/* RIGHT TOGGLE */}
        <button
          className="about-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`}></i>
        </button>

      </nav>

      {/* OVERLAY */}
      <div
        className={`about-overlay ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(false)}
      ></div>

      {/* SIDE MENU */}
      <div className={`about-side-menu ${menuOpen ? "active" : ""}`}>

        <div className="about-menu-links">

          <Link to="/" onClick={() => setMenuOpen(false)}>
            HOME
          </Link>

          <Link to="/about" onClick={() => setMenuOpen(false)}>
            ABOUT
          </Link>

          <Link to="/#services" onClick={() => setMenuOpen(false)}>
            SERVICES
          </Link>

          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            CONTACT US
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/account" onClick={() => setMenuOpen(false)}>ACCOUNT</Link>
              <button type="button" className="about-auth-button" onClick={handleLogout}>
                LOGOUT
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)}>LOGIN</Link>
              <Link to="/signup" onClick={() => setMenuOpen(false)}>SIGNUP</Link>
            </>
          )}

        </div>

      </div>

      {/* Hero section */}
      <section className="about-hero">
  <div className="about-hero-content">
    <h1>Your Main Heading Goes Here</h1>
    <p>
      Your paragraph goes here. Add your description about the company
      or the services you provide.
    </p>
  </div>
</section>

{/* Info */}

<section className="about-info">
  <div className="about-info-text">
    <h2>ABOUT OUR COMPANY</h2>

    <h1>Your Trusted Home Repair Experts</h1>

    <p>
      We provide reliable and professional handyman services to make
      your home a better place. From small repairs to home improvements,
      our skilled team is ready to handle every task with care and
      attention to detail. We believe in quality workmanship,
      customer satisfaction, and making every repair simple and
      stress-free. Your home deserves the best care, and we are here
      to make that happen.
    </p>
  </div>

  <div className="about-info-image">
    <img src={`${import.meta.env.BASE_URL}images/handyman-about.png`} alt="Handyman repairing a cabinet" />
  </div>
</section>
<section className="about-services">

  <img
    src={`${import.meta.env.BASE_URL}images/services-banner.png`}
    alt="Handyman services including plumbing, electrical work, carpentry, painting and roofing"
    className="services-banner-image"
  />

  <div className="services-banner-content">
    <h2>OUR SERVICES</h2>

    <p>
      From plumbing to electrical, carpentry to painting – we cover
      all your home repair and maintenance needs with expertise.
    </p>
  </div>
<section className="about-company">

  <div className="company-left">

    {/* Experience image with React text */}
    <div className="company-experience">
      <img src={`${import.meta.env.BASE_URL}images/experience.jpg`} alt="Company experience" />

      <div className="experience-content">
        <h2>OUR EXPERIENCE</h2>
        <h1>10+ Years of Quality Service</h1>
      </div>
    </div>

    {/* Small image below */}
    <div className="company-tools">
      <img src={`${import.meta.env.BASE_URL}images/tools.jpg`} alt="Professional handyman tools" />
    </div>

  </div>

  {/* Centre employee image */}
  <div className="company-employee">
    <img src={`${import.meta.env.BASE_URL}images/employee.jpg`} alt="Professional handyman employee" />
  </div>

  {/* Right quality section */}
  <div className="company-quality">
    <img src={`${import.meta.env.BASE_URL}images/quality.jpg`} alt="Quality of work background" />

    <div className="quality-content">
      <h2>QUALITY OF WORK</h2>

      <p>
        Our skilled employees are committed to delivering reliable
        and high-quality home repair services. Every project receives
        careful attention, professional workmanship and a strong
        focus on customer satisfaction. We believe that quality
        work builds trust, and every customer deserves the best
        service from our team.
      </p>
    </div>
  </div>

</section>

<div className="company-button">
  <button>LEARN MORE</button>
</div>
</section>


<section className="about-features">

  <div className="feature-container">

    <div className="feature-box">
      <i className="fa-solid fa-screwdriver-wrench"></i>

      <h2>Expert Technicians</h2>

      <p>
        Skilled professionals for every repair and
        maintenance need. We deliver reliable solutions
        with care and expertise.
      </p>
    </div>

    <div className="feature-box">
      <i className="fa-regular fa-clock"></i>

      <h2>Reliable Service</h2>

      <p>
        On-time service and dependable solutions.
        We respect your time and make every repair
        simple and stress-free.
      </p>
    </div>

    <div className="feature-box">
      <i className="fa-solid fa-shield-halved"></i>

      <h2>Quality Work</h2>

      <p>
        Careful workmanship and complete customer
        satisfaction. Every project receives our
        full attention.
      </p>
    </div>

  </div>

</section>

<section className="about-gallery">

  <div className="gallery-heading">
    <h1>Our Work & Expertise</h1>

    <p>
      From everyday home repairs to complete maintenance solutions,
      our experienced team delivers reliable service and quality
      workmanship you can trust.
    </p>
  </div>

  <div className="gallery-image">
    <img
      src={`${import.meta.env.BASE_URL}images/handyman-gallery.png`}
      alt="Handyman services, professional worker and repair tools"
    />
  </div>

</section>

<section className="about-testimonial">

  <div className="testimonial-content">

    <div className="testimonial-quote">“</div>

    <p>
      Absolutely impressed with the service! The handyman arrived
      on time, fixed the issue professionally, and kept everything
      clean. Highly recommended for anyone who needs reliable
      home repairs.
    </p>

    <h2>- Happy Customer -</h2>

  </div>

</section>

<section className="about-feature-section">

  {/* LEFT IMAGE */}
  <div className="about-feature-image">
    <img
      src={`${import.meta.env.BASE_URL}images/handyman-feature.png`}
      alt="Professional handyman at work"
    />
  </div>

  {/* RIGHT TEXT */}
  <div className="about-feature-content">

    <h1>
      Professional Handyman Services And Quality Home Repairs
    </h1>

    <p>
      Our experienced team provides dependable home repair and
      maintenance services to make your everyday life easier.
      From plumbing and electrical work to carpentry and general
      maintenance, we approach every project with care and
      professionalism. We focus on delivering quality workmanship,
      reliable solutions and customer satisfaction. Whether you
      need a small repair or help with a bigger project, our skilled
      technicians are ready to help you keep your home in excellent
      condition.
    </p>

  </div>

</section>

<section className="about-expertise">

  {/* LEFT IMAGE */}
  <div className="expertise-image">
    <img
      src={`${import.meta.env.BASE_URL}images/handyman-expertise.png`}
      alt="Handyman repairing an air conditioner"
    />
  </div>

  {/* RIGHT CONTENT */}
  <div className="expertise-content">

    <div className="expertise-decoration"></div>

    <div className="expertise-text">

      <h3>OUR EXPERTISE</h3>

      <h1>
        Professional Repairs
        And Reliable Home Services
      </h1>

      <p>
        We believe every home deserves professional care and
        reliable maintenance. Our skilled technicians provide
        a wide range of services, including plumbing, electrical
        repairs, carpentry, painting and general home maintenance.
        We focus on understanding your needs and delivering
        dependable solutions with attention to every detail.
        From small repairs to major maintenance projects,
        our team is committed to quality workmanship and
        customer satisfaction.
      </p>

      <button className="expertise-button">
        LEARN MORE
      </button>

    </div>

  </div>

</section>

<footer className="about-footer">

  {/* TOP FOOTER */}
  <div className="footer-main">

    <p className="footer-description">
      Making your home better with reliable repairs,
      professional technicians and quality maintenance services.
    </p>

    <div className="footer-socials">

      <a href="#" aria-label="Facebook">
        <i className="fa-brands fa-facebook-f"></i>
      </a>

      <a href="#" aria-label="Twitter">
        <i className="fa-brands fa-twitter"></i>
      </a>

      <a href="#" aria-label="Instagram">
        <i className="fa-brands fa-instagram"></i>
      </a>

      <a href="#" aria-label="LinkedIn">
        <i className="fa-brands fa-linkedin-in"></i>
      </a>

    </div>

  </div>

  {/* BOTTOM FOOTER */}
  <div className="footer-bottom">

    <p>
      © 2026 Handyman Services. All Rights Reserved.
    </p>

  </div>

</footer>

    </>
  );
}

export default About;
