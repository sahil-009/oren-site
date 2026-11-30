// image: a file in public/images, e.g. "services.jpg". Missing files fall back to plain black.
export default function PageHeader({ eyebrow, title, subtitle, image }) {
  return (
    <section
      className={`page-header ${image ? 'photo-bg' : ''}`}
      style={image ? { '--photo': `url(/images/${image})` } : undefined}
    >
      <div className="container">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <span className="rule" aria-hidden="true" />
        <h1>{title}</h1>
        {subtitle && <p className="lead">{subtitle}</p>}
      </div>
    </section>
  )
}
