import { Link } from 'react-router-dom';

function CategoryCard({ title, description, imageUrl, to }) {
  return (
    <Link className="category-card" to={to}>
      <div className="category-media">
        <img className="category-image" src={imageUrl} alt={title} loading="lazy" />
      </div>
      <div className="category-body">
        <h3>{title}</h3>
        <p>{description}</p>
        <span className="category-link">View Collection →</span>
      </div>
    </Link>
  );
}

export default CategoryCard;

