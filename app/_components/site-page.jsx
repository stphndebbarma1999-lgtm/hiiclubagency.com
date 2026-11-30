import { SiteFooter } from './site-footer'
import { SiteInteractions } from './site-interactions'
import { SiteWidgets } from './site-widgets'

const navigation = [
  ['/', 'Home'],
  ['/join-as-agency.html', 'Join as Agency'],
  ['/join-as-host.html', 'Join as Host'],
  ['/blog.html', 'Guides'],
  ['/about-us.html', 'About Us'],
  ['/contact-us.html', 'Contact Us'],
]

function SiteHeader({ currentPath }) {
  return (
    <header className="site-header" id="site-header">
      <div className="container">
        <a href="/" className="logo">
          <img src="/logo-88.webp" alt="" width="44" height="44" loading="eager" />
          <span className="logo-text">Hiiclub Agency</span>
        </a>
        <button type="button" className="hamburger" id="hamburger" aria-label="Toggle navigation" aria-expanded="false" aria-controls="nav-menu">
          <span /><span /><span />
        </button>
        <nav className="nav-menu" id="nav-menu" aria-label="Main navigation">
          <ul>
            {navigation.map(([href, label]) => (
              <li key={href}>
                <a href={href} className={currentPath === href ? 'active' : undefined} aria-current={currentPath === href ? 'page' : undefined}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export function SitePage({ children, currentPath, hero, structuredData }) {
  return (
    <>
      {hero && <link rel="preload" as="image" href={hero.src} imageSrcSet={hero.srcSet} imageSizes={hero.sizes} fetchPriority="high" />}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader currentPath={currentPath} />
      {children}
      <SiteFooter />
      <SiteWidgets />
      <div className="bg-logos" aria-hidden="true">
        {[0, 1, 2].map((index) => (
          <img key={index} src="/logo-mark.webp" alt="" width="150" height="150" decoding="async" />
        ))}
      </div>
      <SiteInteractions />
    </>
  )
}
