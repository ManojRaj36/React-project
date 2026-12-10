import { useState } from "react";
import "./style.css";

// Keep your existing images in the same folders/paths as in your HTML project.
// Move the Font Awesome CDN stylesheet link from the old HTML <head> into
// your React project's index.html <head>.

const services = [
  { icon: "fa-hammer", title: "Carpentry" },
  { icon: "fa-layer-group", title: "Flooring" },
  { icon: "fa-paint-roller", title: "Painting" },
  { icon: "fa-plug", title: "Electrical" },
  { icon: "fa-house", title: "Remodeling" },
  { icon: "fa-faucet", title: "Plumbing" },
  { icon: "fa-broom", title: "Cleaning" },
  { icon: "fa-screwdriver-wrench", title: "Assembly" },
];

const serviceDescription =
  "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt";

const workTypes = [
  {
    title: "Kichen Repair",
    description:
      "Don’t live with an outdated or broken down kitchen. Our fast, effective kitchen repair services can help you create a kitchen you love to spend time in.",
  },
  {
    title: "Toilet Repair",
    description:
      "A toilet that constantly runs is annoying, and it wastes water. Does your tub and sink gurgle whenever you flush the toilet? There is an easy fix, contact us today and let us diagnose and repair your toilet problems today.",
    className: "toilet-repair",
  },
  {
    title: "Countertop Repair",
    description:
      "If your home’s countertops are starting to show their age—dated, dingy, chipped, or otherwise broken—you can count on us to give them the makeover they need.",
  },
  {
    title: "Shower Head Repair",
    description:
      "If your showerhead is leaking, has low pressure or is just broken, give us a call. We'll get your shower working like new with repair or replacement.",
  },
  {
    title: "Bathroom Repair",
    description:
      "Cracked tile? Drywall holes? Need a new vanity? We can help keep all the frequently used rooms in your home looking and working their best.",
  },
  {
    title: "Faucet Repair",
    description:
      "Did you know that a dripping faucet could waste up to 200 gallons of water per month? If you have a faucet that’s leaking, don’t wait, give us a call.",
  },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className="nav-bar">
      <div className="logo">
        <h1>LOGO</h1>
      </div>

      <div className={`nav-links${menuOpen ? " active" : ""}`} id="navLinks">
        <a href="#">HOME</a>
        <a href="#">TEAM</a>
        <a href="#">ABOUT</a>
        <a href="#">LANDING</a>
      </div>

      <button
        className="menu-icon"
        id="menuBtn"
        type="button"
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        ☰
      </button>
    </section>
  );
}

function ServiceCard({ icon, title }) {
  return (
    <div className="cards">
      <div className="icon-circle">
        <i className={`fa-solid ${icon}`} />
      </div>
      <h3>{title}</h3>
      <p>{serviceDescription}</p>
      <a href="#">MORE</a>
    </div>
  );
}

function ServicesSection() {
  return (
    <div className="our-service">
      <div className="contents">
        <h1>Install &amp; repair services</h1>
        <p>
          Our local experts in your neighborhood can be there as soon as
          same-day. Duis aute irure dolor in reprehenderit
        </p>
        <button type="button">BOOK AN APPOINTMENT</button>
      </div>

      <div className="service-cards">
        <h1>Our services</h1>
        <div className="services">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
            />
          ))}
        </div>
      </div>

      <div className="img-container">
        <div className="image">
          <img src="./images/img.png" alt="" />
        </div>
        <div className="texts">
          <p>
            Proin sed libero enim sed faucibus turpis. At imperdiet dui
            accumsan sit amet nulla facilisi morbi tempus. Ut sem nulla
            pharetra diam sit amet nisl. Enim nunc
          </p>
          <h2>Celia Almeda</h2>
          <br />
          <br />

          <p>
            Proin sed libero enim sed faucibus turpis. At imperdiet dui
            accumsan sit amet nulla facilisi morbi tempus. Ut sem nulla
            pharetra diam sit amet nisl. Enim nunc
          </p>
          <h2>Frank Kinney</h2>
        </div>
      </div>
    </div>
  );
}

function EstimateSection() {
  return (
    <div className="get-free">
      <h1>
        Get a Free Estimate! <br /> Ready to Start that Project?
      </h1>
      <span>
        Do your home and yourself a favor—update that interior, take care of
        needed <br />
        repairs, or complete a makeover with help from the home service
        professionals <br />
        at your local Mr. Handyman. We can help you with things like:
      </span>

      <div className="works">
        {workTypes.map((work) => (
          <div
            className={`worktype${work.className ? ` ${work.className}` : ""}`}
            key={work.title}
          >
            <h2>{work.title}</h2>
            <p>{work.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function EasyToBookSection() {
  return (
    <>
      <div className="underline" />
      <div className="container">
        <div className="easy-to-book">
          <div className="texts">
            <h1>Easy to book</h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="logos">
              <img
                src="./images/logos/IMG-20261208-WA0013.jpg"
                alt="Play Store"
              />
              <img
                src="./images/logos/IMG-20261208-WA0012.jpg"
                alt="Apple"
              />
            </div>
          </div>
          <img
            src="./images/pexels-fernanda-da-silva-lopes-2055473628-29379902.jpg"
            alt=""
          />
        </div>
      </div>
    </>
  );
}

function ContactSection() {
  return (
    <div className="contacts">
      <div className="platforms">
        <h1>Email Us</h1>
        <p>
          Email us using our simple form and we'll respond within 10 working
          days.
        </p>
        <input type="email" placeholder="Enter your Email" />
        <button type="button">SUBMIT</button>
      </div>

      <div className="platforms">
        <img
          src="./images/logos/vecteezy_whatsapp-logo-png-whatsapp-logo-transparent-png-whatsapp_23986631.png"
          alt="WhatsApp"
        />
        <h1>Whatsapp Support</h1>
        <p>Add us on WhatsApp &amp; send queries for instant reply.</p>
        <button type="button">+12-345678-89090</button>
      </div>

      <div className="platforms" id="chatbox">
        <img
          src="./images/logos/vecteezy_message-icon-conversation-message-notification_24481041.png"
          alt="Chat"
        />
        <h1>Live Chat</h1>
        <p>The fastest way to get in touch with an Expert</p>
        <button type="button">LIVE CHAT</button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Navbar />

      <section className="hero-image">
        <img src="./images/pexels-benjaminlehman-11398216.jpg" alt="Banner" />
      </section>

      <div className="yellow-shape" />

      <div className="white-card">
        <h1>Handyman services</h1>
        <p>
          Sample text. Click to select the Text Element. We can do any type of
          work. Find what you are looking!
        </p>
        <button type="button">CONTACT US</button>
      </div>

      <ServicesSection />

      <div className="next-hero">
        <img src="./images/1796725307678.png" alt="" />
        <div className="texts">
          <h1>Repair &amp; Access Services</h1>
          <p>
            Sample large text. Lorem ipsum dolor sit amet, consectetur
            adipiscing <br />
            elit nullam nunc justo sagittis suscipit ultrices.
          </p>
          <button type="button">CONTACT US</button>
        </div>
      </div>

      <EstimateSection />
      <EasyToBookSection />
      <ContactSection />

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


