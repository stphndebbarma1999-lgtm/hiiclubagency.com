import { SitePage } from '../_components/site-page'
import { TutorialViewer } from '../_components/tutorial-viewer'

export const metadata = {
  "title": "Hiiclub Guides | Registration, Login & Support",
  "description": "All our Hiiclub step-by-step guides in one place: create an agency, create a host ID, agency login and payment details.",
  "robots": "index, follow",
  "alternates": {
    "canonical": "https://hiiclubagency.com/blog.html"
  },
  "openGraph": {
    "type": "website",
    "url": "https://hiiclubagency.com/blog.html",
    "title": "Hiiclub Guides | Registration, Login & Support",
    "description": "All our Hiiclub step-by-step guides in one place: create an agency, create a host ID, agency login and payment details.",
    "locale": "en_IN",
    "images": [
      "https://hiiclubagency.com/hero.png"
    ],
    "siteName": "Hiiclub Agency"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Hiiclub Guides | Registration, Login & Support",
    "description": "All our Hiiclub step-by-step guides in one place: create an agency, create a host ID, agency login and payment details.",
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
      "@type": "CollectionPage",
      "@id": "https://hiiclubagency.com/blog.html#webpage",
      "url": "https://hiiclubagency.com/blog.html",
      "name": "Hiiclub Guides | Registration, Login & Support",
      "description": "All our Hiiclub step-by-step guides in one place: create an agency, create a host ID, agency login and payment details.",
      "isPartOf": {
        "@id": "https://hiiclubagency.com/#website"
      },
      "dateModified": "2026-11-27",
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
            "name": "Guides",
            "item": "https://hiiclubagency.com/blog.html"
          }
        ]
      },
      "mainEntity": {
        "@type": "ItemList",
        "numberOfItems": 13,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "How to apply for a Hiiclub agency",
            "url": "https://hiiclubagency.com/join-as-agency.html#create-agency"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "What a Hiiclub agency does",
            "url": "https://hiiclubagency.com/join-as-agency.html#role"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Hiiclub agency commission tiers",
            "url": "https://hiiclubagency.com/join-as-agency.html#commission"
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": "Weekly settlement and agency withdrawals",
            "url": "https://hiiclubagency.com/join-as-agency.html#settlement"
          },
          {
            "@type": "ListItem",
            "position": 5,
            "name": "Onboarding hosts to your agency",
            "url": "https://hiiclubagency.com/join-as-agency.html#hosts"
          },
          {
            "@type": "ListItem",
            "position": 6,
            "name": "Hiiclub host requirements",
            "url": "https://hiiclubagency.com/join-as-host.html#requirements"
          },
          {
            "@type": "ListItem",
            "position": 7,
            "name": "How to register as a Hiiclub host",
            "url": "https://hiiclubagency.com/join-as-host.html#create-host"
          },
          {
            "@type": "ListItem",
            "position": 8,
            "name": "Host profile and identity verification",
            "url": "https://hiiclubagency.com/join-as-host.html#verification"
          },
          {
            "@type": "ListItem",
            "position": 9,
            "name": "Hiiclub host call rates and beans",
            "url": "https://hiiclubagency.com/join-as-host.html#earnings"
          },
          {
            "@type": "ListItem",
            "position": 10,
            "name": "Hiiclub agency login and OMS help",
            "url": "https://hiiclubagency.com/#agency-login"
          },
          {
            "@type": "ListItem",
            "position": 11,
            "name": "Agency or host: which route fits you?",
            "url": "https://hiiclubagency.com/#agency-vs-host"
          },
          {
            "@type": "ListItem",
            "position": 12,
            "name": "How to check a Hiiclub registration link before you apply",
            "url": "https://hiiclubagency.com/safe-hiiclub-registration.html"
          },
          {
            "@type": "ListItem",
            "position": 13,
            "name": "Contact WhatsApp support",
            "url": "https://hiiclubagency.com/contact-us.html#whatsapp"
          }
        ]
      }
    }
  ]
}

export default function Page() {
  return (
    <SitePage currentPath={"/blog.html"} structuredData={structuredData}>
      {/* Breadcrumb */}
      <nav className="breadcrumb-bar" aria-label="Breadcrumb">
        <div className="container">
          <ol className="breadcrumb">
            <li><a href="/">Home</a></li>
            <li><span className="sep" aria-hidden="true">›</span></li>
            <li><span className="current" aria-current="page">Guides</span></li>
          </ol>
        </div>
      </nav>

      <main id="main-content">

        {/* HERO */}
        <section className="inner-hero" aria-labelledby="blog-hero-heading">
          <div className="container">
            <span className="section-tag">Guides</span>
            <h1 id="blog-hero-heading">Hiiclub Guides</h1>
            <p>All our Hiiclub step-by-step guides in one place: create an agency, create a host ID, agency login and payment details.</p>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "linear-gradient(90deg,#E8254F,#D4155E)" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#FFFFFF"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* PHOTO GUIDE: create-agency */}
        <section id="create-agency" aria-labelledby="create-agency-heading">
          <div className="container">
            <div className="section-header">
              <h2 id="create-agency-heading">How to Create Hiiclub Agency</h2>
            </div>
            <div className="tut-start">
              <p className="tut-start-label"><span className="tut-num" aria-hidden="true">&#10003;</span> First, open the registration link</p>
              <a href="https://oms.hiiclub.live/h5/agency-register?parent_invite_code=w0RUL8" className="btn btn-primary" target="_blank" rel="noopener noreferrer" data-cta="agency-apply-external">Agency registration link</a>
              <p className="tut-start-next">This link includes our agency invite code. Then follow the steps below.</p>
            </div>
            <ol className="tut-grid" aria-label="How to Create Hiiclub Agency steps">
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">1</span><span className="tut-title-text">Download Hiiclub</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-creation/01-download-hiiclub.webp" data-alt="Step 1: Hiiclub invitation page with the Download Hiiclub button highlighted" aria-label="View larger: step 1, Download Hiiclub">
                  <img src="tutorials/hiiclub/agency-creation/sm/01-download-hiiclub.webp" srcSet="tutorials/hiiclub/agency-creation/sm/01-download-hiiclub.webp 480w, tutorials/hiiclub/agency-creation/01-download-hiiclub.webp 916w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="832" alt="Step 1: Hiiclub invitation page with the Download Hiiclub button highlighted" loading="eager" decoding="async" />
                </button>
                <p className="tut-cap">Open your invitation link and tap Download Hiiclub.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">2</span><span className="tut-title-text">Sign in with Google</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-creation/02-sign-in-with-google.webp" data-alt="Step 2: Hiiclub sign-in screen with the Google button highlighted" aria-label="View larger: step 2, Sign in with Google">
                  <img src="tutorials/hiiclub/agency-creation/sm/02-sign-in-with-google.webp" srcSet="tutorials/hiiclub/agency-creation/sm/02-sign-in-with-google.webp 480w, tutorials/hiiclub/agency-creation/02-sign-in-with-google.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="786" alt="Step 2: Hiiclub sign-in screen with the Google button highlighted" loading="eager" decoding="async" />
                </button>
                <p className="tut-cap">Open Hiiclub and tap Google to sign in.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">3</span><span className="tut-title-text">Choose an account</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-creation/03-choose-an-account.webp" data-alt="Step 3: Google account chooser for signing in to Hiiclub" aria-label="View larger: step 3, Choose an account">
                  <img src="tutorials/hiiclub/agency-creation/sm/03-choose-an-account.webp" srcSet="tutorials/hiiclub/agency-creation/sm/03-choose-an-account.webp 480w, tutorials/hiiclub/agency-creation/03-choose-an-account.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="786" alt="Step 3: Google account chooser for signing in to Hiiclub" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Choose your Google account to continue.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">4</span><span className="tut-title-text">Add your details</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-creation/04-add-your-details.webp" data-alt="Step 4: Hiiclub profile form for choosing gender and date of birth" aria-label="View larger: step 4, Add your details">
                  <img src="tutorials/hiiclub/agency-creation/sm/04-add-your-details.webp" srcSet="tutorials/hiiclub/agency-creation/sm/04-add-your-details.webp 480w, tutorials/hiiclub/agency-creation/04-add-your-details.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="786" alt="Step 4: Hiiclub profile form for choosing gender and date of birth" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Select your gender and date of birth, then tap Next.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">5</span><span className="tut-title-text">Find your UID</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-creation/05-find-your-uid.webp" data-alt="Step 5: Hiiclub profile page showing where to find your UID" aria-label="View larger: step 5, Find your UID">
                  <img src="tutorials/hiiclub/agency-creation/sm/05-find-your-uid.webp" srcSet="tutorials/hiiclub/agency-creation/sm/05-find-your-uid.webp 480w, tutorials/hiiclub/agency-creation/05-find-your-uid.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="787" alt="Step 5: Hiiclub profile page showing where to find your UID" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Open your profile and find your UID.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">6</span><span className="tut-title-text">Enter your UID</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-creation/06-enter-your-uid.webp" data-alt="Step 6: Agency form with the Hiiclub UID field highlighted" aria-label="View larger: step 6, Enter your UID">
                  <img src="tutorials/hiiclub/agency-creation/sm/06-enter-your-uid.webp" srcSet="tutorials/hiiclub/agency-creation/sm/06-enter-your-uid.webp 480w, tutorials/hiiclub/agency-creation/06-enter-your-uid.webp 916w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="832" alt="Step 6: Agency form with the Hiiclub UID field highlighted" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Enter the same UID on the agency form.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">7</span><span className="tut-title-text">Create login details</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-creation/07-create-login-details.webp" data-alt="Step 7: Agency form fields for username, password and re-enter password" aria-label="View larger: step 7, Create login details">
                  <img src="tutorials/hiiclub/agency-creation/sm/07-create-login-details.webp" srcSet="tutorials/hiiclub/agency-creation/sm/07-create-login-details.webp 480w, tutorials/hiiclub/agency-creation/07-create-login-details.webp 916w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="837" alt="Step 7: Agency form fields for username, password and re-enter password" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Enter a username and password, then re-enter the password.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">8</span><span className="tut-title-text">Add agency details</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-creation/08-add-agency-details.webp" data-alt="Step 8: Agency form fields for agency name and WhatsApp number" aria-label="View larger: step 8, Add agency details">
                  <img src="tutorials/hiiclub/agency-creation/sm/08-add-agency-details.webp" srcSet="tutorials/hiiclub/agency-creation/sm/08-add-agency-details.webp 480w, tutorials/hiiclub/agency-creation/08-add-agency-details.webp 916w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="833" alt="Step 8: Agency form fields for agency name and WhatsApp number" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Enter your agency name and WhatsApp number.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">9</span><span className="tut-title-text">Request a code</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-creation/09-request-a-code.webp" data-alt="Step 9: Agency form with the Send button for the verification code" aria-label="View larger: step 9, Request a code">
                  <img src="tutorials/hiiclub/agency-creation/sm/09-request-a-code.webp" srcSet="tutorials/hiiclub/agency-creation/sm/09-request-a-code.webp 480w, tutorials/hiiclub/agency-creation/09-request-a-code.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="787" alt="Step 9: Agency form with the Send button for the verification code" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Tap Send to get a verification code.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">10</span><span className="tut-title-text">Verify and bind</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-creation/10-verify-and-bind.webp" data-alt="Step 10: Verification code entered and the Bind button highlighted" aria-label="View larger: step 10, Verify and bind">
                  <img src="tutorials/hiiclub/agency-creation/sm/10-verify-and-bind.webp" srcSet="tutorials/hiiclub/agency-creation/sm/10-verify-and-bind.webp 480w, tutorials/hiiclub/agency-creation/10-verify-and-bind.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="787" alt="Step 10: Verification code entered and the Bind button highlighted" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Enter the code, check your details, then tap Bind.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">11</span><span className="tut-title-text">Open agency login</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-creation/11-open-agency-login.webp" data-alt="Step 11: Agency created success message with the Login button" aria-label="View larger: step 11, Open agency login">
                  <img src="tutorials/hiiclub/agency-creation/sm/11-open-agency-login.webp" srcSet="tutorials/hiiclub/agency-creation/sm/11-open-agency-login.webp 480w, tutorials/hiiclub/agency-creation/11-open-agency-login.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="787" alt="Step 11: Agency created success message with the Login button" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">When the success message appears, tap Login.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">12</span><span className="tut-title-text">Invite hosts and sub-agents</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-creation/12-invite-hosts-and-sub-agents.webp" data-alt="Step 12: Agency dashboard with copy-link buttons for inviting hosts and sub-agents" aria-label="View larger: step 12, Invite hosts and sub-agents">
                  <img src="tutorials/hiiclub/agency-creation/sm/12-invite-hosts-and-sub-agents.webp" srcSet="tutorials/hiiclub/agency-creation/sm/12-invite-hosts-and-sub-agents.webp 480w, tutorials/hiiclub/agency-creation/12-invite-hosts-and-sub-agents.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="787" alt="Step 12: Agency dashboard with copy-link buttons for inviting hosts and sub-agents" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Copy the invite link for hosts or sub-agents.</p>
              </li>
            </ol>
            <div className="center-actions">
              <a href="https://oms.hiiclub.live/h5/agency-register?parent_invite_code=w0RUL8" className="btn btn-primary" target="_blank" rel="noopener noreferrer" data-cta="agency-apply-external">Open agency application</a>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#FFFFFF" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#6E0D33"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* PHOTO GUIDE: withdraw-salary */}
        <section id="withdraw-salary" className="section-light" aria-labelledby="withdraw-salary-heading">
          <div className="container">
            <div className="section-header">
              <h2 id="withdraw-salary-heading">How to Withdraw Hiiclub Agency Salary</h2>
            </div>
            <ol className="tut-grid" aria-label="How to Withdraw Hiiclub Agency Salary steps">
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">1</span><span className="tut-title-text">Open Hiiclub</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-withdrawal/01-open-hiiclub.webp" data-alt="Step 1: Opening the Hiiclub app on the phone home screen" aria-label="View larger: step 1, Open Hiiclub">
                  <img src="tutorials/hiiclub/agency-withdrawal/sm/01-open-hiiclub.webp" srcSet="tutorials/hiiclub/agency-withdrawal/sm/01-open-hiiclub.webp 480w, tutorials/hiiclub/agency-withdrawal/01-open-hiiclub.webp 916w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="831" alt="Step 1: Opening the Hiiclub app on the phone home screen" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Open the Hiiclub app.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">2</span><span className="tut-title-text">Tap Me</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-withdrawal/02-tap-me.webp" data-alt="Step 2: Hiiclub app with the Me tab highlighted in the bottom-right corner" aria-label="View larger: step 2, Tap Me">
                  <img src="tutorials/hiiclub/agency-withdrawal/sm/02-tap-me.webp" srcSet="tutorials/hiiclub/agency-withdrawal/sm/02-tap-me.webp 480w, tutorials/hiiclub/agency-withdrawal/02-tap-me.webp 916w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="827" alt="Step 2: Hiiclub app with the Me tab highlighted in the bottom-right corner" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Tap Me in the bottom-right corner.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">3</span><span className="tut-title-text">Tap Exchange</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-withdrawal/03-tap-exchange.webp" data-alt="Step 3: Me page with the Exchange button highlighted next to agency salary beans" aria-label="View larger: step 3, Tap Exchange">
                  <img src="tutorials/hiiclub/agency-withdrawal/sm/03-tap-exchange.webp" srcSet="tutorials/hiiclub/agency-withdrawal/sm/03-tap-exchange.webp 480w, tutorials/hiiclub/agency-withdrawal/03-tap-exchange.webp 992w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="718" alt="Step 3: Me page with the Exchange button highlighted next to agency salary beans" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">On the Me page, tap Exchange.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">4</span><span className="tut-title-text">Confirm exchange</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-withdrawal/04-confirm-exchange.webp" data-alt="Step 4: Exchange pop-up for entering beans, with the Confirm exchange button" aria-label="View larger: step 4, Confirm exchange">
                  <img src="tutorials/hiiclub/agency-withdrawal/sm/04-confirm-exchange.webp" srcSet="tutorials/hiiclub/agency-withdrawal/sm/04-confirm-exchange.webp 480w, tutorials/hiiclub/agency-withdrawal/04-confirm-exchange.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="794" alt="Step 4: Exchange pop-up for entering beans, with the Confirm exchange button" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Enter the beans to exchange, then tap Confirm exchange.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">5</span><span className="tut-title-text">Tap My Earning</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-withdrawal/05-tap-my-earning.webp" data-alt="Step 5: Me page with the My Earning option highlighted" aria-label="View larger: step 5, Tap My Earning">
                  <img src="tutorials/hiiclub/agency-withdrawal/sm/05-tap-my-earning.webp" srcSet="tutorials/hiiclub/agency-withdrawal/sm/05-tap-my-earning.webp 480w, tutorials/hiiclub/agency-withdrawal/05-tap-my-earning.webp 992w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="715" alt="Step 5: Me page with the My Earning option highlighted" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Return to Me, then tap My Earning.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">6</span><span className="tut-title-text">Tap Cash out</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-withdrawal/06-tap-cash-out.webp" data-alt="Step 6: My Earning page with the Cash out button highlighted" aria-label="View larger: step 6, Tap Cash out">
                  <img src="tutorials/hiiclub/agency-withdrawal/sm/06-tap-cash-out.webp" srcSet="tutorials/hiiclub/agency-withdrawal/sm/06-tap-cash-out.webp 480w, tutorials/hiiclub/agency-withdrawal/06-tap-cash-out.webp 992w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="705" alt="Step 6: My Earning page with the Cash out button highlighted" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Now tap Cash out.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">7</span><span className="tut-title-text">Enter account details</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-withdrawal/07-enter-account-details.webp" data-alt="Step 7: Cash Out form for account name, account number, IFSC, mobile and email" aria-label="View larger: step 7, Enter account details">
                  <img src="tutorials/hiiclub/agency-withdrawal/sm/07-enter-account-details.webp" srcSet="tutorials/hiiclub/agency-withdrawal/sm/07-enter-account-details.webp 480w, tutorials/hiiclub/agency-withdrawal/07-enter-account-details.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="793" alt="Step 7: Cash Out form for account name, account number, IFSC, mobile and email" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Enter your own bank and contact details.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">8</span><span className="tut-title-text">Enter amount and cash out</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/agency-withdrawal/08-enter-amount-and-cash-out.webp" data-alt="Step 8: Cash Out form with the amount field and the Cash Out button highlighted" aria-label="View larger: step 8, Enter amount and cash out">
                  <img src="tutorials/hiiclub/agency-withdrawal/sm/08-enter-amount-and-cash-out.webp" srcSet="tutorials/hiiclub/agency-withdrawal/sm/08-enter-amount-and-cash-out.webp 480w, tutorials/hiiclub/agency-withdrawal/08-enter-amount-and-cash-out.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="790" alt="Step 8: Cash Out form with the amount field and the Cash Out button highlighted" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Enter the amount, check your details, then tap Cash Out.</p>
              </li>
            </ol>
            <div className="center-actions">
              <a href="https://wa.me/919233262700?text=Hi%2C%20I%20have%20a%20question%20about%20Hiiclub%20agency%20commission%20or%20settlement." className="btn btn-secondary" target="_blank" rel="noopener noreferrer" data-cta="agency-whatsapp-help">Ask about withdrawals on WhatsApp</a>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#6E0D33" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#E0184A"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* PHOTO GUIDE: create-host */}
        <section id="create-host" aria-labelledby="create-host-heading">
          <div className="container">
            <div className="section-header">
              <h2 id="create-host-heading">How to Create Hiiclub Host ID</h2>
            </div>
            <div className="tut-start">
              <p className="tut-start-label"><span className="tut-num" aria-hidden="true">&#10003;</span> First, open the registration link</p>
              <a href="https://www.theamigas.com/agency-anchor-invite?union_invite_code=w0RUL8" className="btn btn-primary" target="_blank" rel="noopener noreferrer" data-cta="host-apply-external">Host registration link</a>
              <p className="tut-start-next">This link includes our agency invite code. Then follow the steps below.</p>
            </div>
            <ol className="tut-grid" aria-label="How to Create Hiiclub Host ID steps">
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">1</span><span className="tut-title-text">Open the invitation link</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/host-registration/01-open-the-invitation-link.webp" data-alt="Step 1: Host invitation page with the Download button highlighted" aria-label="View larger: step 1, Open the invitation link">
                  <img src="tutorials/hiiclub/host-registration/sm/01-open-the-invitation-link.webp" srcSet="tutorials/hiiclub/host-registration/sm/01-open-the-invitation-link.webp 480w, tutorials/hiiclub/host-registration/01-open-the-invitation-link.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="754" alt="Step 1: Host invitation page with the Download button highlighted" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Open your host invitation link and tap Download.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">2</span><span className="tut-title-text">Download the app</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/host-registration/02-download-the-app.webp" data-alt="Step 2: Download confirmation pop-up with the Download button" aria-label="View larger: step 2, Download the app">
                  <img src="tutorials/hiiclub/host-registration/sm/02-download-the-app.webp" srcSet="tutorials/hiiclub/host-registration/sm/02-download-the-app.webp 480w, tutorials/hiiclub/host-registration/02-download-the-app.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="748" alt="Step 2: Download confirmation pop-up with the Download button" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Tap Download to confirm.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">3</span><span className="tut-title-text">Install Hiiclub</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/host-registration/03-install-hiiclub.webp" data-alt="Step 3: Android install prompt with the Install button highlighted" aria-label="View larger: step 3, Install Hiiclub">
                  <img src="tutorials/hiiclub/host-registration/sm/03-install-hiiclub.webp" srcSet="tutorials/hiiclub/host-registration/sm/03-install-hiiclub.webp 480w, tutorials/hiiclub/host-registration/03-install-hiiclub.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="767" alt="Step 3: Android install prompt with the Install button highlighted" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Tap Install and wait for it to finish.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">4</span><span className="tut-title-text">Open Hiiclub</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/host-registration/04-open-hiiclub.webp" data-alt="Step 4: Hiiclub app opening screen" aria-label="View larger: step 4, Open Hiiclub">
                  <img src="tutorials/hiiclub/host-registration/sm/04-open-hiiclub.webp" srcSet="tutorials/hiiclub/host-registration/sm/04-open-hiiclub.webp 480w, tutorials/hiiclub/host-registration/04-open-hiiclub.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="771" alt="Step 4: Hiiclub app opening screen" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Open the Hiiclub app.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">5</span><span className="tut-title-text">Sign in with Google</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/host-registration/05-sign-in-with-google.webp" data-alt="Step 5: Hiiclub sign-in screen with the Google option highlighted" aria-label="View larger: step 5, Sign in with Google">
                  <img src="tutorials/hiiclub/host-registration/sm/05-sign-in-with-google.webp" srcSet="tutorials/hiiclub/host-registration/sm/05-sign-in-with-google.webp 480w, tutorials/hiiclub/host-registration/05-sign-in-with-google.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="746" alt="Step 5: Hiiclub sign-in screen with the Google option highlighted" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Tap Sign in with Google.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">6</span><span className="tut-title-text">Choose your account</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/host-registration/06-choose-your-account.webp" data-alt="Step 6: Google account chooser for signing in to Hiiclub" aria-label="View larger: step 6, Choose your account">
                  <img src="tutorials/hiiclub/host-registration/sm/06-choose-your-account.webp" srcSet="tutorials/hiiclub/host-registration/sm/06-choose-your-account.webp 480w, tutorials/hiiclub/host-registration/06-choose-your-account.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="747" alt="Step 6: Google account chooser for signing in to Hiiclub" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Choose your Google account.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">7</span><span className="tut-title-text">Review permissions</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/host-registration/07-review-permissions.webp" data-alt="Step 7: Hiiclub permissions screen with the Allow all button" aria-label="View larger: step 7, Review permissions">
                  <img src="tutorials/hiiclub/host-registration/sm/07-review-permissions.webp" srcSet="tutorials/hiiclub/host-registration/sm/07-review-permissions.webp 480w, tutorials/hiiclub/host-registration/07-review-permissions.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="747" alt="Step 7: Hiiclub permissions screen with the Allow all button" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Review the permissions, then tap Allow all.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">8</span><span className="tut-title-text">Allow camera access</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/host-registration/08-allow-camera-access.webp" data-alt="Step 8: Camera permission prompt with While using the app highlighted" aria-label="View larger: step 8, Allow camera access">
                  <img src="tutorials/hiiclub/host-registration/sm/08-allow-camera-access.webp" srcSet="tutorials/hiiclub/host-registration/sm/08-allow-camera-access.webp 480w, tutorials/hiiclub/host-registration/08-allow-camera-access.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="755" alt="Step 8: Camera permission prompt with While using the app highlighted" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Tap While using the app to allow the camera.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">9</span><span className="tut-title-text">Enter your details</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/host-registration/09-enter-your-details.webp" data-alt="Step 9: Complete your profile screen for entering your details" aria-label="View larger: step 9, Enter your details">
                  <img src="tutorials/hiiclub/host-registration/sm/09-enter-your-details.webp" srcSet="tutorials/hiiclub/host-registration/sm/09-enter-your-details.webp 480w, tutorials/hiiclub/host-registration/09-enter-your-details.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="758" alt="Step 9: Complete your profile screen for entering your details" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Fill in your profile details.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">10</span><span className="tut-title-text">Add your profile photo</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/host-registration/10-add-your-profile-photo.webp" data-alt="Step 10: Complete your profile screen for adding a profile photo" aria-label="View larger: step 10, Add your profile photo">
                  <img src="tutorials/hiiclub/host-registration/sm/10-add-your-profile-photo.webp" srcSet="tutorials/hiiclub/host-registration/sm/10-add-your-profile-photo.webp 480w, tutorials/hiiclub/host-registration/10-add-your-profile-photo.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="751" alt="Step 10: Complete your profile screen for adding a profile photo" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Upload a clear photo of yourself.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">11</span><span className="tut-title-text">Add album photos</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/host-registration/11-add-album-photos.webp" data-alt="Step 11: Complete your profile screen for adding album photos" aria-label="View larger: step 11, Add album photos">
                  <img src="tutorials/hiiclub/host-registration/sm/11-add-album-photos.webp" srcSet="tutorials/hiiclub/host-registration/sm/11-add-album-photos.webp 480w, tutorials/hiiclub/host-registration/11-add-album-photos.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="750" alt="Step 11: Complete your profile screen for adding album photos" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Add more photos to your album.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">12</span><span className="tut-title-text">Add an introduction video</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/host-registration/12-add-an-introduction-video.webp" data-alt="Step 12: Complete your profile screen for adding an introduction video" aria-label="View larger: step 12, Add an introduction video">
                  <img src="tutorials/hiiclub/host-registration/sm/12-add-an-introduction-video.webp" srcSet="tutorials/hiiclub/host-registration/sm/12-add-an-introduction-video.webp 480w, tutorials/hiiclub/host-registration/12-add-an-introduction-video.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="760" alt="Step 12: Complete your profile screen for adding an introduction video" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Add a short introduction video.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">13</span><span className="tut-title-text">Write your bio</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/host-registration/13-write-your-bio.webp" data-alt="Step 13: Complete your profile screen for writing your bio" aria-label="View larger: step 13, Write your bio">
                  <img src="tutorials/hiiclub/host-registration/sm/13-write-your-bio.webp" srcSet="tutorials/hiiclub/host-registration/sm/13-write-your-bio.webp 480w, tutorials/hiiclub/host-registration/13-write-your-bio.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="757" alt="Step 13: Complete your profile screen for writing your bio" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Write a short bio about yourself.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">14</span><span className="tut-title-text">Complete the interview</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/host-registration/14-complete-the-interview.webp" data-alt="Step 14: Incoming interview video call screen" aria-label="View larger: step 14, Complete the interview">
                  <img src="tutorials/hiiclub/host-registration/sm/14-complete-the-interview.webp" srcSet="tutorials/hiiclub/host-registration/sm/14-complete-the-interview.webp 480w, tutorials/hiiclub/host-registration/14-complete-the-interview.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="758" alt="Step 14: Incoming interview video call screen" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Answer the interview call and follow the instructions.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">15</span><span className="tut-title-text">Wait for review</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/host-registration/15-wait-for-review.webp" data-alt="Step 15: Profile submitted and waiting for review" aria-label="View larger: step 15, Wait for review">
                  <img src="tutorials/hiiclub/host-registration/sm/15-wait-for-review.webp" srcSet="tutorials/hiiclub/host-registration/sm/15-wait-for-review.webp 480w, tutorials/hiiclub/host-registration/15-wait-for-review.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="764" alt="Step 15: Profile submitted and waiting for review" loading="lazy" decoding="async" />
                </button>
                <p className="tut-cap">Wait while your profile is reviewed.</p>
              </li>
            </ol>
            <div className="center-actions">
              <a href="https://www.theamigas.com/agency-anchor-invite?union_invite_code=w0RUL8" className="btn btn-primary" target="_blank" rel="noopener noreferrer" data-cta="host-apply-external">Open host application</a>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#E0184A" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#FFFFFF"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* GUIDE HUB */}
        <section aria-label="Guide list">
          <div className="container">
            <div className="guide-group">
              <h2 id="guides-1">Agency guides</h2>
              <div className="blog-grid">
                <a className="blog-card" href="/join-as-agency.html#create-agency">
                  <div className="blog-thumb">
                    <span className="blog-num" aria-hidden="true">01</span>
                    <h3>How to apply for a Hiiclub agency</h3>
                  </div>
                  <div className="blog-body">
                    <p>The four application steps, where the form opens, and what to save after you submit.</p>
                    <span className="blog-tag">Agency</span>
                    <span className="blog-more" aria-hidden="true">Read guide &rarr;</span>
                  </div>
                </a>
                <a className="blog-card" href="/join-as-agency.html#role">
                  <div className="blog-thumb">
                    <span className="blog-num" aria-hidden="true">02</span>
                    <h3>What a Hiiclub agency does</h3>
                  </div>
                  <div className="blog-body">
                    <p>Responsibilities for building and supporting a host team, and the recruiting rules to follow.</p>
                    <span className="blog-tag">Agency</span>
                    <span className="blog-more" aria-hidden="true">Read guide &rarr;</span>
                  </div>
                </a>
                <a className="blog-card" href="/join-as-agency.html#commission">
                  <div className="blog-thumb">
                    <span className="blog-num" aria-hidden="true">03</span>
                    <h3>Hiiclub agency commission tiers</h3>
                  </div>
                  <div className="blog-body">
                    <p>The seven commission levels from the supplied policy, and what to confirm in your dashboard.</p>
                    <span className="blog-tag">Commission</span>
                    <span className="blog-more" aria-hidden="true">Read guide &rarr;</span>
                  </div>
                </a>
                <a className="blog-card" href="/join-as-agency.html#settlement">
                  <div className="blog-thumb">
                    <span className="blog-num" aria-hidden="true">04</span>
                    <h3>Weekly settlement and agency withdrawals</h3>
                  </div>
                  <div className="blog-body">
                    <p>How the supplied policy describes the Monday-to-Sunday settlement week and agency withdrawals.</p>
                    <span className="blog-tag">Payments</span>
                    <span className="blog-more" aria-hidden="true">Read guide &rarr;</span>
                  </div>
                </a>
                <a className="blog-card" href="/join-as-agency.html#hosts">
                  <div className="blog-thumb">
                    <span className="blog-num" aria-hidden="true">05</span>
                    <h3>Onboarding hosts to your agency</h3>
                  </div>
                  <div className="blog-body">
                    <p>How to give each new host a clean start, from age checks to confirming they appear in your account.</p>
                    <span className="blog-tag">Agency</span>
                    <span className="blog-more" aria-hidden="true">Read guide &rarr;</span>
                  </div>
                </a>
              </div>
            </div>
            <div className="guide-group">
              <h2 id="guides-2">Host guides</h2>
              <div className="blog-grid">
                <a className="blog-card" href="/join-as-host.html#requirements">
                  <div className="blog-thumb">
                    <span className="blog-num" aria-hidden="true">06</span>
                    <h3>Hiiclub host requirements</h3>
                  </div>
                  <div className="blog-body">
                    <p>Age, device, profile and rules to check before you apply as a host.</p>
                    <span className="blog-tag">Host</span>
                    <span className="blog-more" aria-hidden="true">Read guide &rarr;</span>
                  </div>
                </a>
                <a className="blog-card" href="/join-as-host.html#create-host">
                  <div className="blog-thumb">
                    <span className="blog-num" aria-hidden="true">07</span>
                    <h3>How to register as a Hiiclub host</h3>
                  </div>
                  <div className="blog-body">
                    <p>Step-by-step host application, matching the link on the host page.</p>
                    <span className="blog-tag">Host</span>
                    <span className="blog-more" aria-hidden="true">Read guide &rarr;</span>
                  </div>
                </a>
                <a className="blog-card" href="/join-as-host.html#verification">
                  <div className="blog-thumb">
                    <span className="blog-num" aria-hidden="true">08</span>
                    <h3>Host profile and identity verification</h3>
                  </div>
                  <div className="blog-body">
                    <p>What to expect from in-app checks, and what never to share in chat.</p>
                    <span className="blog-tag">Host</span>
                    <span className="blog-more" aria-hidden="true">Read guide &rarr;</span>
                  </div>
                </a>
                <a className="blog-card" href="/join-as-host.html#earnings">
                  <div className="blog-thumb">
                    <span className="blog-num" aria-hidden="true">09</span>
                    <h3>Hiiclub host call rates and beans</h3>
                  </div>
                  <div className="blog-body">
                    <p>Video-call rates by call duration from the supplied policy, with what the figures do and do not mean.</p>
                    <span className="blog-tag">Earnings</span>
                    <span className="blog-more" aria-hidden="true">Read guide &rarr;</span>
                  </div>
                </a>
              </div>
            </div>
            <div className="guide-group">
              <h2 id="guides-3">Account access and support</h2>
              <div className="blog-grid">
                <a className="blog-card" href="/#agency-login">
                  <div className="blog-thumb">
                    <span className="blog-num" aria-hidden="true">10</span>
                    <h3>Hiiclub agency login and OMS help</h3>
                  </div>
                  <div className="blog-body">
                    <p>Where existing agencies sign in, what to do if you are locked out, and why this site has no login.</p>
                    <span className="blog-tag">Login</span>
                    <span className="blog-more" aria-hidden="true">Read guide &rarr;</span>
                  </div>
                </a>
                <a className="blog-card" href="/#agency-vs-host">
                  <div className="blog-thumb">
                    <span className="blog-num" aria-hidden="true">11</span>
                    <h3>Agency or host: which route fits you?</h3>
                  </div>
                  <div className="blog-body">
                    <p>A side-by-side comparison of the two roles before you apply.</p>
                    <span className="blog-tag">Getting started</span>
                    <span className="blog-more" aria-hidden="true">Read guide &rarr;</span>
                  </div>
                </a>
                <a className="blog-card" href="/safe-hiiclub-registration.html">
                  <div className="blog-thumb">
                    <span className="blog-num" aria-hidden="true">12</span>
                    <h3>How to check a Hiiclub registration link before you apply</h3>
                  </div>
                  <div className="blog-body">
                    <p>Check web addresses, invite codes, fees and OTP requests before you share any details.</p>
                    <span className="blog-tag">Safety</span>
                    <span className="blog-more" aria-hidden="true">Read guide &rarr;</span>
                  </div>
                </a>
                <a className="blog-card" href="/contact-us.html#whatsapp">
                  <div className="blog-thumb">
                    <span className="blog-num" aria-hidden="true">13</span>
                    <h3>Contact WhatsApp support</h3>
                  </div>
                  <div className="blog-body">
                    <p>What to include in your message, what not to send, and what we can and cannot help with.</p>
                    <span className="blog-tag">Support</span>
                    <span className="blog-more" aria-hidden="true">Read guide &rarr;</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#FFFFFF" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#6E0D33"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* CTA */}
        <section className="cta-section" aria-labelledby="blog-cta-heading">
          <div className="container">
            <h2 id="blog-cta-heading">Can&rsquo;t Find Your Answer?</h2>
            <p>Message our team on WhatsApp at +91 9233262700. Tell us whether your question is about an agency, a host, or account access.</p>
            <div className="btn-group">
              <a href="https://wa.me/919233262700" className="btn btn-primary" target="_blank" rel="noopener noreferrer" data-cta="guides-whatsapp">Chat on WhatsApp</a>
              <a href="/contact-us.html" className="btn btn-secondary">Contact page</a>
            </div>
          </div>
        </section>

      </main>
      <TutorialViewer />
    </SitePage>
  )
}
