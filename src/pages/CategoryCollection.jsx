import { Link, useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import Reveal from '../components/Reveal.jsx';
import { CATEGORIES, PRODUCTS_BY_CATEGORY, getCategoryBySlug } from '../data/catalog.js';

function CategoryCollection() {
  const { categorySlug } = useParams();
  const category = getCategoryBySlug(categorySlug);
  const products = PRODUCTS_BY_CATEGORY[categorySlug] ?? [];

  if (!category) {
    return (
      <section className="section">
        <div className="container">
          <header className="section-header">
            <h1>Collection not found</h1>
            <p>Please choose a product category.</p>
          </header>
          <div className="grid-3">
            {CATEGORIES.map((c) => (
              <Link key={c.slug} className="btn btn-outline" to={`/products/${c.slug}`}>
                {c.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <header className="section-header">
          <p className="eyebrow">Collection</p>
          <h1>{category.title}</h1>
          <p>{category.description}</p>
        </header>

        <div className="grid-3">
          {products.map((p, idx) => (
            <Reveal key={p.name} delay={Math.min(idx * 0.04, 0.25)}>
              <ProductCard
                title={p.name}
                description={p.description}
                imageAlt={p.name}
                imageUrl={p.image}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategoryCollection;

