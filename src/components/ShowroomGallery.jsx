import { useMemo, useState } from 'react';
import Reveal from './Reveal.jsx';


const GALLERY_IMAGES = [
  // Replace these with real showroom photos when available
  
  'https://images.pexels.com/photos/6032420/pexels-photo-6032420.jpeg?auto=compress&cs=tinysrgb&w=1400',
  'https://images.pexels.com/photos/6444257/pexels-photo-6444257.jpeg?auto=compress&cs=tinysrgb&w=1400',
  'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=1400',
  'https://images.pexels.com/photos/6587848/pexels-photo-6587848.jpeg?auto=compress&cs=tinysrgb&w=1400',
  'https://images.pexels.com/photos/6195132/pexels-photo-6195132.jpeg?auto=compress&cs=tinysrgb&w=1400',
  'https://images.pexels.com/photos/6587844/pexels-photo-6587844.jpeg?auto=compress&cs=tinysrgb&w=1400',
  'https://images.pexels.com/photos/5974063/pexels-photo-5974063.jpeg?auto=compress&cs=tinysrgb&w=1400'
];

function ShowroomGallery() {
  const images = useMemo(() => GALLERY_IMAGES, []);
  const [activeIdx, setActiveIdx] = useState(null);

  const activeSrc = typeof activeIdx === 'number' ? images[activeIdx] : null;

  return (
    <>
      <section className="section">
        <div className="container">
          <header className="section-header">
            <h2>Our Showroom Gallery</h2>
            <p>Mattress displays, fabric collections, curtain samples and premium finishes.</p>
          </header>

          <div className="gallery-grid">
            {images.map((src, idx) => (
              <Reveal key={src} delay={Math.min(idx * 0.03, 0.2)}>
                <button
                  type="button"
                  className="gallery-tile"
                  onClick={() => setActiveIdx(idx)}
                  aria-label="Open image"
                >
                  <img src={src} alt="Showroom gallery" loading="lazy" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {activeSrc && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image"
          onClick={() => setActiveIdx(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setActiveIdx(null)}
            aria-label="Close"
          >
            ✕
          </button>
          <img className="lightbox-image" src={activeSrc} alt="Showroom gallery large view" />
        </div>
      )}
    </>
  );
}

export default ShowroomGallery;

