import { Link } from 'react-router-dom';
import TestimonialCard from '../components/TestimonialCard.jsx';
import CategoryCard from '../components/CategoryCard.jsx';
import BrandsMarquee from '../components/BrandsMarquee.jsx';
import HeroSlider from '../components/HeroSlider.jsx';
import Reveal from '../components/Reveal.jsx';
import { CATEGORIES } from '../data/catalog.js';
import { waLink } from '../data/site.js';
import ParallaxPromo from '../components/ParallaxPromo.jsx';
import ShowroomGallery from '../components/ShowroomGallery.jsx';

function Home() {
  const heroImages = [
    'https://images.pexels.com/photos/6587848/pexels-photo-6587848.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'https://images.pexels.com/photos/6585754/pexels-photo-6585754.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'https://images.pexels.com/photos/6032420/pexels-photo-6032420.jpeg?auto=compress&cs=tinysrgb&w=1600'
  ];

  return (
    <>
      <section className="hero">
        <HeroSlider images={heroImages} intervalMs={3800} />
        <div className="hero-overlay hero-overlay-dark" />
        <div className="container hero-inner">
          <div className="hero-content hero-content-centered">
            <h1>Premium Comfort for Every Home</h1>
            <p className="hero-subtitle">
              Premium mattresses and interior comfort products—curated for calm, elegant homes and
              everyday wellbeing.
            </p>
            <div className="hero-actions hero-actions-centered">
              <Link to="/contact" className="btn btn-primary">
                Visit Showroom
              </Link>
              <a
                className="btn btn-whatsapp"
                href={waLink('Hello, I would like to know more about your products.')}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Inquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-column">
          <Reveal>
            <div>
            <h2>Comfort That Completes Your Home</h2>
            <p>
              At Tushar Foam &amp; Leather, we specialise in premium mattresses and interior
              comfort solutions that blend support, aesthetics and long-lasting quality. From
              everyday family use to luxurious master bedrooms, we help you choose what feels
              right for your lifestyle.
            </p>
            <p>
              Our newly expanded showroom on Dhebar Road, Rajkot, offers a calm, welcoming
              environment where you can experience products in person with guided assistance.
            </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="highlight-panel">
            <h3>Mattress Specialists in Rajkot</h3>
            <p>
              Explore a focused collection of trusted mattress brands, comfort levels and sizes —
              all curated to give you deeper sleep and better mornings.
            </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <header className="section-header">
            <h2>Featured Categories</h2>
            <p>Mattresses first, with carefully selected interior essentials around them.</p>
          </header>
          <div className="grid-3">
            {CATEGORIES.map((c, idx) => (
              <Reveal key={c.slug} delay={Math.min(idx * 0.04, 0.25)}>
                <CategoryCard
                  title={c.title}
                  description={c.description}
                  imageUrl={c.image}
                  to={`/products/${c.slug}`}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <header className="section-header">
            <h2>Why Choose Tushar Foam &amp; Leather</h2>
          </header>
          <div className="grid-5 benefits-grid">
            <div className="benefit-card">
              <span className="benefit-icon">✓</span>
              <h3>Premium Quality</h3>
              <p>Handpicked brands and materials that meet strict comfort and durability standards.</p>
            </div>
            <div className="benefit-card">
              <span className="benefit-icon">◎</span>
              <h3>Wide Variety</h3>
              <p>Multiple comfort levels, sizes and finishes to match every home and budget.</p>
            </div>
            <div className="benefit-card">
              <span className="benefit-icon">⇀</span>
              <h3>Home Delivery &amp; Installation</h3>
              <p>Professional delivery, placement and basic installation so you don&apos;t have to worry.</p>
            </div>
            <div className="benefit-card">
              <span className="benefit-icon">♥</span>
              <h3>After Sales Service</h3>
              <p>Support with warranty, comfort adjustments and product care guidance.</p>
            </div>
            <div className="benefit-card">
              <span className="benefit-icon">★</span>
              <h3>Trusted in Rajkot</h3>
              <p>A local showroom known for honest guidance and long-term customer relationships.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <header className="section-header">
            <h2>Trusted Brands We Offer</h2>
            <p>
              We partner with trusted mattress and fabric brands to ensure comfort, durability and
              premium quality.
            </p>
          </header>
          <Reveal>
            <BrandsMarquee />
          </Reveal>
        </div>
      </section>

      <ParallaxPromo />

      <ShowroomGallery />

      <section className="section section-muted">
        <div className="container">
          <header className="section-header">
            <h2>What Our Customers Say</h2>
          </header>
          <div className="grid-3">
            <Reveal>
              <TestimonialCard
                name="Patel Family"
                text="We upgraded to a new mattress from Tushar Foam & Leather and our sleep quality changed from the first week."
                detail="Master bedroom mattress"
              />
            </Reveal>
            <Reveal delay={0.06} y={22}>
              <TestimonialCard
                name="K. Shah"
                text="They patiently explained all options and helped us select the right comfort without overselling anything."
                detail="Mattress & pillows"
              />
            </Reveal>
            <Reveal delay={0.12} y={22}>
              <TestimonialCard
                name="R. Mehta"
                text="The showroom is neat, modern and easy to explore. Delivery and installation were on time and professional."
                detail="Curtains & sofa fabrics"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container cta-inner">
          <div>
            <h2>Ready to Refresh Your Home Comfort?</h2>
            <p>
              Visit our Dhebar Road showroom to experience mattresses, fabrics and interior comforts
              in person, or message us on WhatsApp for quick guidance.
            </p>
          </div>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-primary">
              Plan Your Visit
            </Link>
            <a
              className="btn btn-outline"
              href={waLink()}
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;

