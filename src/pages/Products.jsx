import CategoryCard from '../components/CategoryCard.jsx';
import Reveal from '../components/Reveal.jsx';
import { CATEGORIES } from '../data/catalog.js';

function Products() {
  return (
    <section className="section">
      <div className="container">
        <header className="section-header">
          <p className="eyebrow">Products</p>
          <h1>Browse Collections</h1>
          <p>
            Choose a category to view a dedicated collection with product options and WhatsApp inquiry.
          </p>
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
  );
}

export default Products;

