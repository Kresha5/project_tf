import { SITE, waLink } from '../data/site.js';

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const message = formData.get('message');

    const whatsappMessage = encodeURIComponent(
      `Inquiry from website:\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`
    );

    window.open(waLink(whatsappMessage), '_blank');
  };

  return (
    <section className="section">
      <div className="container contact-layout">
        <div>
          <p className="eyebrow">Contact</p>
          <h1>Visit Our Showroom or Send an Inquiry</h1>
          <p>
            We would be happy to help you choose the right mattress and interior products for your
            home. Visit us on Dhebar Road, Rajkot or send us a quick message.
          </p>

          <div className="contact-details">
            <div>
              <h3>Showroom Address</h3>
              <p>Dhebar Road, Rajkot, Gujarat</p>
            </div>
            <div>
              <h3>Call Us</h3>
              <p>
                <a href={`tel:${SITE.phone}`}>{SITE.phone}</a>
              </p>
            </div>
            <div>
              <h3>Email</h3>
              <p>
                <a href="mailto:tusharfoamleather@gmail.com">
                  tusharfoamleather@gmail.com
                </a>
              </p>
            </div>
            <div>
              <h3>WhatsApp</h3>
              <p>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat on WhatsApp
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <h2>Inquiry Form</h2>
          <p>Share a few details and we will get back to you.</p>
          <form onSubmit={handleSubmit} className="contact-form">
            <label>
              Name
              <input
                type="text"
                name="name"
                placeholder="Your full name"
                required
              />
            </label>
            <label>
              Phone
              <input
                type="tel"
                name="phone"
                placeholder="Your contact number"
                required
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows={4}
                placeholder="Tell us what you are looking for"
                required
              />
            </label>
            <button type="submit" className="btn btn-primary">
              Send via WhatsApp
            </button>
          </form>

          <a
            href={waLink()}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline full-width"
          >
            Open WhatsApp Chat
          </a>
        </div>
      </div>

      <div className="map-wrapper">
        <iframe
          title="Tushar Foam & Leather location"
          src="https://www.google.com/maps?q=Dhebar+Road+Rajkot+Gujarat&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

export default Contact;

