import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Building2,
  Check,
  Clock3,
  FileText,
  Home as HomeIcon,
  Mail,
  MapPin,
  Menu,
  PhoneCall,
  Route,
  ShieldCheck,
  Snowflake,
  Sparkles,
  ThermometerSnowflake,
  X,
} from "lucide-react";

const contactEmail = "dispatch@urbansnowpatrol.ca";
const contactPhoneDisplay = "(647) 555-0148";
const contactPhoneLink = "+16475550148";
const heroImage =
  "https://images.unsplash.com/photo-1491002052546-bf38f186af56?auto=format&fit=crop&w=2200&q=88";
const crewImage =
  "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=1400&q=85";
const driveImage =
  "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=1600&q=85";

const services = [
  {
    number: "01",
    icon: HomeIcon,
    title: "Residential clearing",
    copy: "Driveways, walkways, steps, and entrances cleared with a simple service plan built around your property.",
  },
  {
    number: "02",
    icon: Building2,
    title: "Commercial properties",
    copy: "Snow clearing for storefronts, offices, small lots, and multi-unit properties across Toronto and the GTA.",
  },
  {
    number: "03",
    icon: ThermometerSnowflake,
    title: "Salting & de-icing",
    copy: "Targeted salting for high-traffic surfaces to help keep entrances, sidewalks, and parking areas safer.",
  },
];

const serviceDetails = [
  "Driveways and private lanes",
  "Sidewalks, steps, and entrances",
  "Commercial lots and storefronts",
  "Salting and ice-management visits",
  "One-time and seasonal service options",
];

const faqs = [
  {
    question: "Which areas do you serve?",
    answer:
      "Urban Snow Patrol serves Toronto and selected communities across the Greater Toronto Area. Enter your address in the quote request and we will confirm route availability.",
  },
  {
    question: "Do you offer one-time and seasonal snow removal?",
    answer:
      "Yes. One-time clearing may be available depending on route capacity, while seasonal plans are designed for customers who want recurring service throughout winter.",
  },
  {
    question: "Can you service commercial properties?",
    answer:
      "Yes. We quote storefronts, offices, small parking areas, multi-unit properties, sidewalks, and entrances based on the property size and service requirements.",
  },
  {
    question: "How do I get an accurate quote?",
    answer:
      "Send the property address, property type, required areas, and preferred service. Photos can be added when we reply. We confirm availability, scope, and pricing before scheduling work.",
  },
];

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#top" className="brand-lockup" aria-label="Urban Snow Patrol home">
      <img
        src="/favicon.svg"
        alt=""
        className="brand-mark"
        width="36"
        height="36"
      />
      {!compact && (
        <span className="brand-wordmark">
          URBAN <em>SNOW PATROL</em>
        </span>
      )}
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    propertyType: "Residential",
    service: "Snow removal quote",
  });

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const updateField = (field: keyof typeof form, value: string) => {
    setForm(current => ({ ...current, [field]: value }));
  };

  const submitQuote = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(`Snow removal quote — ${form.address}`);
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Phone: ${form.phone}`,
        `Property address: ${form.address}`,
        `Property type: ${form.propertyType}`,
        `Requested service: ${form.service}`,
        "",
        "Please confirm route availability and provide a quote.",
      ].join("\n")
    );

    setSubmitted(true);
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <div id="top" className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="top-rule" aria-hidden="true" />

      <header className="site-header">
        <div className="header-inner">
          <Logo />
          <nav
            id="primary-navigation"
            className={`main-nav ${menuOpen ? "is-open" : ""}`}
            aria-label="Primary navigation"
          >
            <a href="#services" onClick={() => setMenuOpen(false)}>
              Services
            </a>
            <a href="#coverage" onClick={() => setMenuOpen(false)}>
              Service area
            </a>
            <a href="#process" onClick={() => setMenuOpen(false)}>
              How it works
            </a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>
              FAQ
            </a>
            <a
              href="#quote"
              className="nav-cta"
              onClick={() => setMenuOpen(false)}
            >
              Get a quote <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </nav>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen(current => !current)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main id="main-content">
        <section className="hero-section" aria-labelledby="hero-title">
          <div
            className="hero-media"
            style={{ backgroundImage: `url(${heroImage})` }}
            aria-hidden="true"
          />
          <div className="hero-wash" aria-hidden="true" />
          <div className="container hero-content">
            <div className="hero-copy">
              <div className="utility-label light-label">
                <span className="label-dot" /> TORONTO &amp; GREATER TORONTO
                AREA
              </div>
              <h1 id="hero-title">Snow handled. Your day keeps moving.</h1>
              <p className="hero-lede">
                Reliable residential and commercial snow removal, sidewalk
                clearing, salting, and seasonal service across Toronto and the
                GTA.
              </p>
              <div className="hero-actions">
                <a className="button button-orange" href="#quote">
                  Request a quote <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a
                  className="text-link light-link"
                  href={`tel:${contactPhoneLink}`}
                >
                  Call dispatch <PhoneCall size={16} aria-hidden="true" />
                </a>
              </div>
              <div className="hero-footnote">
                <Clock3 size={14} aria-hidden="true" /> Route availability
                confirmed before scheduling
              </div>
            </div>

            <aside
              className="hero-brief-card"
              aria-label="Urban Snow Patrol service summary"
            >
              <div className="brief-card-top">
                <span>WINTER RESPONSE</span>
                <span>GTA / 24</span>
              </div>
              <div className="brief-card-line active">
                <span className="line-number">01</span>
                <strong>Snow clearing</strong>
                <span className="line-status">ready</span>
              </div>
              <div className="brief-card-line">
                <span className="line-number">02</span>
                <strong>Walkways</strong>
                <span className="line-status">covered</span>
              </div>
              <div className="brief-card-line">
                <span className="line-number">03</span>
                <strong>Salting</strong>
                <span className="line-status">available</span>
              </div>
              <div className="brief-card-line">
                <span className="line-number">04</span>
                <strong>Seasonal plans</strong>
                <span className="line-status">quote</span>
              </div>
              <div className="brief-card-footer">
                <Sparkles size={14} aria-hidden="true" /> Clear scope. Confirmed
                route. No guessing.
              </div>
            </aside>
          </div>
          <div className="hero-scroll-note" aria-hidden="true">
            <span>View services</span>
            <ArrowDownRight size={16} />
          </div>
        </section>

        <section className="signal-strip" aria-label="Service highlights">
          <div className="container signal-inner">
            <div className="signal-intro">
              <span className="utility-label">WINTER COVERAGE</span>
              <strong>
                Clear access.
                <br />
                Safer surfaces.
              </strong>
            </div>
            <div className="signal-item">
              <span className="signal-index">A /</span>
              <span>
                Residential
                <br />
                <b>driveways &amp; walks</b>
              </span>
            </div>
            <div className="signal-item">
              <span className="signal-index">B /</span>
              <span>
                Commercial
                <br />
                <b>lots &amp; entrances</b>
              </span>
            </div>
            <div className="signal-item">
              <span className="signal-index">C /</span>
              <span>
                Ice management
                <br />
                <b>salting &amp; de-icing</b>
              </span>
            </div>
          </div>
        </section>

        <section id="services" className="section section-paper why-section">
          <div className="container">
            <div className="section-heading-row dark-heading-row">
              <div>
                <div className="utility-label">
                  <span className="label-dot orange-dot" /> OUR SERVICES
                </div>
                <h2>Winter service built around your property.</h2>
              </div>
              <p className="heading-aside dark-aside">
                Tell us what needs to stay clear. We’ll confirm the right
                service and whether your address fits an active route.
              </p>
            </div>
            <div className="process-grid service-grid">
              {services.map(({ number, icon: Icon, title, copy }) => (
                <article className="process-card light-card" key={number}>
                  <div className="process-card-top">
                    <span>{number}</span>
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <a className="card-link" href="#quote">
                    Request this service{" "}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="image-break-section">
          <div className="container image-break-grid">
            <div className="image-frame image-frame-large">
              <img
                src={driveImage}
                alt="A freshly cleared suburban driveway in winter"
                loading="lazy"
                decoding="async"
              />
              <span className="image-caption">
                Ready for the first step outside.
              </span>
            </div>
            <div className="image-break-copy">
              <div className="utility-label light-label">
                <span className="label-dot" /> THE PATROL STANDARD
              </div>
              <blockquote>
                “Clear the route. Protect the entrance. Keep the property
                moving.”
              </blockquote>
              <div className="quote-rule" />
              <p>
                Every quote defines the property areas, requested service, and
                communication path before work is scheduled.
              </p>
            </div>
          </div>
        </section>

        <section id="process" className="section section-ink process-section">
          <div className="container">
            <div className="section-heading-row">
              <div>
                <div className="utility-label light-label">
                  <span className="label-dot" /> HOW IT WORKS
                </div>
                <h2>A direct route from snowfall to clear access.</h2>
              </div>
              <p className="heading-aside">
                Simple communication before the storm, during service, and when
                the property is ready.
              </p>
            </div>
            <div className="process-grid">
              {[
                [
                  "01",
                  FileText,
                  "Request your quote",
                  "Send the address, property type, and areas that need clearing.",
                ],
                [
                  "02",
                  Route,
                  "Confirm the route",
                  "We confirm service availability, scope, timing expectations, and pricing.",
                ],
                [
                  "03",
                  Snowflake,
                  "We clear the property",
                  "Your scheduled areas are serviced according to the confirmed plan.",
                ],
              ].map(([number, Icon, title, copy]) => {
                const ServiceIcon = Icon as typeof FileText;
                return (
                  <article className="process-card" key={number as string}>
                    <div className="process-card-top">
                      <span>{number as string}</span>
                      <ServiceIcon size={19} aria-hidden="true" />
                    </div>
                    <h3>{title as string}</h3>
                    <p>{copy as string}</p>
                    <div className="process-card-arrow" aria-hidden="true">
                      <ArrowUpRight size={17} />
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="route-line" aria-hidden="true">
              <span />
              <span />
              <span />
              <i />
            </div>
          </div>
        </section>

        <section id="coverage" className="section section-paper build-section">
          <div className="container build-grid">
            <div className="build-copy">
              <div className="utility-label">
                <span className="label-dot orange-dot" /> SERVICE COVERAGE
              </div>
              <h2>Toronto routes with selected GTA coverage.</h2>
              <p>
                Availability depends on the property location, required
                equipment, storm conditions, and current route capacity.
              </p>
              <div className="deliverables-list">
                {serviceDetails.map(item => (
                  <div className="deliverable" key={item}>
                    <span>
                      <Check size={14} aria-hidden="true" />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
              <a className="button button-ink" href="#quote">
                Check my address <MapPin size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="build-visual">
              <img
                src={crewImage}
                alt="Winter service equipment prepared for snow clearing"
                loading="lazy"
                decoding="async"
              />
              <div className="visual-note">
                <span className="visual-note-label">ROUTE NOTE / GTA</span>
                <strong>Your address comes first.</strong>
                <p>We confirm route availability before promising service.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section offer-section">
          <div className="container offer-layout">
            <div className="offer-intro">
              <div className="utility-label">
                <span className="label-dot orange-dot" /> ONE-TIME OR SEASONAL
              </div>
              <h2>Choose the coverage your winter needs.</h2>
              <p>
                Request a one-time clearing when route capacity allows, or ask
                about a recurring seasonal plan for more predictable coverage.
              </p>
              <div className="offer-annotation">
                <MapPin size={16} aria-hidden="true" />
                <span>Toronto and selected Greater Toronto Area routes.</span>
              </div>
              <div className="offer-annotation">
                <ShieldCheck size={16} aria-hidden="true" />
                <span>Scope and price confirmed before scheduling.</span>
              </div>
            </div>
            <div className="price-card">
              <div className="price-card-top">
                <span>GET STARTED / 01</span>
                <span className="price-badge">NO OBLIGATION</span>
              </div>
              <div className="quote-card-icon">
                <Snowflake size={34} aria-hidden="true" />
              </div>
              <h3 className="quote-card-title">Request a property quote</h3>
              <p className="price-description">
                Share your address and service needs. We’ll confirm whether your
                property fits an available route.
              </p>
              <ul>
                {[
                  "No payment through this website",
                  "Residential and commercial requests",
                  "One-time or seasonal options",
                  "Salting available by quote",
                ].map(item => (
                  <li key={item}>
                    <Check size={15} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <a className="button button-orange full-button" href="#quote">
                Start my quote <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <p className="price-footnote">
                Submitting a request does not confirm service.
              </p>
            </div>
          </div>
        </section>

        <section id="faq" className="section section-paper faq-section">
          <div className="container faq-layout">
            <div className="faq-heading">
              <div className="utility-label">
                <span className="label-dot orange-dot" /> BEFORE THE SNOW
              </div>
              <h2>Know what happens next.</h2>
              <p>
                Clear answers about routes, property types, service options, and
                quotes.
              </p>
            </div>
            <div className="faq-list">
              {faqs.map(({ question, answer }, index) => (
                <details key={question} open={index === 0}>
                  <summary>
                    {question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="quote" className="section section-ink brief-section">
          <div className="container brief-layout">
            <div className="brief-copy">
              <div className="utility-label light-label">
                <span className="label-dot" /> REQUEST A QUOTE
              </div>
              <h2>Tell us what needs to stay clear.</h2>
              <p>
                Send your property details and preferred service. We’ll reply to
                confirm route availability and the next step.
              </p>
              <div className="contact-notes">
                <div>
                  <PhoneCall size={16} aria-hidden="true" />
                  <span>
                    Call dispatch
                    <br />
                    <b>{contactPhoneDisplay}</b>
                  </span>
                </div>
                <div>
                  <Mail size={16} aria-hidden="true" />
                  <span>
                    Email dispatch
                    <br />
                    <b>{contactEmail}</b>
                  </span>
                </div>
              </div>
              <p className="placeholder-notice">
                Temporary demonstration contact details—replace before
                publishing.
              </p>
            </div>

            <form className="brief-form" onSubmit={submitQuote}>
              {!submitted ? (
                <>
                  <div className="form-heading">
                    <FileText size={17} aria-hidden="true" />
                    <span>PROPERTY QUOTE / 01</span>
                  </div>
                  <label>
                    Name
                    <input
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={event =>
                        updateField("name", event.target.value)
                      }
                      placeholder="Your name"
                    />
                  </label>
                  <label>
                    Email
                    <input
                      required
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={event =>
                        updateField("email", event.target.value)
                      }
                      placeholder="you@example.ca"
                    />
                  </label>
                  <label>
                    Phone
                    <input
                      required
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={event =>
                        updateField("phone", event.target.value)
                      }
                      placeholder="(416) 555-0100"
                    />
                  </label>
                  <label>
                    Property address
                    <input
                      required
                      autoComplete="street-address"
                      value={form.address}
                      onChange={event =>
                        updateField("address", event.target.value)
                      }
                      placeholder="Street address, city"
                    />
                  </label>
                  <label>
                    Property type
                    <select
                      value={form.propertyType}
                      onChange={event =>
                        updateField("propertyType", event.target.value)
                      }
                    >
                      <option>Residential</option>
                      <option>Commercial</option>
                      <option>Multi-unit property</option>
                    </select>
                  </label>
                  <label>
                    Service needed
                    <select
                      value={form.service}
                      onChange={event =>
                        updateField("service", event.target.value)
                      }
                    >
                      <option>Snow removal quote</option>
                      <option>Seasonal service quote</option>
                      <option>Salting and de-icing</option>
                      <option>Commercial property assessment</option>
                    </select>
                  </label>
                  <button
                    className="button button-orange full-button"
                    type="submit"
                  >
                    Prepare my quote email{" "}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </button>
                  <p className="form-note">
                    This opens your email app with the details pre-filled.
                    Nothing is stored on this website.
                  </p>
                </>
              ) : (
                <div className="success-state" role="status">
                  <div className="success-icon">
                    <Check size={22} aria-hidden="true" />
                  </div>
                  <div className="utility-label">EMAIL PREPARED</div>
                  <h3>Your quote request is ready.</h3>
                  <p>
                    Your email app should now be open. If it did not open, email{" "}
                    <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
                  </p>
                  <button
                    type="button"
                    className="text-link dark-link"
                    onClick={() => setSubmitted(false)}
                  >
                    Edit request <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <Logo compact />
          <div className="footer-meta">
            <span>TORONTO &amp; THE GTA</span>
            <span>© 2026 URBAN SNOW PATROL</span>
          </div>
          <a href={`tel:${contactPhoneLink}`} className="back-top">
            Call dispatch <PhoneCall size={15} aria-hidden="true" />
          </a>
        </div>
      </footer>

      <a className="mobile-sticky-cta" href={`tel:${contactPhoneLink}`}>
        <PhoneCall size={17} aria-hidden="true" /> Call snow dispatch
      </a>
    </div>
  );
}
