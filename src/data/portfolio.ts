/**
 * Single source of truth for editable portfolio content.
 *
 * Project copy, Behance links, and image paths live here.
 * Do not invent personal details or extra contact information in the UI.
 */

export type NavItem = {
  label: string
  href: string
}

export type ProjectCategory =
  | 'Esports Matchday & Results'
  | 'Esports Banners & Rosters'
  | 'Sports & Event Posters'
  | 'Photography'

export type ProjectImage = {
  src: string
  width: number
  height: number
}

export type Project = {
  id: string
  name: string
  category: ProjectCategory
  year: string
  tools: readonly string[]
  description: string
  objective: string
  behanceUrl: string
  cover: string
  images: readonly ProjectImage[]
}

export type ContactLink = {
  id: 'behance' | 'youtube' | 'facebook'
  label: string
  href: string
  display: string
}

export const portfolio = {
  brand: {
    displayName: 'Vinz',
    // Maltiner Display has no uppercase I glyph, so the visible mark uses lowercase l.
    wordmark: 'VlNZ',
    wordmarkLabel: 'VINZ',
    title: 'Social Media Graphic Designer',
    tool: 'Canva',
    experience: 'Beginner / Developing Designer',
  },

  nav: [
    { label: 'HOME', href: '#home' },
    { label: 'DESIGNS', href: '#work' },
    { label: 'ABOUT', href: '#about' },
    { label: 'PROCESS', href: '#process' },
    { label: 'TOOLS', href: '#tools' },
    { label: 'CONTACT', href: '#contact' },
  ] satisfies NavItem[],

  hero: {
    name: 'VlNZ',
    role: ['SOCIAL MEDIA', 'GRAPHIC DESIGNER'] as const,
    headline: 'Turning Ideas Into Visual Stories.',
    supporting:
      'I create engaging visual content for social media, combining creativity, thoughtful layouts, and modern design.',
    primaryCta: { label: 'VIEW MY DESIGNS', href: '#work' },
    secondaryCta: { label: 'LET’S CONNECT', href: '#contact' },
  },

  about: {
    heading: 'Creativity in Every Detail.',
    description:
      'I’m Vinz, an aspiring social media graphic designer who enjoys creating visual content and exploring creative possibilities through Canva. I’m passionate about developing my design skills, experimenting with layouts, and creating engaging digital experiences.',
  },

  process: {
    heading: 'My Design Process.',
    steps: [
      {
        name: 'Discover',
        detail: 'Understand the creative direction.',
      },
      {
        name: 'Plan',
        detail: 'Develop the visual concept.',
      },
      {
        name: 'Design',
        detail: 'Create graphics using Canva.',
      },
      {
        name: 'Refine',
        detail: 'Improve the composition and final details.',
      },
    ],
  },

  tools: {
    heading: 'Design Tools.',
    intro:
      'Tools and developing skills I am practicing as a beginner social media graphic designer.',
    items: [
      'Canva',
      'Creative Layout Design',
      'Typography',
      'Social Media Content Design',
    ],
  },

  work: {
    heading: 'Selected Designs.',
    intro:
      'Published esports graphics, event posters, and photography from Behance.',
    categories: [
      'Esports Matchday & Results',
      'Esports Banners & Rosters',
      'Sports & Event Posters',
      'Photography',
    ] satisfies ProjectCategory[],
    projects: [
      {
        id: "msc-ewc-2026",
        name: "MSC at EWC 2026 Inspired",
        category: "Esports Matchday & Results",
        year: "2026",
        tools: ["Canva", "Graphic Design"],
        description: "Esports social media graphics inspired by the MSC at Esports World Cup 2026 tournament, covering match announcements, schedules, results, player spotlights, and promotional restream visuals.",
        objective: "Create a cohesive dark-themed esports broadcast and social media graphic series for tournament restream coverage.",
        behanceUrl: "https://www.behance.net/gallery/253747007/MSC-at-EWC-2026-Inspired",
        cover: '/designs/msc-ewc-2026-01.webp',
        images: [
        { src: '/designs/msc-ewc-2026-01.webp', width: 1280, height: 1600 },
        { src: '/designs/msc-ewc-2026-02.webp', width: 1280, height: 1600 },
        { src: '/designs/msc-ewc-2026-03.webp', width: 1280, height: 1600 },
        { src: '/designs/msc-ewc-2026-04.webp', width: 1280, height: 1600 },
        { src: '/designs/msc-ewc-2026-05.webp', width: 1246, height: 229 },
        { src: '/designs/msc-ewc-2026-06.webp', width: 1600, height: 900 },
        { src: '/designs/msc-ewc-2026-07.webp', width: 1280, height: 1600 },
        { src: '/designs/msc-ewc-2026-08.webp', width: 1280, height: 1600 },
        { src: '/designs/msc-ewc-2026-09.webp', width: 1280, height: 1600 },
        { src: '/designs/msc-ewc-2026-10.webp', width: 1280, height: 720 },
        ],
      },
      {
        id: "mavc-sslg-signing-off",
        name: "MAVC SSLG Signing Off",
        category: "Sports & Event Posters",
        year: "2025",
        tools: ["Canva"],
        description: "Student council (SSLG) send-off poster featuring a portrait collage against a deep blue backdrop and bold gold typography.",
        objective: "Design a memorable farewell graphic celebrating the MAVC SSLG officers.",
        behanceUrl: "https://www.behance.net/gallery/247549323/MAVC-SSLG-SIGNING-OFF",
        cover: '/designs/mavc-sslg-signing-off-01.webp',
        images: [
        { src: '/designs/mavc-sslg-signing-off-01.webp', width: 1600, height: 800 },
        { src: '/designs/mavc-sslg-signing-off-02.webp', width: 1080, height: 1350 },
        ],
      },
      {
        id: "msc-ewc-2025",
        name: "MSC x EWC 2025 Inspired",
        category: "Esports Matchday & Results",
        year: "2025",
        tools: ["Lightroom", "PixelLab"],
        description: "Match result and thank-you social graphics inspired by MLBB MSC at EWC 2025, pairing team photography with bold color-blocked layouts.",
        objective: "Deliver high-impact tournament recap and thank-you visuals optimized for social feeds.",
        behanceUrl: "https://www.behance.net/gallery/231713855/MSC-x-EWC-2025-INSPIRED",
        cover: '/designs/msc-ewc-2025-01.webp',
        images: [
        { src: '/designs/msc-ewc-2025-01.webp', width: 1280, height: 1600 },
        { src: '/designs/msc-ewc-2025-02.webp', width: 1280, height: 1600 },
        { src: '/designs/msc-ewc-2025-03.webp', width: 1280, height: 1600 },
        { src: '/designs/msc-ewc-2025-04.webp', width: 1280, height: 1600 },
        { src: '/designs/msc-ewc-2025-05.webp', width: 1280, height: 1600 },
        ],
      },
      {
        id: "pacquiao-vs-barrios",
        name: "Pacquiao vs Barrios",
        category: "Sports & Event Posters",
        year: "2025",
        tools: ["Graphic Design"],
        description: "Boxing fight-result poster featuring a bold FINAL BELL headline, fighter portrait, and official scorecard breakdown.",
        objective: "Present a dramatic post-fight result poster with clear scorecard hierarchy.",
        behanceUrl: "https://www.behance.net/gallery/230747363/PACQUIAO-vs-BARRIOS",
        cover: '/designs/pacquiao-vs-barrios-01.webp',
        images: [
        { src: '/designs/pacquiao-vs-barrios-01.webp', width: 1279, height: 1600 },
        ],
      },
      {
        id: "mpl-ph-s15-minimalist",
        name: "MPL PH S15 — Minimalist Graphics",
        category: "Esports Matchday & Results",
        year: "2025",
        tools: ["PixelLab"],
        description: "Clean, white minimalist MLBB MPL PH Season 15 game-day matchup graphics showcasing player cutouts and crisp typographic spacing.",
        objective: "Explore a bright, minimalist editorial direction for esports matchup cards.",
        behanceUrl: "https://www.behance.net/gallery/225878295/MPL-PH-S15-GRAPHICS-MINIMALIST",
        cover: '/designs/mpl-ph-s15-minimalist-01.webp',
        images: [
        { src: '/designs/mpl-ph-s15-minimalist-01.webp', width: 1280, height: 1600 },
        { src: '/designs/mpl-ph-s15-minimalist-02.webp', width: 1280, height: 1600 },
        { src: '/designs/mpl-ph-s15-minimalist-03.webp', width: 1280, height: 1600 },
        { src: '/designs/mpl-ph-s15-minimalist-04.webp', width: 1280, height: 1600 },
        ],
      },
      {
        id: "mpl-ph-s14-game-day",
        name: "MPL PH S14 | Game Day Graphics",
        category: "Esports Matchday & Results",
        year: "2024",
        tools: ["Graphic Design"],
        description: "TODAY'S MATCH schedule graphics for MPL PH Season 14 combining player photography, team logos, and clear match-time callouts.",
        objective: "Build fast-reading daily match schedule graphics for esports fans.",
        behanceUrl: "https://www.behance.net/gallery/225879425/MPL-PH-S14-GAME-DAY-GRAPHICS",
        cover: '/designs/mpl-ph-s14-game-day-01.webp',
        images: [
        { src: '/designs/mpl-ph-s14-game-day-01.webp', width: 1280, height: 1600 },
        { src: '/designs/mpl-ph-s14-game-day-02.webp', width: 1280, height: 1600 },
        { src: '/designs/mpl-ph-s14-game-day-03.webp', width: 1280, height: 1600 },
        ],
      },
      {
        id: "mavc-mlbb-intrams",
        name: "2024–2025 | MAVC MLBB Intrams",
        category: "Sports & Event Posters",
        year: "2025",
        tools: ["Graphic Design"],
        description: "School intramural Mobile Legends tournament match-result graphics featuring high-contrast yellow and grey score blocks.",
        objective: "Give campus esports intramurals a pro-style scoreboard presentation.",
        behanceUrl: "https://www.behance.net/gallery/225879717/2024-2025-MAVC-MLBB-INTRAMS",
        cover: '/designs/mavc-mlbb-intrams-01.webp',
        images: [
        { src: '/designs/mavc-mlbb-intrams-01.webp', width: 1600, height: 1600 },
        { src: '/designs/mavc-mlbb-intrams-02.webp', width: 1280, height: 1600 },
        ],
      },
      {
        id: "mavc-basketball-intrams",
        name: "2023–2024 | MAVC Basketball Intrams",
        category: "Sports & Event Posters",
        year: "2024",
        tools: ["Canon", "PixelLab", "Lightroom"],
        description: "Basketball intramural match-result and Player of the Game graphics built from live event photography.",
        objective: "Combine on-court photography with bold sports graphics for campus game recaps.",
        behanceUrl: "https://www.behance.net/gallery/225889629/2023-2024-MAVC-BASKETBALL-INTRAMS",
        cover: '/designs/mavc-basketball-intrams-01.webp',
        images: [
        { src: '/designs/mavc-basketball-intrams-01.webp', width: 1280, height: 1600 },
        { src: '/designs/mavc-basketball-intrams-02.webp', width: 1280, height: 1600 },
        { src: '/designs/mavc-basketball-intrams-03.webp', width: 1280, height: 1600 },
        { src: '/designs/mavc-basketball-intrams-04.webp', width: 1280, height: 1600 },
        { src: '/designs/mavc-basketball-intrams-05.webp', width: 1600, height: 1199 },
        { src: '/designs/mavc-basketball-intrams-06.webp', width: 1280, height: 1600 },
        { src: '/designs/mavc-basketball-intrams-07.webp', width: 1600, height: 800 },
        ],
      },
      {
        id: "photographies",
        name: "Photographies",
        category: "Photography",
        year: "2024",
        tools: ["Lightroom", "PixelLab"],
        description: "Curated personal photography series presented in clean editorial frames with minimal captions and Lightroom color grading.",
        objective: "Showcase color grading, framing, and visual storytelling through mobile and digital photography.",
        behanceUrl: "https://www.behance.net/gallery/225889053/PHOTOGRAPHIES",
        cover: '/designs/photographies-01.webp',
        images: [
        { src: '/designs/photographies-01.webp', width: 1080, height: 1080 },
        { src: '/designs/photographies-02.webp', width: 1080, height: 1080 },
        { src: '/designs/photographies-03.webp', width: 1080, height: 1080 },
        { src: '/designs/photographies-04.webp', width: 1080, height: 1080 },
        { src: '/designs/photographies-05.webp', width: 1200, height: 1600 },
        ],
      },
      {
        id: "m5-2023",
        name: "2023 | M5",
        category: "Esports Banners & Rosters",
        year: "2023",
        tools: ["Graphic Design"],
        description: "Dark red and gold MLBB M5 World Championship fan banner highlighting 'MAS PINAS LAKAS' typography.",
        objective: "Capture the intensity and national pride of the M5 World Championship in a bold banner layout.",
        behanceUrl: "https://www.behance.net/gallery/225888809/2023-M5",
        cover: '/designs/m5-2023-01.webp',
        images: [
        { src: '/designs/m5-2023-01.webp', width: 1600, height: 533 },
        { src: '/designs/m5-2023-02.webp', width: 1199, height: 1600 },
        ],
      },
      {
        id: "kramm-match-day-2023",
        name: "2023 | KRAMM | Game Score & Match Day",
        category: "Esports Matchday & Results",
        year: "2023",
        tools: ["Graphic Design"],
        description: "Black-and-gold MLBB MPL-PH victory and match-day score graphics featuring player portraits and bold metallic contrast.",
        objective: "Create a sleek black-and-gold esports scoreboard template for match-day coverage.",
        behanceUrl: "https://www.behance.net/gallery/225890111/2023-KRAMM-GAME-SCORE-AND-MATCH-DAY-TEST",
        cover: '/designs/kramm-match-day-2023-01.webp',
        images: [
        { src: '/designs/kramm-match-day-2023-01.webp', width: 1280, height: 1280 },
        { src: '/designs/kramm-match-day-2023-02.webp', width: 1280, height: 1280 },
        { src: '/designs/kramm-match-day-2023-03.webp', width: 1280, height: 1280 },
        ],
      },
      {
        id: "teikoku-esports-homies",
        name: "2023 | Teikoku Esports Homies",
        category: "Esports Banners & Rosters",
        year: "2023",
        tools: ["Graphic Design"],
        description: "Dark purple esports team roster cards pairing stylized anime visuals with player nameplates.",
        objective: "Design a unified roster reveal series for Teikoku Esports.",
        behanceUrl: "https://www.behance.net/gallery/225888489/2023-TEIKOKU-ESPORTS-HOMIES",
        cover: '/designs/teikoku-esports-homies-01.webp',
        images: [
        { src: '/designs/teikoku-esports-homies-01.webp', width: 1600, height: 1600 },
        { src: '/designs/teikoku-esports-homies-02.webp', width: 1600, height: 1600 },
        { src: '/designs/teikoku-esports-homies-03.webp', width: 1600, height: 1600 },
        { src: '/designs/teikoku-esports-homies-04.webp', width: 1600, height: 1600 },
        { src: '/designs/teikoku-esports-homies-05.webp', width: 1600, height: 1600 },
        { src: '/designs/teikoku-esports-homies-06.webp', width: 1600, height: 1328 },
        ],
      },
      {
        id: "teikoku-banner-2022",
        name: "2022 | Teikoku Banner",
        category: "Esports Banners & Rosters",
        year: "2022",
        tools: ["Graphic Design"],
        description: "Dark gothic esports team banner combining classical statue imagery, skull halo motifs, and 'TEIKOKU — EST. 2022' branding.",
        objective: "Establish a bold dark-gothic team header identity for Teikoku.",
        behanceUrl: "https://www.behance.net/gallery/225889883/2022-TEIKOKU-BANNER",
        cover: '/designs/teikoku-banner-2022-01.webp',
        images: [
        { src: '/designs/teikoku-banner-2022-01.webp', width: 1600, height: 1201 },
        { src: '/designs/teikoku-banner-2022-02.webp', width: 1600, height: 900 },
        ],
      },
    ] satisfies Project[],
  },

  contact: {
    headline: 'Let’s Create Something Visual.',
    links: [
      {
        id: 'behance',
        label: 'Behance',
        href: 'https://www.behance.net/v1nzgraphics',
        display: 'v1nzgraphics',
      },
      {
        id: 'youtube',
        label: 'YouTube',
        href: 'https://youtube.com/@vinzgraphics',
        display: '@vinzgraphics',
      },
      {
        id: 'facebook',
        label: 'Facebook',
        href: 'https://facebook.com/vinzgraphics',
        display: '/vinzgraphics',
      },
    ] satisfies ContactLink[],
  },
} as const
