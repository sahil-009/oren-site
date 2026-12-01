// Thin line icons per the brand kit: 24px grid, 1.5px stroke, square line ends, never filled.
const paths = {
  truck: (
    <>
      <path d="M2.75 6.75h11.5v9.5H2.75z" />
      <path d="M14.25 10.25h4l3 3v3h-7" />
      <circle cx="6.5" cy="17.5" r="1.75" />
      <circle cx="17.5" cy="17.5" r="1.75" />
    </>
  ),
  ship: (
    <>
      <path d="M2.75 14.75h18.5l-2 5H4.75z" />
      <path d="M5.75 14.75v-5.5h12.5v5.5" />
      <path d="M12 3.75v5.5" />
    </>
  ),
  plane: (
    <>
      <path d="M12 2.75v18.5" />
      <path d="M2.75 13.25 12 8.75l9.25 4.5" />
      <path d="M8.75 20.25 12 18.25l3.25 2" />
    </>
  ),
  gauge: (
    <>
      <path d="M3.75 17.25a8.25 8.25 0 1 1 16.5 0" />
      <path d="M12 17.25l4.25-5" />
      <path d="M2.75 20.25h18.5" />
    </>
  ),
  drop: <path d="M12 2.75c3.6 4.3 6.25 7.9 6.25 11a6.25 6.25 0 0 1-12.5 0c0-3.1 2.65-6.7 6.25-11z" />,
  pipeline: (
    <>
      <path d="M2.75 8.75h7.5v6.5h-7.5" />
      <path d="M21.25 8.75h-7.5v6.5h7.5" />
      <path d="M10.25 12h3.5" />
      <path d="M6.5 4.75v4M17.5 4.75v4" />
    </>
  ),
  flask: (
    <>
      <path d="M9.25 2.75h5.5" />
      <path d="M10.25 2.75v6.5L4.75 19.5v1.75h14.5V19.5l-5.5-10.25V2.75" />
      <path d="M7.25 15.25h9.5" />
    </>
  ),
  crystal: (
    <>
      <path d="M12 2.75l7.25 4.5v9.5L12 21.25l-7.25-4.5v-9.5z" />
      <path d="M4.75 7.25 12 11.75l7.25-4.5M12 11.75v9.5" />
    </>
  ),
  sprout: (
    <>
      <path d="M12 21.25v-9" />
      <path d="M12 12.25c0-4 2.75-6.75 7.25-6.75 0 4-2.75 6.75-7.25 6.75z" />
      <path d="M12 15.25c0-3.25-2.25-5.5-6.25-5.5 0 3.25 2.25 5.5 6.25 5.5z" />
    </>
  ),
  anchor: (
    <>
      <circle cx="12" cy="5" r="2.25" />
      <path d="M12 7.25v14M8.25 10.75h7.5" />
      <path d="M4.25 13.25c0 4.4 3.5 8 7.75 8s7.75-3.6 7.75-8" />
    </>
  ),
  tank: (
    <>
      <path d="M4.75 6.25c0-1.9 3.25-3.5 7.25-3.5s7.25 1.6 7.25 3.5v13.5H4.75z" />
      <path d="M4.75 11.25h14.5M4.75 15.75h14.5" />
      <path d="M2.75 19.75h18.5" />
    </>
  ),
  document: (
    <>
      <path d="M5.75 2.75h8.5l4 4v14.5H5.75z" />
      <path d="M14.25 2.75v4h4" />
      <path d="M8.75 12.25h6.5M8.75 16.25h6.5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2.75l8.25 3v6c0 4.6-3.4 8.2-8.25 9.5-4.85-1.3-8.25-4.9-8.25-9.5v-6z" />
      <path d="M8.75 12l2.25 2.25 4.25-4.25" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9.25" />
      <path d="M12 6.75V12l3.5 2.25" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M3.75 20.25l1.3-4.2A8.25 8.25 0 1 1 8.1 19.2z" />
      <path d="M9 8.75c0 3.3 2.95 6.25 6.25 6.25l1-1.75-2.25-1-1 1c-1-.4-2-1.4-2.4-2.4l1-1-1-2.25z" />
    </>
  ),
}

export default function Icon({ name, size = 24, className = '' }) {
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}
