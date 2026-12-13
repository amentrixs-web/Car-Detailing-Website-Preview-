import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/lib/site";

const services: [string, string][] = [
  ["Full interior & exterior detail", "/services/full-detail"],
  ["Ceramic coating", "/services/ceramic-coating"],
  ["Paint correction", "/services/paint-correction"],
  ["Paint protection film (PPF)", "/services/paint-protection-film"],
  ["Window tinting", "/services/window-tinting"],
  ["Mobile detailing", "/services/mobile-detailing"],
  ["Headlight restoration", "/services/headlight-restoration"],
  ["Odor & stain removal", "/services/odor-stain-removal"],
  ["Fleet detailing", "/fleet-detailing"],
];

export function Footer() {
  const [c0, c1, c2] = site.certifications;
  return (
    <footer className="aadf">
      <div className="aadf-in">
        <div>
          <Link href="/" aria-label={site.name}><Logo variant="stacked" /></Link>
          <p className="aadf-tag">
            What you drive should <span style={{ color: "#E23E3E" }}>turn heads every mile.</span>
          </p>
          <p className="aadf-cred">
            {site.licenseFull}
            <br />
            {c0} · {c2} · {c1}
          </p>
          <div className="aadf-soc">
            <a href={site.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V14h2.8v8h3.2z" /></svg>
            </a>
            <a href={site.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24"><path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.3-3.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z" /></svg>
            </a>
            <a href={site.youtube} aria-label="YouTube" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" /></svg>
            </a>
          </div>
        </div>

        <div>
          <h4>Contact</h4>
          <p style={{ margin: 0 }}>
            {site.street}
            <br />
            {site.cityStateZip}
          </p>
          <a className="aadf-phone" href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a>
          <br />
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <p style={{ margin: "14px 0 0" }}>
            {site.hours}
            <br />
            {site.hoursNote}
          </p>
          <a href="#aad-request" className="aad-b-red">FREE QUOTE</a>
        </div>

        <div>
          <h4>Services</h4>
          <ul>
            {services.map(([label, href]) => (
              <li key={href}><Link href={href}>{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Areas</h4>
          <ul>
            <li><Link href="/areas/austin-detailing">{site.primaryCity} detailing</Link></li>
            <li><Link href="/areas/houston-detailing">{site.secondaryCity} detailing</Link></li>
            <li><Link href="/areas-served">All areas we serve</Link></li>
          </ul>
          <h4 className="sp">Company</h4>
          <ul>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/recent-jobs-reviews">Projects</Link></li>
            <li><Link href="/#aad-faq">FAQ</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/contact-us">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="aadf-barwrap">
        <div className="aadf-bar">
          <span className="c">© {site.year} {site.legalName}. All rights reserved.</span>
          <span>
            <Link href={site.privacyUrl}>Privacy Policy</Link> · <Link href={site.termsUrl}>Terms &amp; Conditions</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
