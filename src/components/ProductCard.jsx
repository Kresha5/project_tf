import { SITE, waLink } from '../data/site.js';

function ProductCard({
  title,
  description,
  imageAlt,
  imageUrl,
  badge,
  showInquiry = true
}) {
  return (
    <article className="product-card">
      <div className="product-media" aria-label={imageAlt}>
        {imageUrl ? (
          <img className="product-image" src={imageUrl} alt={imageAlt || title} loading="lazy" />
        ) : (
          <div className="product-image-placeholder" aria-label={imageAlt} />
        )}
      </div>
      {badge && <span className="product-badge">{badge}</span>}
      <div className="product-card-body">
        <h3>{title}</h3>
        <p>{description}</p>
        {showInquiry && (
          <button
            className="btn btn-outline"
            onClick={() => {
              window.open(
                waLink(`Hello, I am interested in ${title} at ${SITE.businessName}.`),
                '_blank'
              );
            }}
          >
            WhatsApp Inquiry
          </button>
        )}
      </div>
    </article>
  );
}

export default ProductCard;

