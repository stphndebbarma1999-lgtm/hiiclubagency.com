import { SitePage } from '../_components/site-page'
import { TutorialViewer } from '../_components/tutorial-viewer'

export const metadata = {
  "title": "Hiiclub Host Registration | Requirements & Support",
  "description": "Become a Hiiclub host with our step-by-step guide: download the app, complete your profile and pass the interview. See host requirements and call rates.",
  "robots": "index, follow",
  "alternates": {
    "canonical": "https://hiiclubagency.com/join-as-host.html"
  },
  "openGraph": {
    "type": "website",
    "url": "https://hiiclubagency.com/join-as-host.html",
    "title": "Hiiclub Host Registration | Requirements & Support",
    "description": "Become a Hiiclub host with our step-by-step guide: download the app, complete your profile and pass the interview. See host requirements and call rates.",
    "locale": "en_IN",
    "images": [
      "https://hiiclubagency.com/hero.png"
    ],
    "siteName": "Hiiclub Agency"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Hiiclub Host Registration | Requirements & Support",
    "description": "Become a Hiiclub host with our step-by-step guide: download the app, complete your profile and pass the interview. See host requirements and call rates.",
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
      "@id": "https://hiiclubagency.com/join-as-host.html#webpage",
      "url": "https://hiiclubagency.com/join-as-host.html",
      "name": "Hiiclub Host Registration | Requirements & Support",
      "description": "Become a Hiiclub host with our step-by-step guide: download the app, complete your profile and pass the interview. See host requirements and call rates.",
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
            "name": "Join as Host",
            "item": "https://hiiclubagency.com/join-as-host.html"
          }
        ]
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can I register as a Hiiclub host if I am under 18?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Host registration is for adults only, and we do not assist anyone under 18. Do not use another person’s details to get around the age requirement."
          }
        },
        {
          "@type": "Question",
          "name": "Is there a fixed income or salary for hosts?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No fixed salary is promised. The supplied policy lists call rates, gift earnings and task rewards, and earnings depend on qualifying activity and the applicable account rules. Confirm the details inside the app before you rely on them."
          }
        },
        {
          "@type": "Question",
          "name": "Can I apply through WhatsApp?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "WhatsApp is for help. To apply, use the host application form linked on this page. Sending us a message does not submit an application."
          }
        },
        {
          "@type": "Question",
          "name": "Why does the host form open on theamigas.com?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The host invitation page we link to is hosted on theamigas.com, outside this website. Check the address before entering details. If you are unsure whether you are on the right page, message us first."
          }
        },
        {
          "@type": "Question",
          "name": "What if my profile or identity verification fails?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The app makes verification decisions. Check that you followed its instructions exactly and used your own, clear details. We can explain the steps again, but we cannot override a decision."
          }
        },
        {
          "@type": "Question",
          "name": "I would rather recruit hosts than host myself. What should I do?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Then the agency route fits you better. Read the Hiiclub agency application guide."
          }
        }
      ]
    }
  ]
}

export default function Page() {
  return (
    <SitePage currentPath={"/join-as-host.html"} structuredData={structuredData} hero={{ src: "/hero-host-300.webp", srcSet: "/hero-host-300.webp 300w, /hero-host-600.webp 600w", sizes: "(max-width: 899px) 240px, 300px" }}>
      {/* Breadcrumb */}
      <nav className="breadcrumb-bar" aria-label="Breadcrumb">
        <div className="container">
          <ol className="breadcrumb">
            <li><a href="/">Home</a></li>
            <li><span className="sep" aria-hidden="true">›</span></li>
            <li><span className="current" aria-current="page">Join as Host</span></li>
          </ol>
        </div>
      </nav>

      <main id="main-content">

        {/* INNER HERO */}
        <section className="inner-hero has-pic" aria-labelledby="host-hero-heading">
          <div className="container hero-split">
            <div className="hero-text">
              <span className="section-tag">Host Registration</span>
              <h1 id="host-hero-heading">Join Hiiclub as a Host</h1>
              <p>Become a Hiiclub host with our step-by-step guide: download the app, complete your profile and pass the interview. Review host requirements, video-call rates and payment details.</p>
            </div>
            <div className="hero-pic">
              <span className="hero-spin">
                <img src="/hero-host-300.webp" srcSet="/hero-host-300.webp 300w, /hero-host-600.webp 600w" sizes="(max-width: 899px) 240px, 300px" alt="Hiiclub host on a video call with Host and Online status" width="300" height="368" loading="eager" fetchPriority="high" decoding="async" />
              </span>
            </div>
            <div className="hero-actions">
              <div className="btn-group">
                <a href="https://www.theamigas.com/agency-anchor-invite?union_invite_code=w0RUL8" className="btn btn-primary" target="_blank" rel="noopener noreferrer" data-cta="host-apply-external">Open host application</a>
                <a href="https://wa.me/919233262700?text=Hi%2C%20I%20have%20a%20question%20about%20Hiiclub%20host%20registration." className="btn btn-secondary" target="_blank" rel="noopener noreferrer" data-cta="host-whatsapp-help">Ask a question on WhatsApp</a>
              </div>
              <p className="ext-note">The host application opens on an external page at theamigas.com in a new tab. You submit it there, not on this website.</p>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "linear-gradient(90deg,#E8254F,#D4155E)" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#FFFFFF"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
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
                  <img src="tutorials/hiiclub/host-registration/sm/01-open-the-invitation-link.webp" srcSet="tutorials/hiiclub/host-registration/sm/01-open-the-invitation-link.webp 480w, tutorials/hiiclub/host-registration/01-open-the-invitation-link.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="754" alt="Step 1: Host invitation page with the Download button highlighted" loading="eager" decoding="async" />
                </button>
                <p className="tut-cap">Open your host invitation link and tap Download.</p>
              </li>
              <li className="tut-card">
                <h3 className="tut-title"><span className="tut-num" aria-hidden="true">2</span><span className="tut-title-text">Download the app</span></h3>
                <button type="button" className="tut-zoom" data-full="tutorials/hiiclub/host-registration/02-download-the-app.webp" data-alt="Step 2: Download confirmation pop-up with the Download button" aria-label="View larger: step 2, Download the app">
                  <img src="tutorials/hiiclub/host-registration/sm/02-download-the-app.webp" srcSet="tutorials/hiiclub/host-registration/sm/02-download-the-app.webp 480w, tutorials/hiiclub/host-registration/02-download-the-app.webp 941w" sizes="(max-width: 800px) 46vw, 370px" width="480" height="748" alt="Step 2: Download confirmation pop-up with the Download button" loading="eager" decoding="async" />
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

        {/* ON-PAGE CONTENTS */}
        <nav className="toc" aria-label="On this page">
          <div className="container">
            <ul>
              <li><a href="#requirements">Requirements</a></li>
              <li><a href="#verification">Verification</a></li>
              <li><a href="#earnings">Call rates</a></li>
              <li><a href="#support">Support</a></li>
              <li><a href="#faq">FAQs</a></li>
            </ul>
          </div>
        </nav>

        {/* REQUIREMENTS */}
        <section id="requirements" aria-labelledby="req-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">Requirements</span>
              <h2 id="req-heading">Hiiclub Host Requirements</h2>
              <p>Check these before you apply. Other conditions, such as activity expectations, are set by the app and can change, so we do not quote figures we cannot verify.</p>
            </div>
            <div className="check-grid">
              <div className="card">
                <h3>18 or over</h3>
                <p>Hosting is for adults. If you are under 18, do not apply. We will not help you register.</p>
              </div>
              <div className="card">
                <h3>A suitable smartphone</h3>
                <p>A phone that can install and run the current version of the app, plus a stable internet connection.</p>
              </div>
              <div className="card">
                <h3>Your own, accurate profile</h3>
                <p>Use your real details and photos of yourself. Profiles using someone else&rsquo;s identity or photos can be rejected or removed.</p>
              </div>
              <div className="card">
                <h3>Agree to the app&rsquo;s rules</h3>
                <p>Read the app&rsquo;s terms and community guidelines. They decide what is allowed during live chat.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#6E0D33" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#E0184A"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* VERIFICATION */}
        <section className="section-light" id="verification" aria-labelledby="verify-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">Verification</span>
              <h2 id="verify-heading">Profile and Identity Verification</h2>
            </div>
            <div className="prose">
              <p>The app may ask you to verify your profile or identity before you can host. These checks happen inside the app, and the app decides the result.</p>
              <ul className="benefits-list">
                <li>Complete verification only on the app&rsquo;s own screens, following its instructions exactly.</li>
                <li>Use your own identity, face and photos. Never borrow someone else&rsquo;s details or documents.</li>
                <li>The supplied policy requires your whole face to be visible during the interview. Not showing your whole face during calls or live streams is listed as a rule violation.</li>
                <li>Do not try to bypass checks or create several accounts. That can get an account blocked.</li>
                <li>We never ask you to send identity documents, passwords or OTPs on WhatsApp.</li>
              </ul>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#E0184A" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#FFFFFF"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* EARNINGS */}
        <section id="earnings" aria-labelledby="earn-heading">
          <div className="container narrow">
            <span className="section-tag">Earnings</span>
            <h2 id="earn-heading">Hiiclub Host Call Rates and Beans</h2>
            <p>The supplied Hiiclub policy lists these video-call rates by call duration. It states that 1,000 beans equal ₹1.</p>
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
            <p>The policy also describes gift earnings and task rewards, and higher-ranked hosts being able to change their call price. It does not promise a fixed monthly salary; earnings depend on qualifying activity and the applicable account rules.</p>
            <p className="policy-note">These rupee figures are conversions, not guaranteed income or confirmed take-home pay. Check the rate and conditions shown in your account. The document does not explain billing when a call crosses between duration bands. The presentation explains withdrawals through agency accounts and does not confirm a host self-withdrawal option, so check your payment arrangement before joining. Source: the Hiiclub policy presentation supplied to this website. No effective date is shown.</p>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#FFFFFF" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#6E0D33"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* SUPPORT */}
        <section className="section-light" id="support" aria-labelledby="support-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">Support</span>
              <h2 id="support-heading">Where to Get Help</h2>
            </div>
            <div className="grid-2">
              <div className="card">
                <h3>Our team on WhatsApp</h3>
                <ul className="benefits-list">
                  <li>Explaining the steps and requirements on this page</li>
                  <li>Helping you work out what an application still needs</li>
                  <li>Pointing you to the right page or support contact</li>
                </ul>
                <a href="https://wa.me/919233262700?text=Hi%2C%20I%20have%20a%20question%20about%20Hiiclub%20host%20registration." className="text-link" target="_blank" rel="noopener noreferrer" data-cta="host-whatsapp-help">Message +91 9233262700</a>
              </div>
              <div className="card">
                <h3>The app itself</h3>
                <ul className="benefits-list">
                  <li>Approval and verification decisions</li>
                  <li>Account access, restrictions and bans</li>
                  <li>Earnings, withdrawals and payment problems</li>
                </ul>
                <p>Use the app&rsquo;s in-app help or support options for these.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#6E0D33" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#E0184A"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* FAQ */}
        <section id="faq" aria-labelledby="host-faq-heading">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">FAQs</span>
              <h2 id="host-faq-heading">Hiiclub Host Registration FAQs</h2>
            </div>
            <div className="faq-list">
              <div className="faq-item">
                <button type="button" className="faq-q" id="host-faq-q1" aria-expanded="false" aria-controls="host-faq-a1">Can I register as a Hiiclub host if I am under 18? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="host-faq-a1" aria-labelledby="host-faq-q1"><p>No. Host registration is for adults only, and we do not assist anyone under 18. Do not use another person&rsquo;s details to get around the age requirement.</p></div>
              </div>
              <div className="faq-item">
                <button type="button" className="faq-q" id="host-faq-q2" aria-expanded="false" aria-controls="host-faq-a2">Is there a fixed income or salary for hosts? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="host-faq-a2" aria-labelledby="host-faq-q2"><p>No fixed salary is promised. The supplied policy lists call rates, gift earnings and task rewards, and earnings depend on qualifying activity and the applicable account rules. Confirm the details inside the app before you rely on them.</p></div>
              </div>
              <div className="faq-item">
                <button type="button" className="faq-q" id="host-faq-q3" aria-expanded="false" aria-controls="host-faq-a3">Can I apply through WhatsApp? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="host-faq-a3" aria-labelledby="host-faq-q3"><p>WhatsApp is for help. To apply, use the host application form linked on this page. Sending us a message does not submit an application.</p></div>
              </div>
              <div className="faq-item">
                <button type="button" className="faq-q" id="host-faq-q4" aria-expanded="false" aria-controls="host-faq-a4">Why does the host form open on theamigas.com? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="host-faq-a4" aria-labelledby="host-faq-q4"><p>The host invitation page we link to is hosted on theamigas.com, outside this website. Check the address before entering details. If you are unsure whether you are on the right page, message us first.</p></div>
              </div>
              <div className="faq-item">
                <button type="button" className="faq-q" id="host-faq-q5" aria-expanded="false" aria-controls="host-faq-a5">What if my profile or identity verification fails? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="host-faq-a5" aria-labelledby="host-faq-q5"><p>The app makes verification decisions. Check that you followed its instructions exactly and used your own, clear details. We can explain the steps again, but we cannot override a decision.</p></div>
              </div>
              <div className="faq-item">
                <button type="button" className="faq-q" id="host-faq-q6" aria-expanded="false" aria-controls="host-faq-a6">I would rather recruit hosts than host myself. What should I do? <span className="faq-ico" aria-hidden="true">+</span></button>
                <div className="faq-a" id="host-faq-a6" aria-labelledby="host-faq-q6"><p>Then the agency route fits you better. Read the <a href="/join-as-agency.html">Hiiclub agency application guide</a>.</p></div>
              </div>
            </div>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true" style={{ background: "#E0184A" }}><svg viewBox="0 0 2400 80" preserveAspectRatio="none" focusable="false"><path className="wave-b" d="M0 34 C 200 2 400 66 600 34 S 1000 2 1200 34 S 1600 66 1800 34 S 2200 2 2400 34 V 80 H 0 Z" fill="#FF5A7A" opacity="0.45"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42 V 80 H 0 Z" fill="#FFFFFF"></path><path className="wave-a" d="M0 42 C 150 8 350 76 600 42 S 1050 8 1200 42 S 1650 76 1800 42 S 2250 8 2400 42" fill="none" stroke="#FF9AB2" strokeOpacity="0.8" strokeWidth="2.5"></path></svg></div>
        {/* FINAL CTA */}
        <section className="cta-section" aria-labelledby="host-cta-heading">
          <div className="container">
            <h2 id="host-cta-heading">Ready to Apply as a Hiiclub Host?</h2>
            <p>Check the requirements above, then open the host application. If anything is unclear, ask us on WhatsApp first.</p>
            <div className="btn-group">
              <a href="https://www.theamigas.com/agency-anchor-invite?union_invite_code=w0RUL8" className="btn btn-primary" target="_blank" rel="noopener noreferrer" data-cta="host-apply-external">Open host application</a>
              <a href="https://wa.me/919233262700?text=Hi%2C%20I%20have%20a%20question%20about%20Hiiclub%20host%20registration." className="btn btn-secondary" target="_blank" rel="noopener noreferrer" data-cta="host-whatsapp-help">Ask on WhatsApp</a>
            </div>
          </div>
        </section>

      </main>
      <TutorialViewer />
    </SitePage>
  )
}
