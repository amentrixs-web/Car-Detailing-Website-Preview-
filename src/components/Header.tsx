"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { site } from "@/lib/site";

const serviceLinks = [
  ["Full Interior & Exterior Detail", "/services/full-detail"],
  ["Ceramic Coating", "/services/ceramic-coating"],
  ["Paint Protection Film (PPF)", "/services/paint-protection-film"],
  ["Paint Correction", "/services/paint-correction"],
  ["Window Tinting", "/services/window-tinting"],
  ["Mobile Detailing", "/services/mobile-detailing"],
  ["Headlight & Trim Restoration", "/services/headlight-restoration"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="aad-header">
      <div className="aad-header-in">
        <Link href="/" className="aad-logo" onClick={close} aria-label={`${site.name} home`}>
          <Logo />
        </Link>
        <button
          type="button"
          className="aad-burger"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
        </button>
        <div className={`aad-navwrap${open ? " open" : ""}`}>
          <ul className="aad-nav" onClick={(e) => { if ((e.target as HTMLElement).closest("a")) close(); }}>
            <li><Link href="/about">About</Link></li>
            <li>
              <Link href="/services">Services</Link>
              <ul className="aad-dd">
                <li>
                  <Link href="/services">Detailing &amp; Protection</Link>
                  <ul className="aad-fly">
                    {serviceLinks.map(([label, href]) => (
                      <li key={href}><Link href={href}>{label}</Link></li>
                    ))}
                  </ul>
                </li>
                <li><Link href="/fleet-detailing">Fleet &amp; Commercial</Link></li>
              </ul>
            </li>
            <li>
              <Link href="/areas-served">Areas</Link>
              <ul className="aad-dd">
                <li><Link href="/areas/austin-detailing">{site.primaryCity} Detailing</Link></li>
                <li><Link href="/areas/houston-detailing">{site.secondaryCity} Detailing</Link></li>
              </ul>
            </li>
            <li><Link href="/recent-jobs-reviews">Projects</Link></li>
            <li><Link href="/contact-us">Contact</Link></li>
          </ul>
          <a href="#aad-request" className="aad-hcta" onClick={close}>FREE QUOTE</a>
        </div>
      </div>
    </header>
  );
}
