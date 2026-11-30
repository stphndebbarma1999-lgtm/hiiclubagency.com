export function SiteFooter() {
  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="/" aria-label="Hiiclub Agency home">
              <img src="/logo-88.webp" alt="Hiiclub Agency logo" width="36" height="36" loading="lazy" className="f-logo" />
            </a>
            <p>Independent guidance for Hiiclub agency and host applicants. Explore registration, earnings information and dashboard support.<br />WhatsApp: <a href="https://wa.me/919233262700" target="_blank" rel="noopener noreferrer" data-cta="whatsapp-footer">+91 9233262700</a></p>
          </div>
          <div className="footer-col">
            <h2 className="footer-heading">Registration</h2>
            <ul>
              <li><a href="/join-as-agency.html">Agency application guide</a></li>
              <li><a href="/join-as-host.html">Host registration guide</a></li>
              <li><a href="/#agency-login">Agency login help</a></li>
              <li><a href="/blog.html">All guides</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h2 className="footer-heading">About &amp; Support</h2>
            <ul>
              <li><a href="/about-us.html">About this website</a></li>
              <li><a href="/contact-us.html">Contact support</a></li>
              <li><a href="/safe-hiiclub-registration.html">Check a link before applying</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Hiiclub Agency. All Rights Reserved.</p>
          <p className="disclaimer">This website is not the Hiiclub app publisher. Hiiclub names and trademarks belong to their respective owners.</p>
          <p className="disclaimer">Policy reference: the Hiiclub presentation supplied to this website. No effective date is shown. Confirm the terms applicable to your account before registration or withdrawal.</p>
        </div>
      </div>
    </footer>
  )
}
