import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';

function ParallaxPromo() {
  return (
    <section className="parallax">
      <div className="parallax-overlay" />
      <div className="container parallax-inner">
        <Reveal>
          <div className="parallax-content">
            <h2>Transform Your Home With Premium Comfort</h2>
            <p>Experience the finest mattresses, fabrics and interior comfort solutions.</p>
            <Link to="/products" className="btn btn-primary">
              Explore Products
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default ParallaxPromo;

