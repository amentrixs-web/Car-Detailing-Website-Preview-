import Link from "next/link";
import { Estimator } from "@/components/Estimator";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { AreaMap } from "@/components/AreaMap";
import { RequestSection } from "@/components/RequestSection";
import { site, img, projects, reviews, faqs } from "@/lib/site";

const [c0, c1, c2] = site.certifications;

const services = [
  { title: "Full interior & exterior detail", href: "/services/full-detail", image: img.fullDetail, text: "Deep steam cleaning, leather conditioning, iron decontamination, and a crisp wax or sealant." },
  { title: "Paint correction", href: "/services/paint-correction", image: img.correction, text: "Single- and multi-stage machine polishing to remove swirl marks, haze, and light scratches." },
  { title: "Ceramic coating & PPF", href: "/services/ceramic-coating", image: img.ceramicPpf, text: "Long-term hydrophobic protection and self-healing rock-chip film for daily drivers and exotics." },
];

const tiles = [
  { title: "Ceramic coating", text: "2-year, 5-year, and lifetime-rated SiO2 protection", image: img.ceramic, href: "/services/ceramic-coating" },
  { title: "Paint protection film", text: "Self-healing XPEL clear bra for front clips and full bodies", image: img.ppf, href: "/services/paint-protection-film" },
  { title: "Window tint", text: "Ceramic heat-rejection film for glass and windshields", image: img.tint, href: "/services/window-tinting" },
  { title: "Interior protection", text: "Leather, fabric, and alcantara stain-repellent shields", image: img.interior, href: "/services/full-detail" },
];

const pillars = [
  ["Uncompromising Service", "A thorough paint inspection and a clear written quote before any work starts."],
  ["Unyielding Precision", "Multi-stage machine polishing and dust-free ceramic application in a climate-controlled bay."],
  ["Unshakable Grit", "Deep-clean decontamination from wheel barrels to headliners. We never mask swirls with fillers."],
  ["Undeniable Excellence", `Up to a ${site.warrantyYears}-year ceramic warranty backed by certified installers.`],
];

export default function HomePage() {
  return (
    <main>
      {/* 1. Hero */}
      <section className="aad-bleed aad-dark aad-hero">
        <div className="aad-hero-l">
          <h1 className="aad-eyebrow">Auto detailing and ceramic coating in {site.serviceAreaHeadline}</h1>
          <p className="aad-display">
            What you drive should <mark className="aad-accent">turn heads every mile.</mark>
          </p>
          <p className="lead">
            {site.name} is a {site.primaryCity}-based auto detailing studio for full-service detailing, paint correction, and ceramic coatings {site.serviceAreaSummary}. {site.licenseShort}, with up to a {site.warrantyYears}-year ceramic protection warranty.
          </p>
          <div className="aad-cta-row">
            <a href="#aad-request" className="aad-b-red">Book a free quote</a>
            <a href={`tel:${site.phoneE164}`} className="aad-b-line">Call {site.phoneDisplay}</a>
          </div>
        </div>
        <div className="aad-hero-r">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img.hero} alt="Technician machine-polishing a sports car in the detailing studio" fetchPriority="high" />
          <div className="aad-badge">
            <strong>{site.awardTitle}</strong>
            <span>{site.awardSubtitle}</span>
          </div>
        </div>
      </section>

      {/* 2. Trust strip */}
      <div className="aad-strip">
        <span><b>★★★★★</b> {site.googleRating} on Google · {site.googleReviewCount} reviews</span>
        <span>{c0}</span>
        <span>{c1}</span>
        <span>{c2}</span>
        <span>{site.badge1}</span>
        <span>{site.badge2}</span>
      </div>

      {/* 3. Standards */}
      <section className="aad-bleed aad-peak aad-center">
        <h2>The Apex Standards</h2>
        <p className="aad-sub">The four standards every {site.name} detail is held to.</p>
        <div className="aad-4col" style={{ textAlign: "left" }}>
          {pillars.map(([t, d]) => (
            <div key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Estimator */}
      <section id="aad-estimate" className="aad-bleed aad-white">
        <h2>What will your detail cost?</h2>
        <p className="aad-sub">Get a rough price in seconds. Tell us a little about your vehicle.</p>
        <Estimator />
      </section>

      {/* 5. Services */}
      <section className="aad-bleed aad-stone">
        <h2>Detailing for every kind of ride</h2>
        <div className="aad-3col">
          {services.map((s) => (
            <article className="aad-card" key={s.title}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.image} alt={s.title} loading="lazy" />
              <div className="aad-card-b">
                <h3><Link href={s.href}>{s.title}</Link></h3>
                <p>{s.text}</p>
                <Link href={s.href} className="aad-link">Learn more →</Link>
              </div>
            </article>
          ))}
        </div>
        <h2 style={{ marginTop: 56 }}>Protection we install</h2>
        <div className="aad-tiles">
          {tiles.map((t) => (
            <Link href={t.href} className="aad-tile" key={t.title}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.image} alt="" loading="lazy" />
              <div>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            </Link>
          ))}
        </div>
        <p style={{ marginTop: 28, marginBottom: 0 }}>
          We also handle <Link href="/fleet-detailing" className="aad-ul">commercial fleet detailing</Link> and{" "}
          <Link href="/fleet-detailing" className="aad-ul">dealership prep</Link>.
        </p>
      </section>

      {/* 6. Who we are */}
      <section className="aad-bleed aad-white">
        <div className="aad-who">
          <div>
            <h2>Who we are</h2>
            <p>
              {site.name} is a locally owned {site.primaryCity} auto detailing studio based in {site.homeBase}. Since {site.founded}, we have detailed, corrected, and protected vehicles across {site.region} and {site.secondaryCity}, {site.serviceAreaSummary}.
            </p>
            <p>
              Our team brings more than {site.yearsExperience} years of combined detailing and paint-correction experience to every vehicle, and we are a {c0}, {c1} and {c2} studio.
            </p>
            <Link href="/about" className="aad-link">More about {site.name}</Link>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img.team} alt={`The ${site.name} team at the studio front desk`} loading="lazy" />
        </div>
      </section>

      {/* 7. Quote & reviews */}
      <section className="aad-bleed aad-stone">
        <div className="aad-qwrap">
          <div className="aad-qmark" aria-hidden="true">“</div>
          <p className="aad-quote">{site.featuredQuote}</p>
          <p className="aad-qsrc">{site.featuredQuoteSource}</p>
        </div>
        <ReviewsCarousel reviews={reviews} />
        <p style={{ marginTop: 28, marginBottom: 0 }}>
          <Link href="/recent-jobs-reviews" className="aad-link">See more projects and reviews</Link>
        </p>
      </section>

      {/* 8. Recent projects */}
      <section className="aad-bleed aad-white">
        <h2>Recent projects</h2>
        <div className="aad-3col aad-proj">
          {projects.map((p) => (
            <article key={p.url}>
              <Link href={p.url}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.title} loading="lazy" />
                <div className="place">{p.place}</div>
                <h3>{p.title}</h3>
              </Link>
            </article>
          ))}
        </div>
        <div className="aad-links">
          <Link href="/recent-jobs-reviews" className="aad-link">See all projects</Link>
          <span aria-hidden="true">·</span>
          <a href={site.instagram} className="aad-link" target="_blank" rel="noopener noreferrer">{site.instagramLabel}</a>
        </div>
      </section>

      {/* 9. Where we work */}
      <section className="aad-bleed aad-stone">
        <h2>Where we work</h2>
        <p className="aad-sub" style={{ color: "inherit" }}>
          {site.whereWeWorkIntro}{" "}
          <Link href="/areas-served" className="aad-ul">See all the areas we serve.</Link>
        </p>
        <div className="aad-where">
          <div>
            <div className="aad-areas">
              {site.areaGroups.map((g) => (
                <div key={g.title}>
                  <h3>{g.title}</h3>
                  <p>
                    {g.items.map((it, i) => (
                      <span key={it}>
                        <Link href="/areas-served">{it}</Link>
                        {i < g.items.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </p>
                </div>
              ))}
            </div>
            <h3 style={{ marginTop: 40, fontSize: 22 }}>How far we go</h3>
            <div className="aad-range">
              <div className="n"><small>NORTH ↑</small><strong>{site.compass.north}</strong></div>
              <div className="w"><small>← WEST</small><strong>{site.compass.west}</strong><em>{site.compass.westSub}</em></div>
              <div className="c"><small>HOME BASE</small><strong>{site.compass.center}</strong><em>{site.compass.centerSub}</em></div>
              <div className="e"><small>EAST →</small><strong>{site.compass.east}</strong></div>
              <div className="s"><small>SOUTH ↓</small><strong>{site.compass.south}</strong></div>
            </div>
            <p className="aad-fine" style={{ marginTop: 10, color: "#5f6368" }}>Plus the towns in between.</p>
          </div>
          <AreaMap />
        </div>
      </section>

      {/* 10. FAQ */}
      <section id="aad-faq" className="aad-bleed aad-white">
        <h2>Frequently asked questions</h2>
        <div className="aad-faq">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 11. Request */}
      <RequestSection />
    </main>
  );
}
