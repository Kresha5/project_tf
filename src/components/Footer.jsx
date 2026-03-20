import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/catalog.js';
import logo from '../assets/tflogo.svg.png';
import { SITE, waLink } from '../data/site.js';

const SOCIAL = [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'Facebook', href: 'https://www.facebook.com/' },
  { label: 'WhatsApp', href: waLink() }
];

function Icon({ name }) {
  if (name === 'Instagram') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7.5 2.75h9A4.75 4.75 0 0 1 21.25 7.5v9A4.75 4.75 0 0 1 16.5 21.25h-9A4.75 4.75 0 0 1 2.75 16.5v-9A4.75 4.75 0 0 1 7.5 2.75Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M12 16.25A4.25 4.25 0 1 0 12 7.75a4.25 4.25 0 0 0 0 8.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M17.25 6.75h.01"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (name === 'Facebook') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M14 9h3V6h-3a4 4 0 0 0-4 4v3H7v3h3v6h3v-6h3l1-3h-4v-3a1 1 0 0 1 1-1Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.1 3.9A11.9 11.9 0 0 0 3.5 20.5l.2.2 3.6-1a11.8 11.8 0 0 0 5.5 1.4h.1A11.9 11.9 0 0 0 20.1 3.9Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M8.7 8.4c.2-.5.6-.6 1-.6h.7c.3 0 .6.2.7.5l.8 1.8c.1.3.1.6-.1.9l-.6.8c-.2.2-.2.5 0 .7 1 .9 2.1 1.7 3.4 2.2.2.1.5 0 .7-.2l.9-.5c.3-.2.6-.2.9 0l1.7 1c.3.2.4.5.4.8v.6c0 .4-.2.8-.6 1-1 .6-2.4.7-4.3-.1-3.2-1.3-5.8-3.8-7.2-7-.7-1.8-.6-3.2 0-4Z"
        fill="currentColor"
        opacity="0.8"
      />
    </svg>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <div className="footer-brand-row">
            <img className="footer-logo" src={logo} alt="Tushar Foam & Leather logo" />
            <div>
              <h3 className="footer-title">Tushar Foam &amp; Leather</h3>
              <p className="footer-muted">Comfort That Completes Your Home</p>
            </div>
          </div>
          <p className="footer-desc">
            Premium mattresses, sofa fabrics, curtains, wooden flooring and interior comfort
            products—curated for elegant modern homes in Rajkot.
          </p>
          <div className="footer-social">
            {SOCIAL.map((s) => (
              <a
                key={s.label}
                className="social-link"
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                title={s.label}
              >
                <Icon name={s.label} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/products">Products</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div className="footer-col">
          <h4>Product Categories</h4>
          <div className="footer-links">
            {CATEGORIES.map((c) => (
              <Link key={c.slug} to={`/products/${c.slug}`}>
                {c.title}
              </Link>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4>Contact Details</h4>
          <p className="footer-muted">{SITE.location}</p>
          <p className="footer-muted">
            Phone / WhatsApp: <a href={`tel:${SITE.phone}`}>{SITE.phone}</a>
          </p>
          <p className="footer-muted">
            Email: <a href="mailto:tusharfoamleather@gmail.com">tusharfoamleather@gmail.com</a>
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© 2026 Tushar Foam &amp; Leather. All rights reserved.</span>
          <span>Designed for college project &amp; real business use.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

