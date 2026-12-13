"use client";

import { useState } from "react";

const SIZE_LABELS = ["", "Coupe / 2-Door", "Sedan", "Mid-Size SUV / Crossover", "Full-Size Truck / Van"];
const BASE = [0, 220, 260, 320, 380];
const roundTo10 = (n: number) => Math.round(n / 10) * 10;

function Seg({
  value,
  options,
  onChange,
  label,
}: {
  value: number;
  options: string[];
  onChange: (i: number) => void;
  label: string;
}) {
  return (
    <div className="aad-seg" role="group" aria-label={label}>
      {options.map((o, i) => (
        <button key={o} type="button" aria-pressed={value === i} onClick={() => onChange(i)}>
          {o}
        </button>
      ))}
    </div>
  );
}

export function Estimator() {
  const [size, setSize] = useState(2);
  const [tier, setTier] = useState(0); // 0 full detail, 1 ceramic + correction
  const [paint, setPaint] = useState(0); // 0 good, 1 heavy
  const [interior, setInterior] = useState(0); // 0 yes, 1 no

  const ceramic = tier === 1;
  const heavy = paint === 1;
  let total = BASE[size] * (ceramic ? 3.2 : 1);
  if (heavy) total += ceramic ? 350 : 150;
  if (interior === 0) total += 120;
  const min = roundTo10(total);
  const max = roundTo10(total * 1.2);
  const time = ceramic
    ? heavy ? "About 2 to 3 days in the bay" : "About 1 to 2 days in the bay"
    : heavy ? "About 6 to 8 hours in the bay" : "About 4 to 6 hours in the bay";
  const complexity = (heavy ? 60 : 0) + (ceramic ? 25 : 0) + (size - 1) * 5 + (interior === 0 ? 5 : 0) + 5;

  return (
    <div className="aad-est">
      <div className="aad-est-in">
        <fieldset>
          <label className="lbl" htmlFor="est-size">Vehicle size</label>
          <input id="est-size" type="range" min={1} max={4} step={1} value={size} onChange={(e) => setSize(Number(e.target.value))} />
          <output htmlFor="est-size">{SIZE_LABELS[size]}</output>
        </fieldset>
        <fieldset>
          <legend>Service tier</legend>
          <Seg label="Service tier" value={tier} onChange={setTier} options={["Full Detail", "Ceramic + Correction"]} />
        </fieldset>
        <fieldset>
          <legend>Paint condition</legend>
          <Seg label="Paint condition" value={paint} onChange={setPaint} options={["Good / Light Swirls", "Heavy Swirls / Scratches"]} />
          <p className="aad-hint">Heavy swirls means visible spider-webbing or oxidation in direct sunlight.</p>
        </fieldset>
        <fieldset style={{ marginBottom: 0 }}>
          <legend>Interior add-on</legend>
          <Seg label="Interior add-on" value={interior} onChange={setInterior} options={["Yes", "No"]} />
        </fieldset>
      </div>

      <div className="aad-est-out" aria-live="polite">
        <div className="cap">Estimated price</div>
        <div className="aad-est-price">${min.toLocaleString()} – ${max.toLocaleString()}</div>
        <div className="time">{time}</div>

        <div className="aad-cx">
          <svg viewBox="0 0 84 34" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 24v-5c0-2 1-3 3-3.5L18 14l8-8h24l10 8 14 3c3 .6 5 2 5 4.5V24" />
            <path d="M26 6l-2 8M50 6l4 8M18 14h42" />
            <circle cx="20" cy="25" r="5" fill="#1d1d1f" /><circle cx="64" cy="25" r="5" fill="#1d1d1f" />
          </svg>
          <div className="bar"><span className="dot" style={{ left: `${Math.min(complexity, 96)}%` }} /></div>
          <svg viewBox="0 0 84 34" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 25v-9c0-2 1-3 3-3.5L14 11l6-7h38l8 7h10c3 0 5 2 5 5v9" />
            <path d="M20 4v9M40 4v9M58 4v9M3 13h78" />
            <circle cx="20" cy="26" r="5.5" fill="#1d1d1f" /><circle cx="64" cy="26" r="5.5" fill="#1d1d1f" />
          </svg>
        </div>
        <div className="aad-cxl"><span>Clean daily driver</span><span>Heavy correction</span></div>

        <p className="exp">
          Where you land in that range depends mostly on your paint and interior condition. A well-maintained daily driver takes less prep time. Heavy water spots, pet hair, or deep swirl marks require extra stages of decontamination and polishing.
        </p>
        <a href="#aad-request" className="aad-b-red">Get my exact quote</a>
        <p className="aad-fine">
          A rough estimate for our core detailing or ceramic packages. Paint Protection Film (PPF), window tint, and multi-year ceramic upgrades vary by coverage. Your exact price comes after a quick vehicle walkaround.
        </p>
      </div>
    </div>
  );
}
