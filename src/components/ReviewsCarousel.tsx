"use client";

import { useRef, useState } from "react";

type Review = { initials: string; location: string; text: string };

function Card({ r }: { r: Review }) {
  const [open, setOpen] = useState(false);
  const long = r.text.length > 150;
  return (
    <article className={`aad-rcard${open ? " open" : ""}`}>
      <div className="top">
        <span className="aad-g" aria-hidden="true">G</span>
        <span className="aad-stars" aria-label="5 out of 5 stars">★★★★★</span>
      </div>
      <div className="txt">{r.text}</div>
      {long && (
        <button type="button" className="more" onClick={() => setOpen((o) => !o)}>
          {open ? "See Less" : "See More"}
        </button>
      )}
      <div className="who">
        <span className="aad-av">{r.initials}</span>
        <div>
          <b>{r.initials}.</b>
          <small>{r.location}</small>
        </div>
      </div>
    </article>
  );
}

export function ReviewsCarousel({ reviews }: { reviews: Review[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };
  return (
    <div className="aad-rev-wrap">
      <div className="aad-rev" ref={ref} tabIndex={0} aria-label="Google reviews">
        {reviews.map((r) => (
          <Card key={r.initials + r.location} r={r} />
        ))}
      </div>
      <div className="aad-arrows">
        <button type="button" aria-label="Previous reviews" onClick={() => scroll(-1)}>←</button>
        <button type="button" aria-label="Next reviews" onClick={() => scroll(1)}>→</button>
      </div>
    </div>
  );
}
