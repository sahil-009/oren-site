// Full-width photo strip with one short statement. Background images are abstract textures only (brand rule).
export default function PhotoBand({ image, eyebrow, children }) {
  return (
    <section className="photo-band photo-bg" style={{ '--photo': `url(/images/${image})` }}>
      <div className="container">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <span className="rule" aria-hidden="true" />
        <p className="band-text">{children}</p>
      </div>
    </section>
  )
}
