import { SitePage } from '../_components/site-page'

export const metadata = {
  "title": "Contact Hiiclub Agency | WhatsApp Support",
  "description": "Contact our team on WhatsApp for Hiiclub agency applications, host onboarding, and registration support questions.",
  "robots": "index, follow",
  "alternates": {
    "canonical": "https://hiiclubagency.com/contact-us.html"
  },
  "openGraph": {
    "type": "website",
    "url": "https://hiiclubagency.com/contact-us.html",
    "title": "Contact Hiiclub Agency | WhatsApp Support",
    "description": "Contact our team on WhatsApp for Hiiclub agency applications, host onboarding, and registration support questions.",
    "locale": "en_IN",
    "images": [
      "https://hiiclubagency.com/hero.png"
    ],
    "siteName": "Hiiclub Agency"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Contact Hiiclub Agency | WhatsApp Support",
    "description": "Contact our team on WhatsApp for Hiiclub agency applications, host onboarding, and registration support questions.",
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
      "@type": "ContactPage",
      "@id": "https://hiiclubagency.com/contact-us.html#webpage",
      "url": "https://hiiclubagency.com/contact-us.html",
      "name": "Contact Hiiclub Agency | WhatsApp Support",
      "description": "Contact our team on WhatsApp for Hiiclub agency applications, host onboarding, and registration support questions.",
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
            "name": "Contact Us",
            "item": "https://hiiclubagency.com/contact-us.html"
          }
        ]
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is there a contact form on this website?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. We handle all questions by WhatsApp message, so there is nothing to fill in here."
          }
        },
        {
          "@type": "Question",
          "name": "Can I call this number?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Please send a WhatsApp message first. A written message lets us follow your question and reply with the right links."
          }
        },
        {
          "@type": "Question",
          "name": "How quickly will you reply?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We reply as soon as we can. We do not offer 24/7 support or a guaranteed response time, and replies can take longer when we receive many messages."
          }
        },
        {
          "@type": "Question",
          "name": "Can you tell me whether my application is approved?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Only the platform makes that decision. We can help you understand the next steps and check whether anything seems to be missing."
          }
        }
      ]
    }
  ]
}

export default function Page() {
  return (
    <SitePage currentPath={"/contact-us.html"} structuredData={structuredData}>
      {/* Breadcrumb */}
      <nav className="breadcrumb-bar" aria-label="Breadcrumb">
        <div className="container">
          <ol className="breadcrumb">
            <li><a href="/">Home</a></li>
            <li><span className="sep" aria-hidden="true">›</span></li>
            <li><span className="current" aria-current="page">Contact Us</span></li>
          </ol>
        </div>
      </nav>

      <main id="main-content">

        {/* INNER HERO */}
        <section className="inner-hero" aria-labelledby="contact-hero-heading">
          <div className="container">
            <span className="section-tag">Get in Touch</span>
            <h1 id="contact-hero-heading">Let&rsquo;s Help You Get Started</h1>
            <p>Have a question about joining Hiiclub? Contact our team on WhatsApp.</p>
            <div className="btn-group" style={{ justifyContent: "center" }}>
              <a href="https://wa.me/919233262700" className="btn btn-wa" target="_blank" rel="noopener noreferrer" data-cta="contact-whatsapp">Chat on WhatsApp</a>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "linear-gradient(90deg,#E8254F,#D4155E)" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#FFFFFF"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* CONTACT DETAILS */}
        <section id="whatsapp" aria-labelledby="contact-main-heading">
          <div className="container">
            <div className="contact-page-wrap">
              <div>
                <h2 id="contact-main-heading" style={{ marginBottom: "24px" }}>How to Reach Us</h2>
                <div className="contact-card">
                  <div className="cinfo-item">
                    <div>
                      <p className="cinfo-label">WhatsApp support</p>
                      <p><a className="wa-text-number" href="https://wa.me/919233262700" target="_blank" rel="noopener noreferrer" data-cta="contact-whatsapp">+91 9233262700</a></p>
                      <p style={{ fontSize: ".88rem", color: "var(--text-p)", marginTop: "3px" }}>Tap the number to open a WhatsApp chat.</p>
                    </div>
                  </div>
                  <div className="cinfo-item">
                    <div>
                      <p className="cinfo-label">Replies</p>
                      <p className="cinfo-val">By WhatsApp message</p>
                      <p style={{ fontSize: ".88rem", color: "var(--text-p)", marginTop: "3px" }}>We reply as soon as we can. We don&rsquo;t offer 24/7 support or guaranteed response times.</p>
                    </div>
                  </div>
                  <div className="cinfo-item">
                    <div>
                      <p className="cinfo-label">Service area</p>
                      <p className="cinfo-val">India (remote support in English)</p>
                    </div>
                  </div>
                  <div className="cinfo-item">
                    <div>
                      <p className="cinfo-label">Updates</p>
                      <p><a className="text-link" href="https://whatsapp.com/channel/0029VbCCYeQ2P59t8LBOSe1V" target="_blank" rel="noopener noreferrer" data-cta="whatsapp-channel">Follow our WhatsApp channel</a></p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 style={{ marginBottom: "24px" }}>What to Include in Your Message</h2>
                <div className="card" style={{ marginBottom: "20px" }}>
                  <h3>Helpful details</h3>
                  <ul className="benefits-list">
                    <li>Your topic: agency application, host registration, agency login, or a payment question</li>
                    <li>If you have applied: the name you applied under and the date</li>
                    <li>If you have an agency: its name, or the agency ID shown in your account</li>
                    <li>A screenshot of any error message, with personal details cropped out</li>
                  </ul>
                </div>
                <div className="card">
                  <h3>Please don&rsquo;t send</h3>
                  <ul className="benefits-list no-list">
                    <li>Passwords or OTPs</li>
                    <li>Full identity documents</li>
                    <li>Bank card numbers or banking passwords</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#FFFFFF" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#6E0D33"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* SCOPE */}
        <section className="section-light" aria-labelledby="scope-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">Scope</span>
              <h2 id="scope-heading">What We Can and Can&rsquo;t Help With</h2>
            </div>
            <div className="grid-2">
              <div className="card">
                <h3>We can help with</h3>
                <ul className="benefits-list">
                  <li>Choosing between the agency and host routes</li>
                  <li>The application steps and requirements</li>
                  <li>Working out what an application still needs</li>
                  <li>Finding the right login or support route for an existing agency</li>
                </ul>
              </div>
              <div className="card">
                <h3>Handled by the app</h3>
                <ul className="benefits-list">
                  <li>Approving or rejecting applications</li>
                  <li>Unlocking or changing accounts</li>
                  <li>Processing earnings and withdrawals</li>
                </ul>
                <p>For these, we will point you to the right route.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#6E0D33" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#E0184A"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* FAQ */}
        <section aria-labelledby="contact-faq-heading">
          <div className="container" style={{ maxWidth: "800px" }}>
            <div className="section-header">
              <span className="section-tag">Quick Answers</span>
              <h2 id="contact-faq-heading">Contact FAQs</h2>
            </div>
            <div className="faq-list">
              <div className="faq-item">
                <button type="button" className="faq-q" id="contact-faq-q1" aria-expanded="false" aria-controls="contact-faq-a1">Is there a contact form on this website? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="contact-faq-a1" aria-labelledby="contact-faq-q1"><p>No. We handle all questions by WhatsApp message, so there is nothing to fill in here.</p></div>
              </div>
              <div className="faq-item">
                <button type="button" className="faq-q" id="contact-faq-q2" aria-expanded="false" aria-controls="contact-faq-a2">Can I call this number? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="contact-faq-a2" aria-labelledby="contact-faq-q2"><p>Please send a WhatsApp message first. A written message lets us follow your question and reply with the right links.</p></div>
              </div>
              <div className="faq-item">
                <button type="button" className="faq-q" id="contact-faq-q3" aria-expanded="false" aria-controls="contact-faq-a3">How quickly will you reply? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="contact-faq-a3" aria-labelledby="contact-faq-q3"><p>We reply as soon as we can. We do not offer 24/7 support or a guaranteed response time, and replies can take longer when we receive many messages.</p></div>
              </div>
              <div className="faq-item">
                <button type="button" className="faq-q" id="contact-faq-q4" aria-expanded="false" aria-controls="contact-faq-a4">Can you tell me whether my application is approved? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="contact-faq-a4" aria-labelledby="contact-faq-q4"><p>Only the platform makes that decision. We can help you understand the next steps and check whether anything seems to be missing.</p></div>
              </div>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#E0184A" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#FFFFFF"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* CTA */}
        <section className="cta-section" aria-labelledby="contact-cta-heading">
          <div className="container">
            <h2 id="contact-cta-heading">Not Ready to Message Yet?</h2>
            <p>Read the guide for your route first. Most questions about requirements and steps are answered there.</p>
            <div className="btn-group">
              <a href="/join-as-agency.html" className="btn btn-primary">Agency guide</a>
              <a href="/join-as-host.html" className="btn btn-secondary">Host guide</a>
            </div>
          </div>
        </section>

      </main>
    </SitePage>
  )
}
