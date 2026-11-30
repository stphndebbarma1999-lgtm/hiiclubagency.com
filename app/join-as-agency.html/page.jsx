import { SitePage } from '../_components/site-page'
import { TutorialViewer } from '../_components/tutorial-viewer'

export const metadata = {
  "title": "Hiiclub Agency Application | Steps & Requirements",
  "description": "Start your Hiiclub agency and invite hosts and sub-agents with step-by-step guides. See agency requirements, commission tiers and weekly payment details.",
  "robots": "index, follow",
  "alternates": {
    "canonical": "https://hiiclubagency.com/join-as-agency.html"
  },
  "openGraph": {
    "type": "website",
    "url": "https://hiiclubagency.com/join-as-agency.html",
    "title": "Hiiclub Agency Application | Steps & Requirements",
    "description": "Start your Hiiclub agency and invite hosts and sub-agents with step-by-step guides. See agency requirements, commission tiers and weekly payment details.",
    "locale": "en_IN",
    "images": [
      "https://hiiclubagency.com/hero.png"
    ],
    "siteName": "Hiiclub Agency"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Hiiclub Agency Application | Steps & Requirements",
    "description": "Start your Hiiclub agency and invite hosts and sub-agents with step-by-step guides. See agency requirements, commission tiers and weekly payment details.",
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
      "@type": "WebPage",
      "@id": "https://hiiclubagency.com/join-as-agency.html#webpage",
      "url": "https://hiiclubagency.com/join-as-agency.html",
      "name": "Hiiclub Agency Application | Steps & Requirements",
      "description": "Start your Hiiclub agency and invite hosts and sub-agents with step-by-step guides. See agency requirements, commission tiers and weekly payment details.",
      "isPartOf": {
        "@id": "https://hiiclubagency.com/#website"
      },
      "dateModified": "2026-11-29",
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
            "name": "Join as Agency",
            "item": "https://hiiclubagency.com/join-as-agency.html"
          }
        ]
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do I apply on this website or through WhatsApp?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Through the external application form linked on this page. WhatsApp is for questions and onboarding help. Sending us a message does not submit an application."
          }
        },
        {
          "@type": "Question",
          "name": "Why does the application open a different website?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The agency form is hosted on the Hiiclub agency system at oms.hiiclub.live, not on hiiclubagency.com, so it opens in a new tab. Check that the address starts with https://oms.hiiclub.live/ before you type anything."
          }
        },
        {
          "@type": "Question",
          "name": "Is there a fee to register a Hiiclub agency?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We have not been able to verify a current official fee policy, so we do not state one here. Read the application form and the app’s terms before paying anything, and never pay someone who promises guaranteed approval."
          }
        },
        {
          "@type": "Question",
          "name": "I have submitted an application. How do I check its status?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Watch for messages from the platform on the number you applied with. If you have not heard anything, message us with the name you applied under and the date, and we will help you work out the next step. Do not submit the same application again."
          }
        },
        {
          "@type": "Question",
          "name": "I already have an agency. Should I fill in this form again?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Use your existing sign-in route instead. See agency login help if you cannot find it."
          }
        },
        {
          "@type": "Question",
          "name": "What should I never share during registration?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Passwords, OTPs, and full bank or identity documents should only be entered on the app’s own verified screens. Never send them in a chat message to anyone, including us."
          }
        }
      ]
    }
  ]
}

export default function Page() {
  return (
    <SitePage currentPath={"/join-as-agency.html"} structuredData={structuredData} hero={{ src: "/hero-agency-300.webp", srcSet: "/hero-agency-300.webp 300w, /hero-agency-600.webp 600w", sizes: "(max-width: 899px) 240px, 300px" }}>
      {/* Breadcrumb */}
      <nav className="breadcrumb-bar" aria-label="Breadcrumb">
        <div className="container">
          <ol className="breadcrumb">
            <li><a href="/">Home</a></li>
            <li><span className="sep" aria-hidden="true">›</span></li>
            <li><span className="current" aria-current="page">Join as Agency</span></li>
          </ol>
        </div>
      </nav>

      <main id="main-content">

        {/* INNER HERO */}
        <section className="inner-hero has-pic" aria-labelledby="agency-hero-heading">
          <div className="container hero-split">
            <div className="hero-text">
              <span className="section-tag">Agency Application</span>
              <h1 id="agency-hero-heading">Start Your Hiiclub Agency</h1>
              <p>Start your Hiiclub agency and invite hosts and sub-agents with our step-by-step guides. Review agency requirements, commission tiers and weekly payment details.</p>
            </div>
            <div className="hero-pic">
              <span className="hero-spin">
                <img src="/hero-agency-300.webp" srcSet="/hero-agency-300.webp 300w, /hero-agency-600.webp 600w" sizes="(max-width: 899px) 240px, 300px" alt="Hiiclub agency screen with host profiles and team growth stats" width="300" height="362" loading="eager" fetchPriority="high" decoding="async" />
              </span>
            </div>
            <div className="hero-actions">
              <div className="btn-group">
                <a href="https://oms.hiiclub.live/h5/agency-register?parent_invite_code=w0RUL8" className="btn btn-primary" target="_blank" rel="noopener noreferrer" data-cta="agency-apply-external">Open agency application</a>
                <a href="https://wa.me/919233262700?text=Hi%2C%20I%20have%20a%20question%20about%20Hiiclub%20agency%20registration." className="btn btn-secondary" target="_blank" rel="noopener noreferrer" data-cta="agency-whatsapp-help">Ask a question on WhatsApp</a>
              </div>
              <p className="ext-note">The application opens the app&rsquo;s agency form on oms.hiiclub.live in a new tab. Already have an agency? <a className="text-link" href="/#agency-login">Agency login help</a>.</p>
            </div>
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

        {/* ON-PAGE CONTENTS */}
        <nav className="toc" aria-label="On this page">
          <div className="container">
            <ul>
              <li><a href="#role">Agency role</a></li>
              <li><a href="#before">Before you apply</a></li>
              <li><a href="#after">After you apply</a></li>
              <li><a href="#hosts">Onboarding hosts</a></li>
              <li><a href="#commission">Commission</a></li>
              <li><a href="#settlement">Settlement</a></li>
              <li><a href="#apply-or-login">Apply or log in?</a></li>
              <li><a href="#faq">FAQs</a></li>
            </ul>
          </div>
        </nav>

        {/* ROLE */}
        <section id="role" aria-labelledby="role-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">Your Role</span>
              <h2 id="role-heading">What a Hiiclub Agency Does</h2>
              <p>An agency brings hosts to the app and supports them. Before you apply, make sure these responsibilities suit you.</p>
            </div>
            <div className="grid-2">
              <div className="card">
                <h3>Building your team</h3>
                <ul className="benefits-list">
                  <li>Find adults who genuinely want to host, and explain the role honestly</li>
                  <li>Help each new host complete registration and any checks the app asks for</li>
                  <li>Keep a simple record of who joined your agency and when</li>
                </ul>
              </div>
              <div className="card">
                <h3>Supporting your hosts</h3>
                <ul className="benefits-list">
                  <li>Answer questions about app rules and point hosts to the right support</li>
                  <li>Follow team activity in the agency account the app provides</li>
                  <li>Read policy notices from the app and pass changes on to your hosts</li>
                </ul>
              </div>
            </div>
            <div className="notice">
              <p><strong>You are responsible for how you recruit.</strong> Never recruit anyone under 18, never promise income the app does not guarantee, and never ask hosts for their passwords or OTPs.</p>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#E0184A" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#FFFFFF"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* BEFORE YOU APPLY */}
        <section id="before" className="section-light" aria-labelledby="before-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">Eligibility</span>
              <h2 id="before-heading">Before You Apply: Eligibility and What to Prepare</h2>
              <p>The application form decides the exact fields, and it can change, so we do not publish a fixed list. Have these ready before you start.</p>
            </div>
            <div className="check-grid">
              <div className="card">
                <h3>Be 18 or over</h3>
                <p>We only assist adult applicants. The app&rsquo;s own terms may set further conditions; read them on the form.</p>
              </div>
              <div className="card">
                <h3>A mobile number you control</h3>
                <p>Use a number you will keep, because the platform may contact you on it. Add WhatsApp if you want our help.</p>
              </div>
              <div className="card">
                <h3>Details that match your ID</h3>
                <p>Enter your real name and details. If the platform asks for verification, mismatches can delay or block your application.</p>
              </div>
              <div className="card">
                <h3>Payout details, later</h3>
                <p>Add bank or payment details only when the app&rsquo;s own dashboard asks for them. Never send them in chat.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#FFFFFF" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#6E0D33"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* AFTER YOU APPLY */}
        <section id="after" aria-labelledby="after-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">After Submission</span>
              <h2 id="after-heading">What Happens After You Submit</h2>
            </div>
            <div className="prose">
              <p>The platform reviews your application. It may contact you, or ask for extra verification, on the number you applied with. Both the outcome and the timing are the platform&rsquo;s decision. We cannot guarantee approval or a deadline, and nobody outside the platform can.</p>
              <p>If your application is approved, you receive access to your agency account through the app&rsquo;s agency system. Save that sign-in route and use it every time; you do not need this website to log in.</p>
              <p>While you wait, do not submit duplicate applications. If nothing has happened after a while, <a className="text-link" href="https://wa.me/919233262700?text=Hi%2C%20I%20have%20a%20question%20about%20Hiiclub%20agency%20registration." target="_blank" rel="noopener noreferrer" data-cta="agency-whatsapp-help">message us on WhatsApp</a> with the name you applied under and the date, and we will help you check what is missing.</p>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#6E0D33" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#E0184A"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* ONBOARDING HOSTS */}
        <section className="section-light" id="hosts" aria-labelledby="hosts-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">Your Team</span>
              <h2 id="hosts-heading">Onboarding Hosts to Your Agency</h2>
              <p>A good start for each host saves you support time later.</p>
            </div>
            <div className="steps-grid">
              <div className="step-card">
                <h3>Confirm they are adults</h3>
                <p>Only onboard people aged 18 or over who can pass the app&rsquo;s own checks.</p>
              </div>
              <div className="step-card">
                <h3>Share the host guide</h3>
                <p>Send recruits the <a className="text-link" href="/join-as-host.html">host registration guide</a> so they know the requirements before they apply.</p>
              </div>
              <div className="step-card">
                <h3>Explain earnings honestly</h3>
                <p>Tell hosts that earnings follow the app&rsquo;s rules and are not guaranteed. Point them to the policy instead of quoting numbers.</p>
              </div>
              <div className="step-card">
                <h3>Check they appear in your account</h3>
                <p>After a host is approved, confirm they show in your agency account. Raise any mismatch with platform support quickly.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#E0184A" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#FFFFFF"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* COMMISSION */}
        <section id="commission" aria-labelledby="commission-heading">
          <div className="container narrow">
            <span className="section-tag">Commission</span>
            <h2 id="commission-heading">Hiiclub Agency Commission Tiers</h2>
            <p>The supplied policy links agency commission to the total video earnings of your hosts and sub-agencies, across seven levels.</p>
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
            <p className="policy-note">These are the figures printed in the source table, not newly defined earning ranges. Confirm the level rules and calculation in your dashboard before relying on an amount. Source: the Hiiclub policy presentation supplied to this website. No effective date is shown.</p>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#FFFFFF" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#6E0D33"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* SETTLEMENT */}
        <section className="section-light" id="settlement" aria-labelledby="settlement-heading">
          <div className="container narrow">
            <span className="section-tag">Payments</span>
            <h2 id="settlement-heading">Weekly Settlement and Agency Withdrawals</h2>
            <p>The supplied policy describes a Monday-to-Sunday settlement week in IST. Host income is transferred to the agency account at 00:00 on Monday, with weekly agency withdrawals by INR bank transfer.</p>
            <p>Your dashboard&rsquo;s Weekly Salary section is where the policy shows host earnings being checked.</p>
            <p className="policy-note">This is the agency-account credit schedule, not a guaranteed bank-arrival time. The presentation does not specify a withdrawal minimum, processing fee or bank-processing duration, and it does not establish direct host self-withdrawal. Confirm these details in the current dashboard. Source: the Hiiclub policy presentation supplied to this website. No effective date is shown.</p>
            <p style={{ marginTop: "16px" }}><a className="text-link" href="https://wa.me/919233262700?text=Hi%2C%20I%20have%20a%20question%20about%20Hiiclub%20agency%20commission%20or%20settlement." target="_blank" rel="noopener noreferrer" data-cta="agency-whatsapp-help">Ask us about commission or settlement</a></p>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#6E0D33" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#E0184A"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* APPLY OR LOGIN */}
        <section className="section-light" id="apply-or-login" aria-labelledby="route-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">Right Destination</span>
              <h2 id="route-heading">Apply or Log In? Where to Go</h2>
            </div>
            <div className="grid-2">
              <div className="card">
                <h3>I don&rsquo;t have an agency yet</h3>
                <p>Use the agency application form. It opens on oms.hiiclub.live.</p>
                <a href="https://oms.hiiclub.live/h5/agency-register?parent_invite_code=w0RUL8" className="text-link" target="_blank" rel="noopener noreferrer" data-cta="agency-apply-external">Open agency application</a>
              </div>
              <div className="card">
                <h3>I already have an agency</h3>
                <p>Do not apply again. Sign in through the route you were given when you were approved.</p>
                <a href="/#agency-login" className="text-link" data-cta="agency-login-help">Agency login help</a>
              </div>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#E0184A" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#FFFFFF"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* FAQ */}
        <section id="faq" aria-labelledby="ag-faq-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">FAQs</span>
              <h2 id="ag-faq-heading">Hiiclub Agency Application FAQs</h2>
            </div>
            <div className="faq-list">
              <div className="faq-item">
                <button type="button" className="faq-q" id="ag-faq-q1" aria-expanded="false" aria-controls="ag-faq-a1">Do I apply on this website or through WhatsApp? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="ag-faq-a1" aria-labelledby="ag-faq-q1"><p>Through the external application form linked on this page. WhatsApp is for questions and onboarding help. Sending us a message does not submit an application.</p></div>
              </div>
              <div className="faq-item">
                <button type="button" className="faq-q" id="ag-faq-q2" aria-expanded="false" aria-controls="ag-faq-a2">Why does the application open a different website? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="ag-faq-a2" aria-labelledby="ag-faq-q2"><p>The agency form is hosted on the Hiiclub agency system at oms.hiiclub.live, not on hiiclubagency.com, so it opens in a new tab. Check that the address starts with https://oms.hiiclub.live/ before you type anything.</p></div>
              </div>
              <div className="faq-item">
                <button type="button" className="faq-q" id="ag-faq-q3" aria-expanded="false" aria-controls="ag-faq-a3">Is there a fee to register a Hiiclub agency? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="ag-faq-a3" aria-labelledby="ag-faq-q3"><p>We have not been able to verify a current official fee policy, so we do not state one here. Read the application form and the app&rsquo;s terms before paying anything, and never pay someone who promises guaranteed approval.</p></div>
              </div>
              <div className="faq-item">
                <button type="button" className="faq-q" id="ag-faq-q4" aria-expanded="false" aria-controls="ag-faq-a4">I have submitted an application. How do I check its status? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="ag-faq-a4" aria-labelledby="ag-faq-q4"><p>Watch for messages from the platform on the number you applied with. If you have not heard anything, message us with the name you applied under and the date, and we will help you work out the next step. Do not submit the same application again.</p></div>
              </div>
              <div className="faq-item">
                <button type="button" className="faq-q" id="ag-faq-q5" aria-expanded="false" aria-controls="ag-faq-a5">I already have an agency. Should I fill in this form again? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="ag-faq-a5" aria-labelledby="ag-faq-q5"><p>No. Use your existing sign-in route instead. See <a href="/#agency-login">agency login help</a> if you cannot find it.</p></div>
              </div>
              <div className="faq-item">
                <button type="button" className="faq-q" id="ag-faq-q6" aria-expanded="false" aria-controls="ag-faq-a6">What should I never share during registration? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="ag-faq-a6" aria-labelledby="ag-faq-q6"><p>Passwords, OTPs, and full bank or identity documents should only be entered on the app&rsquo;s own verified screens. Never send them in a chat message to anyone, including us.</p></div>
              </div>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#FFFFFF" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#6E0D33"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* FINAL CTA */}
        <section className="cta-section" aria-labelledby="ag-cta-heading">
          <div className="container">
            <h2 id="ag-cta-heading">Ready to Apply for a Hiiclub Agency?</h2>
            <p>Check the requirements above, then open the application form. Our team can help on WhatsApp if anything is unclear.</p>
            <div className="btn-group">
              <a href="https://oms.hiiclub.live/h5/agency-register?parent_invite_code=w0RUL8" className="btn btn-primary" target="_blank" rel="noopener noreferrer" data-cta="agency-apply-external">Open agency application</a>
              <a href="https://wa.me/919233262700?text=Hi%2C%20I%20have%20a%20question%20about%20Hiiclub%20agency%20registration." className="btn btn-secondary" target="_blank" rel="noopener noreferrer" data-cta="agency-whatsapp-help">Ask on WhatsApp</a>
            </div>
          </div>
        </section>

      </main>
      <TutorialViewer />
    </SitePage>
  )
}
