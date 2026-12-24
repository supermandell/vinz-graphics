import type { ReactNode } from 'react'

type FrameProps = {
  children: ReactNode
  className?: string
  as?: 'div' | 'article'
}

export function M8Motif({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1006 1074"
      width="1006"
      height="1074"
      aria-hidden="true"
      focusable="false"
    >
      <g transform="translate(-2 1075) scale(0.1 -0.1)" fill="currentColor">
        <path d="M10039 10705 c-36 -50 -666 -929 -849 -1185 -53 -74 -292 -407 -530 -740 -238 -333 -477 -666 -530 -740 -53 -74 -292 -407 -530 -740 -238 -333 -627 -875 -863 -1205 -236 -330 -434 -606 -441 -613 -11 -11 -14 172 -20 945 -4 527 -9 1046 -12 1153 -2 107 -4 386 -4 620 0 365 -2 422 -14 410 -8 -8 -135 -181 -282 -385 -309 -428 -457 -632 -684 -945 -90 -124 -274 -378 -410 -565 -135 -187 -419 -578 -630 -870 -211 -291 -436 -602 -500 -690 -64 -88 -276 -380 -471 -650 -586 -808 -1306 -1801 -1414 -1950 -55 -77 -214 -295 -351 -485 -138 -190 -524 -723 -858 -1185 -335 -462 -614 -846 -620 -854 -9 -12 -8 -13 4 -6 19 12 2462 1914 3445 2683 603 472 687 520 940 539 424 31 657 -333 495 -774 -88 -239 -327 -561 -608 -819 l-102 -94 82 0 c246 0 557 107 853 294 285 180 510 369 896 755 267 268 380 390 899 966 847 940 1092 1180 1460 1427 561 376 1169 501 1616 333 47 -18 66 -21 69 -12 3 7 4 1231 3 2722 l-3 2709 -36 -49z" />
        <path d="M8276 3063 c-987 -995 -1793 -1809 -1792 -1811 3 -2 2355 666 2403 683 11 4 105 -144 833 -1315 183 -294 339 -542 346 -550 12 -12 14 342 14 2393 0 1324 -2 2407 -4 2407 -3 0 -812 -813 -1800 -1807z" />
      </g>
    </svg>
  )
}

export function M8Flame({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 36"
      width="64"
      height="36"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M32 1.5c2.2 5.8 1.4 9.2-.4 12.6 3.6-2.2 6.2-6.4 6.6-11.2 3.4 4.6 5.8 8.8 5.4 13.6-.4 5.6-4.6 9.2-8.2 10.6 2.8.4 5.4-.4 7.4-2.2-1.2 4.6-5.2 7.6-10.8 7.6s-9.6-3-10.8-7.6c2 1.8 4.6 2.6 7.4 2.2-3.6-1.4-7.8-5-8.2-10.6-.4-4.8 2-9 5.4-13.6.4 4.8 3 9 6.6 11.2C30.6 10.7 29.8 7.3 32 1.5Z"
      />
    </svg>
  )
}

export function M8Crest({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 240 42"
      width="240"
      height="42"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M28 34 54 10h132l26 24H28Z"
      />
      <path
        fill="currentColor"
        d="M18 28c10-2 16-10 18-20 2 8 8 14 16 16-8 1-14 4-18 10-2-4-8-6-16-6Z"
      />
      <path
        fill="currentColor"
        d="M222 28c-10-2-16-10-18-20-2 8-8 14-16 16 8 1 14 4 18 10 2-4 8-6 16-6Z"
      />
      <path
        fill="#0d0b0a"
        d="M62 16h116l-8 12H70Z"
        opacity="0.28"
      />
    </svg>
  )
}

export function M8Frame({ children, className, as: Tag = 'div' }: FrameProps) {
  return (
    <Tag className={`m8-frame${className ? ` ${className}` : ''}`}>
      <span className="m8-crest" aria-hidden="true">
        <M8Crest />
      </span>
      <span className="m8-corner m8-corner-tl" aria-hidden="true" />
      <span className="m8-corner m8-corner-tr" aria-hidden="true" />
      <span className="m8-corner m8-corner-bl" aria-hidden="true" />
      <span className="m8-corner m8-corner-br" aria-hidden="true" />
      {children}
      <span className="m8-flame" aria-hidden="true">
        <M8Flame />
      </span>
    </Tag>
  )
}
