import ServiceCard from '../components/ServiceCard.jsx';

function Services() {
  return (
    <section className="section section-muted">
      <div className="container">
        <header className="section-header">
          <p className="eyebrow">Services</p>
          <h1>Thoughtful Services Around Every Purchase</h1>
          <p>
            Beyond products, we focus on guidance, delivery and support so that your experience
            feels effortless from showroom to home.
          </p>
        </header>

        <div className="grid-3">
          <ServiceCard
            title="Showroom Experience"
            description="A calm, spacious showroom on Dhebar Road where you can see, touch and compare products without rush."
          />
          <ServiceCard
            title="Product Guidance"
            description="One-to-one assistance to understand different mattress types, fabrics and finishes before you decide."
          />
          <ServiceCard
            title="Home Delivery"
            description="Coordinated delivery to your home in Rajkot, scheduled at convenient times with careful handling."
          />
          <ServiceCard
            title="Installation"
            description="Support with placement, basic assembly and installation where required, so everything is ready to use."
          />
          <ServiceCard
            title="After Sales Service"
            description="Help with warranty, comfort adjustments, fabric care and future upgrades when your needs change."
          />
          <ServiceCard
            title="Long-Term Relationship"
            description="We aim to be your trusted comfort partner for future rooms, renovations and recommendations."
          />
        </div>
      </div>
    </section>
  );
}

export default Services;

