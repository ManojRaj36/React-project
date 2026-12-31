
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
function Home() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Mobile menu
  const [menuOpen, setMenuOpen] = useState(false);

  // Scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        } else {
          entry.target.classList.remove("show");
        }
      });
    });

    const elements = document.querySelectorAll(".reveal-left");

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Navbar */}
      <section className="nav-bar">

        <div className="logo">
          <h1>LOGO</h1>
        </div>

        <div className={`nav-links ${menuOpen ? "active" : ""}`} id="navLinks">
          <Link to="/" onClick={() => setMenuOpen(false)}>HOME</Link>
          <Link to="/about">ABOUT</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>CONTACT US</Link>
          {isAuthenticated ? (
            <>
              <Link to="/account" onClick={() => setMenuOpen(false)}>ACCOUNT</Link>
              <button type="button" className="nav-auth-button" onClick={handleLogout}>LOGOUT</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)}>LOGIN</Link>
              <Link to="/signup" onClick={() => setMenuOpen(false)}>SIGNUP</Link>
            </>
          )}
        </div>

        <button
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

      </section>


      {/* Hero Section */}
      <section className="hero-image reveal-left">
        <img
          src={`${import.meta.env.BASE_URL}images/pexels-benjaminlehman-11398216.jpg`}
          alt="banner"
        />
      </section>


      {/* Yellow Shape */}
      <div className="yellow-shape reveal-left"></div>


      {/* White Card */}
      <div className="white-card reveal-left">

        <h1>Handyman services</h1>

        <p>
          Sample text. Click to select the Text Element.
          We can do any type of work. Find what you are looking!
        </p>

        <button>CONTACT US</button>

      </div>


      {/* Our Services */}
      <div className="our-service reveal-left">

        <div className="contents reveal-left">

          <h1>Install & repair services</h1>

          <p>
            Our local experts in your neighborhood can be there
            as soon as same-day. Duis aute irure dolor in reprehenderit
          </p>

          <button>BOOK AN APPOINTMENT</button>

        </div>


        <div className="service-cards reveal-left">

          <h1>Our services</h1>

          <div className="services">

            {[
              { icon: "fa-hammer", name: "Carpentry" },
              { icon: "fa-layer-group", name: "Flooring" },
              { icon: "fa-paint-roller", name: "Painting" },
              { icon: "fa-plug", name: "Electrical" },
              { icon: "fa-house", name: "Remodeling" },
              { icon: "fa-faucet", name: "Plumbing" },
              { icon: "fa-broom", name: "Cleaning" },
              { icon: "fa-screwdriver-wrench", name: "Assembly" }
            ].map((service) => (

              <div className="cards reveal-left" key={service.name}>

                <div className="icon-circle">
                  <i className={`fa-solid ${service.icon}`}></i>
                </div>

                <h3>{service.name}</h3>

                <p>
                  Excepteur sint occaecat cupidatat non proident,
                  sunt in culpa qui officia deserunt
                </p>

                <a href="#">MORE</a>

              </div>

            ))}

          </div>

        </div>


        <div className="img-container reveal-left">

          <div className="image">
            <img src={`${import.meta.env.BASE_URL}images/img.png`} alt="Customer" />
          </div>

          <div className="texts">

            <p>
              Proin sed libero enim sed faucibus turpis.
              At imperdiet dui accumsan sit amet nulla facilisi
              morbi tempus. Ut sem nulla pharetra diam sit amet
              nisl. Enim nunc
            </p>

            <h2>Celia Almeda</h2>
            <br /><br />

            <p>
              Proin sed libero enim sed faucibus turpis.
              At imperdiet dui accumsan sit amet nulla facilisi
              morbi tempus. Ut sem nulla pharetra diam sit amet
              nisl. Enim nunc
            </p>

            <h2>Frank Kinney</h2>

          </div>

        </div>

      </div>


      {/* Next Hero */}
      <div className="next-hero reveal-left">

        <img src={`${import.meta.env.BASE_URL}images/1796725307678.png`} alt="Repair services" />

        <div className="texts">

          <h1>Repair & Access Services</h1>

          <p>
            Sample large text. Lorem ipsum dolor sit amet,
            consectetur adipiscing <br />
            elit nullam nunc justo sagittis suscipit ultrices.
          </p>

          <button>CONTACT US</button>

        </div>

      </div>


      {/* Get Free Estimate */}
      <div className="get-free reveal-left">

        <h1>
          Get a Free Estimate! <br />
          Ready to Start that Project?
        </h1>

        <span>
          Do your home and yourself a favor—update that interior,
          take care of needed <br />
          repairs, or complete a makeover with help from the home
          service professionals <br />
          at your local Mr. Handyman. We can help you with things like:
        </span>

        <div className="works">

          {[
            {
              title: "Kichen Repair",
              description: "Don’t live with an outdated or broken down kitchen. Our fast, effective kitchen repair services can help you create a kitchen you love to spend time in."
            },
            {
              title: "Toilet Repair",
              description: "A toilet that constantly runs is annoying, and it wastes water. Does your tub and sink gurgle whenever you flush the toilet? There is an easy fix, contact us today and let us diagnose and repair your toilet problems today."
            },
            {
              title: "Countertop Repair",
              description: "If your home’s countertops are starting to show their age—dated, dingy, chipped, or otherwise broken—you can count on us to give them the makeover they need."
            },
            {
              title: "Shower Head Repair",
              description: "If your showerhead is leaking, has low pressure or is just broken, give us a call. We'll get your shower working like new with repair or replacement."
            },
            {
              title: "Bathroom Repair",
              description: "Cracked tile? Drywall holes? Need a new vanity? We can help keep all the frequently used rooms in your home looking and working their best."
            },
            {
              title: "Faucet Repair",
              description: "Did you know that a dripping faucet could waste up to 200 gallons of water per month? If you have a faucet that’s leaking, don’t wait, give us a call."
            }
          ].map((work) => (

            <div className="worktype" key={work.title}>
              <h2>{work.title}</h2>
              <p>{work.description}</p>
            </div>

          ))}

        </div>

      </div>


      {/* Underline */}
      <div className="underline"></div>


      {/* Easy Booking */}
      <div className="container">

        <div className="easy-to-book reveal-left">

          <div className="texts">

            <h1>Easy to book</h1>

            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit,
              sed do eiusmod tempor incididunt ut labore et dolore magna
              aliqua.
            </p>

            <div className="logos">

              <img
                src={`${import.meta.env.BASE_URL}images/logos/IMG-20261208-WA0013.jpg`}
                alt="play store"
              />

              <img
                src={`${import.meta.env.BASE_URL}images/logos/IMG-20261208-WA0012.jpg`}
                alt="Apple"
              />

            </div>

          </div>

          <img
            src={`${import.meta.env.BASE_URL}images/pexels-fernanda-da-silva-lopes-2055473628-29379902.jpg`}
            alt="Booking"
          />

        </div>

      </div>


      {/* Contact */}
      <div className="contacts">

        <div className="platforms reveal-left">

          <h1>Email Us</h1>

          <p>
            Email us using our simple form and we'll respond
            within 10 working days.
          </p>

          <input type="email" placeholder="Enter your Email" />

          <div className="btn">
            <button>SUBMIT</button>
          </div>

        </div>


        <div className="platforms reveal-left">

          <img
            src={`${import.meta.env.BASE_URL}images/logos/vecteezy_whatsapp-logo-png-whatsapp-logo-transparent-png-whatsapp_23986631.png`}
            alt="whatsapp"
          />

          <h1>Whatsapp Support</h1>

          <p>
            Add us on WhatsApp & send queries for instant reply.
          </p>

          <div className="btn">
            <button>+12-345678-89090</button>
          </div>

        </div>


        <div className="platforms reveal-left" id="chatbox">

          <img
            src={`${import.meta.env.BASE_URL}images/logos/vecteezy_message-icon-conversation-message-notification_24481041.png`}
            alt="chat"
          />

          <h1>Live Chat</h1>

          <p>
            The fastest way to get in touch with an Expert
          </p>

          <div className="btn">
            <button>LIVE CHAT</button>
          </div>

        </div>

      </div>


      {/* Footer */}
      <div className="ending">

        <div className="texts">
          <p>Sample text. Click to select the Text Element.</p>
        </div>

        <div className="texts">
          <p>This site was created by Manoj</p>
        </div>

      </div>

    </>
  );
}

export default Home;
