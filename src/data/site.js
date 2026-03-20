export const SITE = {
  businessName: 'Tushar Foam & Leather',
  tagline: 'Comfort That Completes Your Home',
  location: 'Dhebar Road, Rajkot, Gujarat',
  email: 'tusharfoamleather@gmail.com',
  phone: '9023199160',
  whatsapp: '9023199160'
};

export function waLink(message) {
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${SITE.whatsapp}${text}`;
}

