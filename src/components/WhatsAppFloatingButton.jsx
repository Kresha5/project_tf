import { waLink } from '../data/site.js';

function WhatsAppFloatingButton() {
  const message = encodeURIComponent(
    'Hello, I would like to know more about your mattresses and interior products.'
  );
  const href = waLink(message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="whatsapp-floating"
      aria-label="Chat on WhatsApp"
    >
      <span className="wa-icon">✆</span>
    </a>
  );
}

export default WhatsAppFloatingButton;

