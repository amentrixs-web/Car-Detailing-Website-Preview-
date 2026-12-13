"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

export function MobileBar() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      {showTop && (
        <button id="totop" type="button" aria-label="Scroll to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          ↑
        </button>
      )}
      <div className="aad-mbar">
        <a href={`tel:${site.phoneE164}`}>Call {site.phoneDisplay}</a>
        <a href="#aad-request">Free Quote</a>
      </div>
    </>
  );
}
