const portraits = {
  home: [
    { source: 'home', x: 24, y: 201, width: 40, label: 'Discover' },
    { source: 'home', x: 98, y: 100, width: 104, label: 'Popular' },
    { source: 'home', x: 225, y: 129, width: 44, label: 'Discover' },
  ],
  agency: [
    { source: 'agency', x: 48, y: 85, width: 46, label: 'Hosts' },
    { source: 'agency', x: 193, y: 174, width: 65, label: 'Agency' },
    { source: 'agency', x: 122, y: 85, width: 46, label: 'Team' },
  ],
  host: [
    { source: 'host', x: 188, y: 172, width: 64, label: 'Profile' },
    { source: 'host', x: 70, y: 68, width: 88, label: 'Live call' },
    { source: 'home', x: 229, y: 202, width: 46, label: 'Online' },
  ],
}

const sourceHeights = { home: 364, agency: 362, host: 368 }

export function HeroPhones({ variant }) {
  return (
    <button type="button" className="hero-pic" aria-label="Spin the three phones">
      <span className="hero-phone-float" aria-hidden="true">
        <span className="hero-spin">
          {portraits[variant].map(({ source, x, y, width, label }, index) => (
            <span className={`hero-phone hero-phone--${index + 1}`} key={`${source}-${x}`}>
              <span className="hero-phone-edge" />
              <span className="hero-phone-front">
                <span className="hero-phone-camera" />
                <span className="hero-phone-label">{label}</span>
                <span className="hero-phone-photo">
                  <img
                    src={`/hero-${source}-600.webp`}
                    alt=""
                    draggable={false}
                    style={{
                      width: `${(300 / width) * 100}%`,
                      translate: `-${(x / 300) * 100}% -${(y / sourceHeights[source]) * 100}%`,
                    }}
                  />
                </span>
                <span className="hero-phone-controls">
                  <span /><span /><span />
                </span>
              </span>
              <span className="hero-phone-back">
                <span className="hero-phone-lenses"><span /><span /></span>
                <span className="hero-phone-mark">H</span>
              </span>
            </span>
          ))}
        </span>
      </span>
    </button>
  )
}
