type BrandIconProps = {
  brand: 'behance' | 'youtube' | 'facebook'
}

export function BrandIcon({ brand }: BrandIconProps) {
  const gradientId = `contact-gold-${brand}`

  return (
    <svg
      className="contact-icon"
      viewBox="0 0 48 48"
      width="48"
      height="48"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c1a880" />
          <stop offset="42%" stopColor="#f3ebd8" />
          <stop offset="72%" stopColor="#e4d3b0" />
          <stop offset="100%" stopColor="#c1a880" />
        </linearGradient>
      </defs>
      {brand === 'behance' ? <BehanceMark fill={`url(#${gradientId})`} /> : null}
      {brand === 'youtube' ? <YouTubeMark fill={`url(#${gradientId})`} /> : null}
      {brand === 'facebook' ? <FacebookMark fill={`url(#${gradientId})`} /> : null}
    </svg>
  )
}

function BehanceMark({ fill }: { fill: string }) {
  return (
    <g fill={fill}>
      <path d="M6.2 12.4h11.1c4.7 0 7.6 2.3 7.6 6.1 0 2.4-1.2 4.2-3.3 5.1 2.8.8 4.4 2.9 4.4 5.8 0 4.3-3.3 6.8-8.5 6.8H6.2V12.4Zm5.3 4.2v5.1h5.2c1.9 0 3-.9 3-2.5s-1.1-2.6-3.1-2.6h-5.1Zm0 9v5.8h5.8c2.2 0 3.5-1.1 3.5-2.9s-1.3-2.9-3.6-2.9h-5.7Z" />
      <path d="M29.2 24.8c0-5.3 3.5-8.8 8.6-8.8 5 0 8.2 3.3 8.2 8.5v1.3H34.3c.3 2.6 1.9 4.1 4.3 4.1 1.8 0 3.1-.8 3.8-2.3h4.5c-.9 3.7-4 5.9-8.3 5.9-5.4 0-9.4-3.6-9.4-8.7Zm4.9-1.7h7.3c-.3-2.3-1.7-3.6-3.7-3.6-2.1 0-3.4 1.3-3.6 3.6Z" />
      <path d="M31.4 11.2h12.2v2.7H31.4z" />
    </g>
  )
}

function YouTubeMark({ fill }: { fill: string }) {
  return (
    <g>
      <path
        fill={fill}
        d="M42.6 15.1c-.5-1.9-2-3.4-3.9-3.9C35.4 10.4 24 10.4 24 10.4s-11.4 0-14.7.8c-1.9.5-3.4 2-3.9 3.9C4.6 18.4 4.6 24 4.6 24s0 5.6.8 8.9c.5 1.9 2 3.4 3.9 3.9 3.3.8 14.7.8 14.7.8s11.4 0 14.7-.8c1.9-.5 3.4-2 3.9-3.9.8-3.3.8-8.9.8-8.9s0-5.6-.8-8.9Z"
      />
      <path fill="#120f0d" d="M20.2 30.4V17.6L31.4 24 20.2 30.4Z" />
    </g>
  )
}

function FacebookMark({ fill }: { fill: string }) {
  return (
    <g>
      <path
        fill={fill}
        d="M24 4.5c-10.8 0-19.5 8.7-19.5 19.5 0 9.7 7.1 17.8 16.4 19.2v-13.6h-4.9V24h4.9v-3.3c0-4.9 2.9-7.6 7.4-7.6 2.1 0 4.4.4 4.4.4v4.8h-2.5c-2.4 0-3.2 1.5-3.2 3.1V24h5.4l-.9 5.6h-4.5v13.6C36.4 41.8 43.5 33.7 43.5 24 43.5 13.2 34.8 4.5 24 4.5Z"
      />
    </g>
  )
}
