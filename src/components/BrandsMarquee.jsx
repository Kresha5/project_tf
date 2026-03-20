const BRAND_LOGOS = [
  { label: 'Kurlon', kind: 'Mattress Brand' },
  { label: 'Sleep Guardian', kind: 'Mattress Brand' },
  { label: '9 Square', kind: 'Fabric Brand' },
  { label: 'Asian Paints', kind: 'Fabric Brand' },
  { label: 'Fabtouch', kind: 'Fabric Brand' },
  { label: 'Signature', kind: 'Fabric Brand' },
  { label: 'V&J', kind: 'Fabric Brand' },
  { label: 'Ddecor', kind: 'Fabric Brand' },
  { label: 'D3', kind: 'Fabric Brand' },
  { label: 'Nuhome', kind: 'Fabric Brand' }
];

function BrandsMarquee() {
  // Duplicate list for seamless loop
  const items = [...BRAND_LOGOS, ...BRAND_LOGOS];

  return (
    <div className="brands-marquee" aria-label="Trusted brands we offer">
      <div className="brands-track">
        {items.map((b, idx) => (
          <div key={`${b.label}-${idx}`} className="brand-pill" title={b.kind}>
            <span className="brand-pill-mark" aria-hidden="true" />
            <span className="brand-pill-text">{b.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BrandsMarquee;

