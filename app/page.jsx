import { SitePage } from './_components/site-page'

export const metadata = {
  "title": "Hiiclub Agency | Agency & Host Registration",
  "description": "Register your Hiiclub agency or create your Hiiclub host ID with easy step-by-step guides. See call rates, commission tiers and payment details.",
  "robots": "index, follow",
  "alternates": {
    "canonical": "https://hiiclubagency.com/"
  },
  "openGraph": {
    "type": "website",
    "url": "https://hiiclubagency.com/",
    "title": "Hiiclub Agency | Agency & Host Registration",
    "description": "Register your Hiiclub agency or create your Hiiclub host ID with easy step-by-step guides. See call rates, commission tiers and payment details.",
    "locale": "en_IN",
    "images": [
      "https://hiiclubagency.com/hero.png"
    ],
    "siteName": "Hiiclub Agency"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Hiiclub Agency | Agency & Host Registration",
    "description": "Register your Hiiclub agency or create your Hiiclub host ID with easy step-by-step guides. See call rates, commission tiers and payment details.",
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
      "@type": "WebSite",
      "@id": "https://hiiclubagency.com/#website",
      "name": "Hiiclub Agency",
      "url": "https://hiiclubagency.com/",
      "publisher": {
        "@id": "https://hiiclubagency.com/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "WebPage",
      "@id": "https://hiiclubagency.com/#webpage",
      "url": "https://hiiclubagency.com/",
      "name": "Hiiclub Agency | Agency & Host Registration",
      "description": "Register your Hiiclub agency or create your Hiiclub host ID with easy step-by-step guides. See call rates, commission tiers and payment details.",
      "isPartOf": {
        "@id": "https://hiiclubagency.com/#website"
      },
      "about": {
        "@id": "https://hiiclubagency.com/#organization"
      },
      "dateModified": "2026-11-29",
      "inLanguage": "en-IN"
    },
    {
      "@type": "Service",
      "name": "Hiiclub agency and host registration support",
      "serviceType": "Registration and onboarding support",
      "provider": {
        "@id": "https://hiiclubagency.com/#organization"
      },
      "areaServed": {
        "@type": "Country",
        "name": "India"
      },
      "description": "Independent guidance on Hiiclub agency and host registration, supplied policy information, agency login help and WhatsApp support. Applications are reviewed by the platform, not by this website."
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do I need to be 18 to apply?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Our agency and host registration support is for adults aged 18 and over. Additional platform requirements may apply."
          }
        },
        {
          "@type": "Question",
          "name": "Is there a fixed Hiiclub host salary?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The supplied policy lists call rates, gift earnings and task rewards. It does not promise a fixed monthly salary. Earnings depend on qualifying activity and the applicable account rules."
          }
        },
        {
          "@type": "Question",
          "name": "Do hosts need to show their face?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The policy requires hosts to show their whole face during the interview. It also lists not showing the whole face during calls or live streams as a rule violation."
          }
        },
        {
          "@type": "Question",
          "name": "Can I register without paying a fee?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The supplied presentation does not state a registration fee or confirm that registration is free. Check the current application terms before paying anything."
          }
        },
        {
          "@type": "Question",
          "name": "Can hosts withdraw directly?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The presentation explains withdrawals through agency accounts, but it does not confirm a host self-withdrawal option. Check the payment arrangement for your host account before joining."
          }
        },
        {
          "@type": "Question",
          "name": "Is this the official Hiiclub website?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. hiiclubagency.com provides independent registration guidance and support. Application approval, account access and platform payment decisions remain with Hiiclub."
          }
        }
      ]
    }
  ]
}

export default function Page() {
  return (
    <SitePage currentPath={"/"} structuredData={structuredData} hero={{ src: "/hero-home-300.webp", srcSet: "/hero-home-300.webp 300w, /hero-home-600.webp 600w", sizes: "(max-width: 899px) 240px, 300px" }}>
      <main id="main-content">

        {/* 1. HERO */}
        <section className="hero" aria-labelledby="hero-heading">
          <div className="container hero-split">
            <div className="hero-text">
              <p className="eyebrow">HIICLUB HOST &amp; AGENCY REGISTRATION</p>
              <h1 className="hero-title" id="hero-heading">
                <span className="hero-title__brand">Hiiclub Agency</span>
                <span className="hero-title__message">Join as an Agency or Host</span>
              </h1>
              <p className="hero-sub">Register your Hiiclub agency or create your Hiiclub host ID with our easy step-by-step guides. Check video-call rates, agency commission tiers and payment details, with WhatsApp help at every step.</p>
            </div>
            <div className="hero-pic">
              <span className="hero-spin">
                <img src="/hero-home-300.webp" srcSet="/hero-home-300.webp 300w, /hero-home-600.webp 600w" sizes="(max-width: 899px) 240px, 300px" alt="Three phones showing Hiiclub Discover and Popular host profiles" width="300" height="364" loading="eager" fetchPriority="high" decoding="async" />
              </span>
            </div>
            <div className="hero-actions">
              <div className="btn-group">
                <a href="/join-as-agency.html" className="btn btn-primary" data-cta="home-agency-guide">Join as Agency <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M11.3 4.3 9.9 5.7 13.2 9H3v2h10.2l-3.3 3.3 1.4 1.4L17 10z" /></svg></a>
                <a href="/join-as-host.html" className="btn btn-secondary" data-cta="home-host-guide">Join as Host <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M11.3 4.3 9.9 5.7 13.2 9H3v2h10.2l-3.3 3.3 1.4 1.4L17 10z" /></svg></a>
              </div>
              <p className="hero-existing">Already registered? <a href="#agency-login" data-cta="home-login-help">Get agency login help.</a></p>
              <p className="policy-note">Registration support for adults aged 18 and over.</p>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "linear-gradient(90deg,#E8254F,#D4155E)" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#FFFFFF"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* 2. WHAT IS THE HIICLUB APP */}
        <section className="section-light" aria-labelledby="intro-heading">
          <div className="container narrow">
            <ul className="tut-quick">
              <li><a href="/join-as-agency.html#create-agency"><span><strong>How to create Hiiclub agency</strong> &ndash; Step-by-step tutorial</span> <span className="tut-click">Click here <span aria-hidden="true">&rarr;</span></span></a></li>
              <li><a href="/join-as-host.html#create-host"><span><strong>How to create Hiiclub host ID</strong> &ndash; Step-by-step tutorial</span> <span className="tut-click">Click here <span aria-hidden="true">&rarr;</span></span></a></li>
            </ul>
            <h2 id="intro-heading">What is the Hiiclub app?</h2>
            <p>Hiiclub is a video chat and live-streaming app. Hosts receive beans through video calls and gifts, while agencies recruit and support hosts and earn commission based on eligible video earnings.</p>
            <p>At hiiclubagency.com, we explain the joining process and the policy information available to us, so you can understand the requirements before applying.</p>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#FFFFFF" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#6E0D33"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* 3. CHOOSE HOW YOU JOIN */}
        <section id="agency-vs-host" aria-labelledby="route-heading">
          <div className="container">
            <div className="section-header left">
              <h2 id="route-heading">Choose how you join Hiiclub</h2>
            </div>
            <div className="grid-2">
              <div className="option-card">
                <span className="option-label">For agencies</span>
                <h3>Start a Hiiclub agency</h3>
                <p>Recruit hosts, help them complete onboarding and manage your team through the agency dashboard. Review the commission tiers and settlement process before applying.</p>
                <a href="/join-as-agency.html" className="btn btn-primary">Explore Agency Registration <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M11.3 4.3 9.9 5.7 13.2 9H3v2h10.2l-3.3 3.3 1.4 1.4L17 10z" /></svg></a>
              </div>
              <div className="option-card">
                <span className="option-label">For hosts</span>
                <h3>Become a Hiiclub host</h3>
                <p>Complete your profile and verification, then take part in video calls and live sessions. Understand how beans, call rates and gifts work before you begin.</p>
                <a href="/join-as-host.html" className="btn btn-secondary">Explore Host Registration <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M11.3 4.3 9.9 5.7 13.2 9H3v2h10.2l-3.3 3.3 1.4 1.4L17 10z" /></svg></a>
              </div>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#6E0D33" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#E0184A"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* 4. CALL RATES */}
        <section id="call-rates" className="section-light" aria-labelledby="rates-heading">
          <div className="container narrow">
            <h2 id="rates-heading">Hiiclub video-call rates and beans</h2>
            <p>The supplied Hiiclub policy lists the following rates by call duration. It states that 1,000 beans equal ₹1.</p>
            <div className="table-wrap">
              <table className="policy-table">
                <caption>Hiiclub video-call rates by call duration (supplied policy)</caption>
                <thead><tr><th scope="col">Call duration</th><th scope="col">Beans per minute</th><th scope="col">INR equivalent per minute</th></tr></thead>
                <tbody>
                <tr><th scope="row">More than 30 seconds, up to 120 seconds</th><td>8,700</td><td>₹8.70</td></tr>
                <tr><th scope="row">More than 120 seconds, up to 300 seconds</th><td>9,200</td><td>₹9.20</td></tr>
                <tr><th scope="row">More than 300 seconds, up to 600 seconds</th><td>9,500</td><td>₹9.50</td></tr>
                <tr><th scope="row">More than 600 seconds</th><td>10,000</td><td>₹10.00</td></tr>
                </tbody>
              </table>
            </div>
            <p>The policy also describes gift earnings and higher-ranked hosts being able to change their call price.</p>
            <p className="policy-note">These rupee figures are conversions, not guaranteed income or confirmed take-home pay. Check the rate and conditions shown in your account. The document does not explain billing when a call crosses between duration bands.</p>
            <a className="text-link" href="/join-as-host.html#earnings">Read the Hiiclub Host Earnings Guide</a>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#E0184A" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#FFFFFF"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* 5. COMMISSION TIERS */}
        <section id="commission-tiers" aria-labelledby="commission-heading">
          <div className="container narrow">
            <h2 id="commission-heading">Hiiclub agency commission tiers</h2>
            <p>The policy links agency commission to the total video earnings of hosts and sub-agencies. Its table lists seven levels.</p>
            <div className="table-wrap">
              <table className="policy-table tiers">
                <caption>Hiiclub agency commission levels (supplied policy)</caption>
                <thead><tr><th scope="col">Level</th><th scope="col">Video earnings shown in the policy</th><th scope="col">Commission rate</th></tr></thead>
                <tbody>
                <tr><th scope="row">Class A</th><td>More than ₹10,000</td><td>2%</td></tr>
                <tr><th scope="row">Class B</th><td>₹50,000</td><td>4%</td></tr>
                <tr><th scope="row">Class C</th><td>₹1,00,000</td><td>5%</td></tr>
                <tr><th scope="row">Class D</th><td>₹5,00,000</td><td>7%</td></tr>
                <tr><th scope="row">Class E</th><td>₹9,00,000</td><td>8%</td></tr>
                <tr><th scope="row">Class F</th><td>₹12,00,000</td><td>10%</td></tr>
                <tr><th scope="row">Class G</th><td>₹18,00,000</td><td>15%</td></tr>
                </tbody>
              </table>
            </div>
            <p>Commission is not a flat 15% for every agency. The applicable level and eligible earnings matter. Sub-agency earnings are illustrated separately in the presentation using the difference between agency rates.</p>
            <p className="policy-note">These are the figures printed in the source table, not newly defined earning ranges. Confirm the level rules and calculation in your dashboard before relying on an amount.</p>
            <a className="text-link" href="/join-as-agency.html#commission">Read the Agency Commission Guide</a>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#FFFFFF" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#6E0D33"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* 6. HOW TO REGISTER */}
        <section className="section-light" aria-labelledby="steps-heading">
          <div className="container">
            <div className="section-header left">
              <h2 id="steps-heading">How to register with Hiiclub</h2>
            </div>
            <ol className="num-steps">
              <li>
                <span className="num" aria-hidden="true">01</span>
                <h3>Choose agency or host</h3>
                <p>Open the guide for your role and review its requirements. Our registration support is for adults aged 18 and over.</p>
              </li>
              <li>
                <span className="num" aria-hidden="true">02</span>
                <h3>Follow the application steps</h3>
                <p>Use the application route linked from the relevant guide and enter your own accurate information. WhatsApp is available for questions; a message alone does not submit your application.</p>
              </li>
              <li>
                <span className="num" aria-hidden="true">03</span>
                <h3>Complete the required checks</h3>
                <p>Hosts should complete their profile and interview verification. Agency applicants should follow the instructions provided for their application and dashboard access.</p>
              </li>
            </ol>
            <div className="btn-group">
              <a href="/join-as-agency.html" className="btn btn-primary">Agency Registration <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M11.3 4.3 9.9 5.7 13.2 9H3v2h10.2l-3.3 3.3 1.4 1.4L17 10z" /></svg></a>
              <a href="/join-as-host.html" className="btn btn-secondary">Host Registration <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M11.3 4.3 9.9 5.7 13.2 9H3v2h10.2l-3.3 3.3 1.4 1.4L17 10z" /></svg></a>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#6E0D33" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#E0184A"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* 7. SETTLEMENT */}
        <section id="settlement" aria-labelledby="settlement-heading">
          <div className="container narrow">
            <h2 id="settlement-heading">Weekly settlement and agency withdrawals</h2>
            <p>The withdrawal section of the supplied policy describes a Monday-to-Sunday settlement week in IST.</p>
            <p>It says host income is transferred to the agency account at 00:00 on Monday, with weekly agency withdrawals by INR bank transfer.</p>
            <p className="policy-note">This describes the agency-account credit schedule, not a guaranteed bank-arrival time. The presentation does not specify a withdrawal minimum, processing fee or bank-processing duration; confirm these details in the current dashboard. Hosts should confirm their own payment arrangements separately. This agency-withdrawal section does not establish direct host self-withdrawal.</p>
            <a className="text-link" href="/join-as-agency.html#settlement">View the Payment Policy</a>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#E0184A" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#FFFFFF"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* 8. LOGIN / OMS */}
        <section id="agency-login" className="section-light" aria-labelledby="login-heading">
          <div className="container narrow">
            <h2 id="login-heading">Hiiclub agency login and OMS help</h2>
            <p>Already have an agency account? Use the dashboard sign-in link supplied with your account rather than submitting another registration application.</p>
            <p>The policy shows a Weekly Salary section for checking host earnings.</p>
            <p>Need help finding the correct sign-in page? Contact our team for guidance. We do not ask for your dashboard password or OTP.</p>
            <div className="btn-group">
              <a href="https://wa.me/919233262700?text=Hi%2C%20I%20need%20help%20finding%20my%20Hiiclub%20agency%20dashboard%20sign-in%20page." className="btn btn-secondary" target="_blank" rel="noopener noreferrer" data-cta="login-help-whatsapp">Get Agency Login Help <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M11.3 4.3 9.9 5.7 13.2 9H3v2h10.2l-3.3 3.3 1.4 1.4L17 10z" /></svg></a>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#FFFFFF" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#6E0D33"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* 9. APP DOWNLOAD */}
        <section id="app-download" aria-labelledby="download-heading">
          <div className="container narrow">
            <h2 id="download-heading">Hiiclub app download guidance</h2>
            <p>Follow the download and registration instructions in the <a className="text-link" href="/join-as-host.html#create-host">host guide</a>. Check the invitation link before creating your account so you understand which agency you are joining.</p>
            <p>Need help with the next step? Ask our team before entering your details on an unfamiliar page.</p>
            <div className="btn-group">
              <a href="https://wa.me/919233262700?text=Hi%2C%20I%20need%20help%20with%20the%20Hiiclub%20app%20download%20and%20registration." className="btn btn-secondary" target="_blank" rel="noopener noreferrer" data-cta="download-help-whatsapp">Get App Download Help <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M11.3 4.3 9.9 5.7 13.2 9H3v2h10.2l-3.3 3.3 1.4 1.4L17 10z" /></svg></a>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#6E0D33" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#E0184A"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* 10. FAQ */}
        <section className="section-light" aria-labelledby="faq-heading">
          <div className="container">
            <div className="section-header left narrow-header">
              <h2 id="faq-heading">Hiiclub registration questions</h2>
            </div>
            <div className="faq-list">
              <div className="faq-item">
                <button type="button" className="faq-q" id="home-faq-q1" aria-expanded="false" aria-controls="home-faq-a1">Do I need to be 18 to apply? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="home-faq-a1" aria-labelledby="home-faq-q1"><p>Yes. Our agency and host registration support is for adults aged 18 and over. Additional platform requirements may apply.</p></div>
              </div>
              <div className="faq-item">
                <button type="button" className="faq-q" id="home-faq-q2" aria-expanded="false" aria-controls="home-faq-a2">Is there a fixed Hiiclub host salary? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="home-faq-a2" aria-labelledby="home-faq-q2"><p>The supplied policy lists call rates, gift earnings and task rewards. It does not promise a fixed monthly salary. Earnings depend on qualifying activity and the applicable account rules.</p></div>
              </div>
              <div className="faq-item">
                <button type="button" className="faq-q" id="home-faq-q3" aria-expanded="false" aria-controls="home-faq-a3">Do hosts need to show their face? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="home-faq-a3" aria-labelledby="home-faq-q3"><p>The policy requires hosts to show their whole face during the interview. It also lists not showing the whole face during calls or live streams as a rule violation.</p></div>
              </div>
              <div className="faq-item">
                <button type="button" className="faq-q" id="home-faq-q4" aria-expanded="false" aria-controls="home-faq-a4">Can I register without paying a fee? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="home-faq-a4" aria-labelledby="home-faq-q4"><p>The supplied presentation does not state a registration fee or confirm that registration is free. Check the current application terms before paying anything.</p></div>
              </div>
              <div className="faq-item">
                <button type="button" className="faq-q" id="home-faq-q5" aria-expanded="false" aria-controls="home-faq-a5">Can hosts withdraw directly? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="home-faq-a5" aria-labelledby="home-faq-q5"><p>The presentation explains withdrawals through agency accounts, but it does not confirm a host self-withdrawal option. Check the payment arrangement for your host account before joining.</p></div>
              </div>
              <div className="faq-item">
                <button type="button" className="faq-q" id="home-faq-q6" aria-expanded="false" aria-controls="home-faq-a6">Is this the official Hiiclub website? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="home-faq-a6" aria-labelledby="home-faq-q6"><p>No. hiiclubagency.com provides independent registration guidance and support. Application approval, account access and platform payment decisions remain with Hiiclub.</p></div>
              </div>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#E0184A" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#FFFFFF"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* 11. CLOSING */}
        <section className="cta-band" aria-labelledby="cta-heading">
          <div className="container">
            <div className="cta-card">
              <h2 id="cta-heading">Ready to choose your Hiiclub role?</h2>
              <p>Start with the agency or host guide. Review the requirements, understand the policy and ask us about anything that is unclear.</p>
              <div className="btn-group">
                <a href="/join-as-agency.html" className="btn btn-primary" data-cta="home-agency-guide-footer">Join as Agency <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M11.3 4.3 9.9 5.7 13.2 9H3v2h10.2l-3.3 3.3 1.4 1.4L17 10z" /></svg></a>
                <a href="/join-as-host.html" className="btn btn-secondary" data-cta="home-host-guide-footer">Join as Host <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M11.3 4.3 9.9 5.7 13.2 9H3v2h10.2l-3.3 3.3 1.4 1.4L17 10z" /></svg></a>
              </div>
              <p className="cta-support">Need help? Contact us on WhatsApp: <a className="text-link" href="https://wa.me/919233262700" target="_blank" rel="noopener noreferrer" data-cta="closing-whatsapp">+91 9233262700</a></p>
            </div>
          </div>
        </section>

      </main>
    </SitePage>
  )
}
