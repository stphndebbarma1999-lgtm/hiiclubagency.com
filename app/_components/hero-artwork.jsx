// Layer bounds use the 300px-wide source artwork's coordinate system.
const artworkWidth = 300

const artwork = {
  home: {
    height: 364,
    alt: 'Three phones showing Hiiclub Discover and Popular host profiles',
    layers: [
      { name: 'platform', depth: -7, x: 0, y: 187, width: 300, height: 177 },
      { name: 'halo', depth: -7, x: 4, y: 0, width: 296, height: 188 },
      { name: 'phone-left', depth: -2, x: 2, y: 65, width: 81, height: 246 },
      { name: 'phone-right', depth: 0, x: 214, y: 73, width: 84, height: 236 },
      { name: 'phone-center', depth: 7, x: 80, y: 29, width: 136, height: 296 },
    ],
  },
  agency: {
    height: 362,
    alt: 'Hiiclub agency screen with host profiles and team growth stats',
    layers: [
      { name: 'ribbon', depth: -7, x: 0, y: 0, width: 300, height: 362 },
      { name: 'phone-agency', depth: 0, x: 26, y: 0, width: 158, height: 344 },
      { name: 'phone-profile', depth: 7, x: 151, y: 125, width: 143, height: 223 },
      { name: 'team-icon', depth: 5, x: 186, y: 12, width: 63, height: 63 },
      { name: 'growth-icon', depth: 9, x: 220, y: 63, width: 60, height: 61 },
    ],
  },
  host: {
    height: 368,
    alt: 'Hiiclub host on a video call with Host and Online status',
    layers: [
      { name: 'ribbon', depth: -7, x: 0, y: 0, width: 300, height: 368 },
      { name: 'phone-live', depth: 0, x: 17, y: 0, width: 177, height: 349 },
      { name: 'phone-profile', depth: 7, x: 151, y: 115, width: 146, height: 235 },
      { name: 'video-icon', depth: 8, x: 195, y: 36, width: 64, height: 57 },
      { name: 'chat-icon', depth: 9, x: 0, y: 233, width: 57, height: 51 },
      { name: 'heart-icon', depth: 11, x: 244, y: 323, width: 37, height: 36 },
    ],
  },
}

export function HeroArtwork({ variant }) {
  const { height, alt, layers } = artwork[variant]

  return (
    <button type="button" className="hero-pic" aria-label={`${alt}. Spin artwork`}>
      <span className="hero-spin">
        <span className="hero-artwork" aria-hidden="true" style={{ aspectRatio: `${artworkWidth} / ${height}` }}>
          {layers.map(({ name, depth, x, y, width, height: layerHeight }) => {
            const asset = `/hero-layers/${variant}/${name}`
            return (
              <img
                className="hero-artwork-layer"
                data-layer={name}
                key={name}
                src={`${asset}.webp`}
                srcSet={`${asset}.webp ${width}w, ${asset}@2x.webp ${width * 2}w`}
                sizes={`(max-width: 899px) ${width * 0.8}px, ${width}px`}
                width={width}
                height={layerHeight}
                alt=""
                draggable={false}
                style={{
                  left: `${x / artworkWidth * 100}%`,
                  top: `${y / height * 100}%`,
                  width: `${width / artworkWidth * 100}%`,
                  '--hero-layer-offset': `${depth}px`,
                }}
              />
            )
          })}
        </span>
      </span>
    </button>
  )
}
