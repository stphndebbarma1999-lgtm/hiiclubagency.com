const artwork = {
  home: {
    height: 364,
    alt: 'Three phones showing Hiiclub Discover and Popular host profiles',
    layers: [
      {
        name: 'phone-left',
        depth: -2,
        outline: '164,130 162,581 168,621 45,620 21,615 7,603 4,577 16,205 21,177 37,161 63,151 117,138',
      },
      {
        name: 'phone-right',
        depth: 0,
        outline: '428,157 442,146 463,146 548,168 568,180 580,201 596,572 594,594 582,610 563,617 429,617',
      },
      {
        name: 'phone-center',
        depth: 7,
        outline: '162,117 169,89 184,71 205,62 232,58 371,64 395,72 415,91 425,117 428,140 432,592 429,617 417,635 392,647 210,649 186,643 168,627 161,604',
      },
    ],
  },
  agency: {
    height: 362,
    alt: 'Hiiclub agency screen with host profiles and team growth stats',
    layers: [
      {
        name: 'phone-agency',
        depth: 0,
        outline: '52,63 55,35 67,15 91,2 117,0 315,10 339,17 356,32 367,57 367,348 305,630 301,651 309,671 113,687 90,685 69,673 56,651 52,628',
      },
      {
        name: 'phone-profile',
        depth: 7,
        outline: '302,630 382,289 394,269 413,257 438,251 551,262 570,274 583,293 587,313 507,664 493,688 472,695 443,696 337,682 317,674 304,658',
      },
      {
        name: 'team-icon',
        depth: 5,
        outline: '373,112 379,67 390,46 408,33 460,25 478,28 490,39 499,59 494,106 483,128 464,140 402,149 384,142 375,131',
      },
      {
        name: 'growth-icon',
        depth: 9,
        outline: '441,210 448,166 461,147 480,135 527,127 545,129 555,139 561,157 554,209 543,227 526,239 473,248 454,242 443,231',
      },
    ],
  },
  host: {
    height: 368,
    alt: 'Hiiclub host on a video call with Host and Online status',
    layers: [
      {
        name: 'phone-live',
        depth: 0,
        outline: '35,65 41,39 54,20 74,7 95,1 297,8 329,15 349,30 363,51 371,94 389,234 371,249 359,275 301,634 301,659 317,681 142,697 115,694 96,680 86,659 80,570 87,544 110,534 111,506 98,484 75,471',
      },
      {
        name: 'phone-profile',
        depth: 7,
        outline: '302,634 366,267 380,245 401,235 421,231 554,241 575,251 588,269 594,291 591,318 532,649 513,647 492,662 490,691 467,700 436,699 333,688 312,679 302,660',
      },
      {
        name: 'video-icon',
        depth: 8,
        outline: '390,134 391,113 403,94 424,83 475,72 493,78 508,96 517,128 514,151 503,167 482,176 428,185 412,178 401,166',
      },
      {
        name: 'chat-icon',
        depth: 9,
        outline: '0,513 7,493 25,478 52,470 78,467 98,476 109,491 114,516 106,535 90,545 57,551 35,567 23,565 22,550 9,544 2,531',
      },
      {
        name: 'heart-icon',
        depth: 11,
        outline: '488,680 492,661 501,650 514,646 526,651 532,660 546,656 557,663 563,677 560,691 543,706 520,718 507,711 496,698',
      },
    ],
  },
}

function layerMask(outline, height) {
  return outline.split(' ').map(point => {
    const [x, y] = point.split(',').map(Number)
    return `${x / 6}% ${y / (2 * height) * 100}%`
  })
}

function backdropMask(masks) {
  const border = ['0% 0%', '100% 0%', '100% 100%', '0% 100%', '0% 0%']
  // Each excursion closes a cutout and returns to the outer polygon's start.
  const cutouts = masks.flatMap(points => [...points, points[0], border[0]])
  return `polygon(evenodd, ${[...border, ...cutouts].join(', ')})`
}

export function HeroArtwork({ variant }) {
  const { height, alt, layers } = artwork[variant]
  const src = `/hero-${variant}-300.webp`
  const srcSet = `${src} 300w, /hero-${variant}-600.webp 600w`
  const sizes = '(max-width: 899px) 240px, 300px'
  const texture = { src, srcSet, sizes, width: 300, height, decoding: 'async' }
  const masks = layers.map(({ outline }) => layerMask(outline, height))
  const scene = [
    { name: 'backdrop', depth: -7, clipPath: backdropMask(masks) },
    ...layers.map(({ name, depth }, index) => ({
      name,
      depth,
      clipPath: `polygon(${masks[index].join(', ')})`,
    })),
  ]

  return (
    <>
      <link rel="preload" as="image" href={src} imageSrcSet={srcSet} imageSizes={sizes} fetchPriority="high" />
      <button type="button" className="hero-pic" aria-label={`${alt}. Spin artwork`}>
        <span className="hero-spin">
          <span className="hero-artwork">
            <img {...texture} className="hero-artwork-original" alt="" loading="eager" fetchPriority="high" />
            {scene.map(({ name, depth, clipPath }) => (
              <span
                aria-hidden="true"
                className="hero-artwork-layer"
                data-layer={name}
                key={name}
                style={{ clipPath, '--hero-layer-offset': `${depth}px` }}
              >
                <img {...texture} alt="" draggable={false} />
              </span>
            ))}
          </span>
        </span>
      </button>
    </>
  )
}
