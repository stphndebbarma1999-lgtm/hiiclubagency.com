import { SitePage } from '../_components/site-page'

export const metadata = {
  "title": "About Hiiclub Agency | Registration Support",
  "description": "Learn what this Hiiclub registration support website does, how our team assists applicants, and how to contact us.",
  "robots": "index, follow",
  "alternates": {
    "canonical": "https://hiiclubagency.com/about-us.html"
  },
  "openGraph": {
    "type": "website",
    "url": "https://hiiclubagency.com/about-us.html",
    "title": "About Hiiclub Agency | Registration Support",
    "description": "Learn what this Hiiclub registration support website does, how our team assists applicants, and how to contact us.",
    "locale": "en_IN",
    "images": [
      "https://hiiclubagency.com/hero.png"
    ],
    "siteName": "Hiiclub Agency"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "About Hiiclub Agency | Registration Support",
    "description": "Learn what this Hiiclub registration support website does, how our team assists applicants, and how to contact us.",
    "images": [
      "https://hiiclubagency.com/hero.png"
    ]
  }
}

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://hiiclubagency.com/#organization",
      "name": "Hiiclub Agency",
      "url": "https://hiiclubagency.com/",
      "logo": "https://hiiclubagency.com/logo.png",
      "description": "Independent registration and onboarding support website for Hiiclub agency and host applicants in India. Not the app developer's official website.",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-9233262700",
        "contactType": "customer support",
        "areaServed": "IN",
        "availableLanguage": "English"
      }
    },
    {
      "@type": "AboutPage",
      "@id": "https://hiiclubagency.com/about-us.html#webpage",
      "url": "https://hiiclubagency.com/about-us.html",
      "name": "About Hiiclub Agency | Registration Support",
      "description": "Learn what this Hiiclub registration support website does, how our team assists applicants, and how to contact us.",
      "isPartOf": {
        "@id": "https://hiiclubagency.com/#website"
      },
      "about": {
        "@id": "https://hiiclubagency.com/#organization"
      },
      "dateModified": "2026-10-29",
      "inLanguage": "en-IN",
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://hiiclubagency.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "About Us",
            "item": "https://hiiclubagency.com/about-us.html"
          }
        ]
      }
    }
  ]
}

export default function Page() {
  return (
    <SitePage currentPath={"/about-us.html"} structuredData={structuredData}>
      {/* Breadcrumb */}
      <nav className="breadcrumb-bar" aria-label="Breadcrumb">
        <div className="container">
          <ol className="breadcrumb">
            <li><a href="/">Home</a></li>
            <li><span className="sep" aria-hidden="true">›</span></li>
            <li><span className="current" aria-current="page">About Us</span></li>
          </ol>
        </div>
      </nav>

      <main id="main-content">

        {/* INNER HERO */}
        <section className="inner-hero" aria-labelledby="about-hero-heading">
          <div className="container">
            <span className="section-tag">About Us</span>
            <h1 id="about-hero-heading">About Hiiclub Agency</h1>
            <p>We help people find the right route for Hiiclub agency and host registration.</p>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "linear-gradient(90deg,#E8254F,#D4155E)" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#FFFFFF"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* WHO WE ARE */}
        <section aria-labelledby="who-heading">
          <div className="container">
            <div className="about-split">
              <div>
                <span className="section-tag">Who Runs This Site</span>
                <h2 id="who-heading">An Independent Registration Support Team</h2>
                <p style={{ marginBottom: "16px" }}>This website is run by a team that works with the Hiiclub app as a referring agency. The agency and host application links on this site carry our invite code, so the platform records our agency as the one that referred you.</p>
                <p style={{ marginBottom: "16px" }}>We are not the app&rsquo;s developer, and this is not the app&rsquo;s official website. The app&rsquo;s own terms and policies apply to every account, whoever referred it.</p>
                <p>We support applicants remotely by WhatsApp. We do not run an office for visitors.</p>
              </div>
              <div>
                <div className="card" style={{ marginBottom: "22px" }}>
                  <h3>What we do</h3>
                  <ul className="benefits-list">
                    <li>Explain the difference between the agency and host routes</li>
                    <li>Link to the current application pages</li>
                    <li>Answer onboarding questions on WhatsApp</li>
                    <li>Help existing agencies find the right login or support route</li>
                    <li>Share updates through our WhatsApp channel</li>
                  </ul>
                </div>
                <div className="card">
                  <h3>What we don&rsquo;t do</h3>
                  <ul className="benefits-list no-list">
                    <li>Approve or reject applications, which only the platform can do</li>
                    <li>Access, unlock or change app accounts, payments or bans</li>
                    <li>Collect applications, passwords or OTPs on this website</li>
                    <li>Guarantee approval, income or response times</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#FFFFFF" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#6E0D33"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* HOW WE HELP */}
        <section className="section-light" aria-labelledby="how-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">How We Help</span>
              <h2 id="how-heading">How Our Support Works</h2>
            </div>
            <div className="why-grid">
              <div className="card">
                <h3>WhatsApp messages</h3>
                <p>Message <a className="text-link" href="https://wa.me/919233262700" target="_blank" rel="noopener noreferrer" data-cta="about-whatsapp">+91 9233262700</a>. We reply as soon as we can, but we do not offer 24/7 support or fixed response times.</p>
              </div>
              <div className="card">
                <h3>India, remote</h3>
                <p>We help applicants across India, entirely online. Support is in English.</p>
              </div>
              <div className="card">
                <h3>Minimal information</h3>
                <p>We only ask for what your question needs. We never ask for passwords, OTPs or full identity documents.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#6E0D33" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#E0184A"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* ACCURACY */}
        <section aria-labelledby="accuracy-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">Accuracy</span>
              <h2 id="accuracy-heading">How We Keep This Information Accurate</h2>
            </div>
            <div className="prose">
              <p>App policies change. The call rates, commission levels and settlement details on this website come from the Hiiclub policy presentation supplied to us, which shows no effective date. We label them as policy figures, not guaranteed income, and we do not add rates, fees or limits that the source does not state. Always confirm the terms shown in your own account.</p>
              <p>If you spot something on this website that looks out of date, please <a className="text-link" href="/contact-us.html">tell us</a> so we can check and correct it.</p>
              <p style={{ fontSize: ".88rem", color: "var(--text-muted)" }}>Last reviewed: <time dateTime="2026-10-29">October 2026</time></p>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#E0184A" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#FFFFFF"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* FINAL CTA */}
        <section className="cta-section" aria-labelledby="about-cta-heading">
          <div className="container">
            <h2 id="about-cta-heading">Find Your Registration Route</h2>
            <p>Read the guide for your route, or message us if you are not sure where to start.</p>
            <div className="btn-group">
              <a href="/join-as-agency.html" className="btn btn-primary">Join as Agency</a>
              <a href="/join-as-host.html" className="btn btn-secondary">Join as Host</a>
            </div>
          </div>
        </section>

      </main>
    </SitePage>
  )
}
