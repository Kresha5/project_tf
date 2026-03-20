function TestimonialCard({ name, text, detail }) {
  return (
    <article className="testimonial-card">
      <p className="testimonial-text">“{text}”</p>
      <div className="testimonial-footer">
        <span className="testimonial-name">{name}</span>
        {detail && <span className="testimonial-detail">{detail}</span>}
      </div>
    </article>
  );
}

export default TestimonialCard;

