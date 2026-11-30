import { SitePage } from './_components/site-page'

export const metadata = {
  "title": "Page Not Found | Hiiclub Agency",
  "description": "This page could not be found.",
  "robots": "noindex, follow"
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
    }
  ]
}

export default function Page() {
  return (
    <SitePage currentPath={null} structuredData={structuredData}>
      {/* Breadcrumb */}
      <nav className="breadcrumb-bar" aria-label="Breadcrumb">
        <div className="container">
          <ol className="breadcrumb">
            <li><a href="/">Home</a></li>
            <li><span className="sep" aria-hidden="true">›</span></li>
            <li><span className="current" aria-current="page">Page not found</span></li>
          </ol>
        </div>
      </nav>

      <main id="main-content">

        <section className="inner-hero" aria-labelledby="nf-heading">
          <div className="container">
            <span className="section-tag">404</span>
            <h1 id="nf-heading">Page Not Found</h1>
            <p>This page does not exist or has moved. Choose where you want to go next.</p>
            <div className="btn-group" style={{ justifyContent: "center" }}>
              <a href="/" className="btn btn-primary">Home</a>
              <a href="/blog.html" className="btn btn-secondary">All guides</a>
            </div>
            <p className="ext-note">Looking to apply? See the <a className="text-link" href="/join-as-agency.html">agency guide</a> or the <a className="text-link" href="/join-as-host.html">host guide</a>.</p>
          </div>
        </section>

      </main>
    </SitePage>
  )
}
