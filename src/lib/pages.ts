import { site, projects } from "./site";

export type PageDef = {
  title: string;
  eyebrow?: string;
  intro: string;
  sections?: { heading: string; body?: string[]; bullets?: string[] }[];
  links?: { label: string; href: string; desc?: string }[];
  contact?: boolean;
};

const svc = (
  title: string,
  intro: string,
  bullets: string[],
  process: string,
): PageDef => ({
  title,
  eyebrow: "Detailing & Protection",
  intro,
  sections: [
    { heading: "What's included", bullets },
    { heading: "How we do it", body: [process] },
    {
      heading: "Where we do it",
      body: [
        `Work is performed at our ${site.primaryCity} studio on ${site.homeBase}, or at your location with our insured mobile unit when the service allows. We serve drivers ${site.serviceAreaSummary}.`,
      ],
    },
  ],
});

export const pages: Record<string, PageDef> = {
  about: {
    title: `About ${site.name}`,
    eyebrow: "Who we are",
    intro: `${site.name} is a locally owned ${site.primaryCity} auto detailing studio based in ${site.homeBase}.`,
    sections: [
      {
        heading: "Our story",
        body: [
          `Since ${site.founded}, we have detailed, corrected, and protected vehicles across ${site.region} and ${site.secondaryCity}. Our team brings more than ${site.yearsExperience} years of combined detailing and paint-correction experience to every vehicle.`,
          `We are a ${site.certifications.join(", ")} studio, and our shop and mobile unit are fully insured.`,
        ],
      },
      {
        heading: "The Apex Standards",
        bullets: [
          "Uncompromising Service: a thorough paint inspection and clear written quote before work starts.",
          "Unyielding Precision: multi-stage machine polishing and dust-free ceramic application.",
          "Unshakable Grit: deep-clean decontamination with no fillers masking swirls.",
          `Undeniable Excellence: up to a ${site.warrantyYears}-year ceramic warranty backed by certified installers.`,
        ],
      },
    ],
  },
  services: {
    title: "Detailing & Protection Services",
    eyebrow: "Services",
    intro: "From a deep-clean maintenance detail to full-body paint protection film, every service starts with an inspection and a clear written quote.",
    links: [
      { label: "Full Interior & Exterior Detail", href: "/services/full-detail", desc: "Steam cleaning, decontamination and sealant." },
      { label: "Ceramic Coating", href: "/services/ceramic-coating", desc: "2-year to lifetime-rated protection." },
      { label: "Paint Protection Film (PPF)", href: "/services/paint-protection-film", desc: "Self-healing XPEL clear bra." },
      { label: "Paint Correction", href: "/services/paint-correction", desc: "Remove swirls, haze and light scratches." },
      { label: "Window Tinting", href: "/services/window-tinting", desc: "Ceramic heat-rejection film." },
      { label: "Mobile Detailing", href: "/services/mobile-detailing", desc: "We come to your home or office." },
      { label: "Headlight & Trim Restoration", href: "/services/headlight-restoration", desc: "Clear, bright, restored." },
      { label: "Odor & Stain Removal", href: "/services/odor-stain-removal", desc: "Deep interior recovery." },
      { label: "Fleet & Commercial", href: "/fleet-detailing", desc: "Fleet detailing and dealership prep." },
    ],
  },
  "services/full-detail": svc(
    "Full Interior & Exterior Detail",
    "A complete top-to-bottom reset for your vehicle, inside and out.",
    ["Foam wash and iron/tar decontamination", "Clay bar and hand-applied wax or sealant", "Steam-cleaned carpets, seats and headliner", "Leather cleaning and conditioning", "Wheel barrels, door jambs and glass"],
    "We inspect the paint and interior first, then work from the top down so nothing gets re-contaminated. Every detail finishes with a final walkaround under inspection lighting.",
  ),
  "services/ceramic-coating": svc(
    "Ceramic Coating",
    `Hydrophobic, chemical-resistant SiO2 protection with up to a ${site.warrantyYears}-year warranty.`,
    ["2-year, 5-year and lifetime-rated options", "Full decontamination and paint prep", "Dust-free application in a climate-controlled bay", "Glass, wheel and trim coating add-ons", "Written warranty with every installation"],
    "Paint is corrected first so you are not sealing in defects, then the coating is applied panel by panel and left to cure in a controlled bay.",
  ),
  "services/paint-protection-film": svc(
    "Paint Protection Film (PPF)",
    "Self-healing XPEL clear bra for front clips, high-impact zones, or the full body.",
    ["Front bumper, hood, fenders and mirrors", "Full-body coverage packages", "Self-healing top coat", "Manufacturer warranty against yellowing and peeling", "Optional ceramic coating over film"],
    "Patterns are plotted precisely for your vehicle and installed in a clean bay by XPEL-certified installers with wrapped edges wherever possible.",
  ),
  "services/paint-correction": svc(
    "Paint Correction",
    "Single- and multi-stage machine polishing to remove swirl marks, haze, and light scratches.",
    ["Paint-depth inspection before work begins", "One-, two- and three-stage correction", "Removal of swirls, water spots and oxidation", "No fillers: defects are removed, not hidden", "Optional ceramic coating or sealant finish"],
    "We test spot every vehicle to choose the least aggressive pad and polish that achieves the result, preserving clear coat.",
  ),
  "services/window-tinting": svc(
    "Window Tinting",
    "Ceramic heat-rejection film for side glass, rear glass and windshields.",
    ["High heat and UV rejection", "Clear, non-reflective finishes", "Windshield strip or full clear film", "Texas-legal shade guidance", "Lifetime film warranty"],
    "Film is computer-cut or hand-trimmed and applied in a dust-controlled bay for clean edges and no contamination.",
  ),
  "services/mobile-detailing": svc(
    "Mobile Detailing",
    "Professional detailing at your home or office with our insured mobile unit.",
    ["Maintenance and full interior/exterior details", "Interior restoration and odor removal", "Self-contained water and power", "Flexible scheduling", "Ceramic and PPF handled in-studio"],
    "Our mobile unit carries everything needed for a studio-quality detail. For ceramic coating and PPF, we recommend the studio for a controlled environment.",
  ),
  "services/headlight-restoration": svc(
    "Headlight & Trim Restoration",
    "Remove haze and yellowing from headlights and bring faded trim back to life.",
    ["Wet-sand and polish headlight restoration", "UV-protective clear coat", "Plastic trim restoration", "Optional PPF over headlights"],
    "Lenses are sanded in stages, polished to clarity and sealed with UV protection so they stay clear.",
  ),
  "services/odor-stain-removal": svc(
    "Odor & Stain Removal",
    "Deep interior recovery for pets, spills, smoke and everyday life.",
    ["Hot-water extraction and steam", "Enzyme treatment for biological odors", "Ozone and neutralizer treatments", "Pet-hair removal", "Fabric and leather protection"],
    "We identify the source, treat it directly, and then neutralize rather than mask the odor.",
  ),
  "fleet-detailing": {
    title: "Fleet & Commercial Detailing",
    eyebrow: "Fleet & Commercial",
    intro: "Consistent, scheduled detailing for company vehicles, dealerships and rental fleets.",
    sections: [
      { heading: "What we offer", bullets: ["Recurring maintenance programs", "Dealership and pre-delivery prep", "On-site service at your lot", "Volume pricing and invoicing", "Ceramic and PPF for brand-defining vehicles"] },
      { heading: "Get a fleet quote", body: ["Tell us your vehicle count and location in the form below and we'll build a program that fits your schedule."] },
    ],
  },
  "areas-served": {
    title: "Areas We Serve",
    eyebrow: "Service areas",
    intro: site.whereWeWorkIntro,
    sections: [
      ...site.areaGroups.map((g) => ({ heading: g.title, body: [g.items.join(", ")] })),
      { heading: `${site.secondaryCity} and surrounding`, body: [`We regularly serve ${site.secondaryCity}, Katy and The Woodlands for ceramic coating, PPF and paint correction.`] },
    ],
    links: [
      { label: `${site.primaryCity} Detailing`, href: "/areas/austin-detailing" },
      { label: `${site.secondaryCity} Detailing`, href: "/areas/houston-detailing" },
    ],
  },
  "areas/austin-detailing": {
    title: `${site.primaryCity} Auto Detailing`,
    eyebrow: "Areas",
    intro: `Studio and mobile detailing, ceramic coating and PPF from our ${site.homeBase} home base.`,
    sections: [
      { heading: "Neighborhoods", body: [`${site.areaGroups.flatMap((g) => g.items).join(", ")}.`] },
      { heading: "Visit the studio", body: [`${site.street}, ${site.cityStateZip}. ${site.hours}. ${site.hoursNote}.`] },
    ],
  },
  "areas/houston-detailing": {
    title: `${site.secondaryCity} Auto Detailing`,
    eyebrow: "Areas",
    intro: `Ceramic coating, PPF, paint correction and detailing for ${site.secondaryCity}, Katy and The Woodlands.`,
    sections: [
      { heading: "How it works", body: [`Our team travels to the ${site.secondaryCity} area for scheduled projects. Larger jobs like PPF and multi-stage correction may be booked at our ${site.primaryCity} studio, and we'll confirm the best option when you request a quote.`] },
    ],
  },
  "recent-jobs-reviews": {
    title: "Recent Projects & Reviews",
    eyebrow: "Projects",
    intro: `${site.googleRating} on Google with ${site.googleReviewCount} reviews. Here are some of our recent projects.`,
    links: projects.map((p) => ({ label: `${p.place}: ${p.title}`, href: p.url })),
  },
  "contact-us": {
    title: "Contact Us",
    eyebrow: "Get in touch",
    intro: "Request a free quote below, call, or stop by the studio by appointment.",
    contact: true,
  },
  blog: {
    title: "Blog",
    eyebrow: "Detailing tips",
    intro: "Guides on ceramic coating, paint correction and keeping your vehicle looking its best. New posts coming soon.",
  },
  "privacy-policy": {
    title: "Privacy Policy",
    intro: `How ${site.legalName} handles your information.`,
    sections: [
      { heading: "Information we collect", body: ["When you request a quote we collect the contact, vehicle and service details you submit so we can respond to your inquiry."] },
      { heading: "How we use it", body: ["We use your information only to respond to your inquiry, schedule service and send appointment reminders. We do not sell or share your information with third parties for marketing."] },
      { heading: "Text messages", body: ["If you opt in to SMS, you'll receive appointment reminders and service updates. Message frequency varies, and message and data rates may apply. Reply STOP to opt out or HELP for help."] },
      { heading: "Contact", body: [`Questions? Email ${site.email}.`] },
    ],
  },
  "terms-and-conditions": {
    title: "Terms & Conditions",
    intro: `Terms for using the ${site.name} website and services.`,
    sections: [
      { heading: "Quotes & estimates", body: ["Estimates on this website are rough ranges. Final pricing is provided in writing after a vehicle walkaround."] },
      { heading: "Warranties", body: ["Ceramic coating and PPF warranties are provided in writing with each installation and are subject to the manufacturer's maintenance requirements."] },
      { heading: "Website use", body: ["Content on this site is provided for general information and may change without notice."] },
    ],
  },
};

for (const p of projects) {
  pages[p.url.slice(1)] = {
    title: p.title,
    eyebrow: `Project · ${p.place}`,
    intro: `A recent ${site.name} project in ${p.place}.`,
    sections: [
      { heading: "The goal", body: [`The owner wanted lasting protection and a flawless finish. After a full inspection and written quote, we completed the work at our studio with ${site.certifications[0]} and ${site.certifications[1]} installers.`] },
    ],
    links: [{ label: "See all projects", href: "/recent-jobs-reviews" }],
  };
}
