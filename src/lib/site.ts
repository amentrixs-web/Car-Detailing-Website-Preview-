// Single source of truth for all business data. Swap values here to re-skin the site.
export const site = {
  name: "Luxury Auto Detailing Spa",
  legalName: "Luxury Auto Detailing Spa, LLC",
  domain: "https://example-detailing.com",
  email: "info@example-detailing.com",
  phoneDisplay: "(469) 547-4856",
  phoneE164: "+14695474856",
  street: "1621 E 6th St, #1113",
  cityStateZip: "Austin, TX 78702",
  hours: "Mon–Sat, 8 AM–6 PM",
  hoursNote: "Shop visits & mobile service by appointment",
  founded: "2021",
  yearsExperience: "45",
  year: "2026",
  facebook: "https://facebook.com/apexautodetailing",
  instagram: "https://instagram.com/apexautodetailing",
  youtube: "https://youtube.com/@apexautodetailing",
  instagramLabel: "Follow along on Instagram",
  primaryCity: "Austin",
  secondaryCity: "Houston",
  homeBase: "East 6th Street",
  region: "Central Texas",
  serviceAreaHeadline: "Austin and Houston",
  serviceAreaSummary: "from Austin to Houston, including Katy and The Woodlands",
  whereWeWorkIntro:
    "Based on East 6th Street in Austin, serving drivers from Waco to San Antonio, west to Kerrville and east to Houston.",
  compass: {
    north: "WACO",
    west: "HILL COUNTRY",
    westSub: "Out to Highway 83",
    center: "AUSTIN",
    centerSub: "East 6th Street",
    east: "HOUSTON",
    south: "SAN ANTONIO",
  },
  areaGroups: [
    { title: "West Austin and Lake Travis", items: ["Westlake", "Lakeway", "Steiner Ranch"] },
    { title: "North of Austin", items: ["Round Rock", "Pflugerville", "Cedar Park", "Leander"] },
    { title: "In Austin", items: ["Tarrytown", "Clarksville", "Northwest Hills", "East Austin"] },
    { title: "South and Hill Country", items: ["Buda", "Kyle", "Wimberley", "Fredericksburg", "Kerrville"] },
  ],
  warrantyYears: "5",
  licenseShort: "IDA Certified Detailer",
  licenseFull: "IDA Certified Detailer, insured shop & mobile unit",
  certifications: ["XPEL Certified", "Ceramic Pro Installer", "IDA Skills Validated"],
  badge1: "BBB A+",
  badge2: "Best of Austin 2025",
  googleRating: "5.0",
  googleReviewCount: "200+",
  awardTitle: "1st Place",
  awardSubtitle: "Best Auto Detailing, Best of West Austin 2026",
  featuredQuote: "WE ARE EXTREMELY HAPPY WITH THE WORK THAT WE RECEIVED FROM THE APEX TEAM!",
  featuredQuoteSource: "Google review",
  privacyUrl: "/privacy-policy/",
  termsUrl: "/terms-and-conditions/",
};

export const img = {
  hero: "https://images.pexels.com/photos/14231701/pexels-photo-14231701.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  fullDetail: "https://images.pexels.com/photos/6026083/pexels-photo-6026083.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  correction: "https://images.pexels.com/photos/14615262/pexels-photo-14615262.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ceramicPpf: "https://images.pexels.com/photos/31154218/pexels-photo-31154218.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  ceramic: "https://images.pexels.com/photos/20051453/pexels-photo-20051453.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  ppf: "https://images.pexels.com/photos/20051465/pexels-photo-20051465.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  tint: "https://images.pexels.com/photos/31154212/pexels-photo-31154212.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  interior: "https://images.pexels.com/photos/6873100/pexels-photo-6873100.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  team: "https://images.pexels.com/photos/20051484/pexels-photo-20051484.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  p1: "https://images.pexels.com/photos/39810361/pexels-photo-39810361.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  p2: "https://images.pexels.com/photos/14231684/pexels-photo-14231684.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  p3: "https://images.pexels.com/photos/5158181/pexels-photo-5158181.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
};

export const projects = [
  { place: "Lakeway", title: "Full-body PPF and 5-year ceramic on a Porsche 911", image: img.p1, url: "/projects/lakeway" },
  { place: "Wimberley", title: "Two-stage paint correction on a matte black Bronco", image: img.p2, url: "/projects/wimberley" },
  { place: "Cedar Park", title: "Full interior restoration and ceramic tint on an SUV", image: img.p3, url: "/projects/cedar-park" },
];

export const reviews = [
  { initials: "MR", location: "Lakeway, TX 78734", text: "Apex did a full PPF wrap and 5-year ceramic on my 911 and the result is unreal. Communication was clear from the first walkaround to pickup, and the paint looks better than the day I bought it. Worth every dollar." },
  { initials: "JT", location: "Round Rock, TX 78664", text: "Two-stage correction on a black truck that had years of swirls. It looks like a mirror now. Professional, on time, and honest about what could and couldn't be removed." },
  { initials: "KL", location: "Westlake, TX 78746", text: "Best detail I've ever had. The interior looks brand new, even the stained back seat from my kids. Highly recommend." },
  { initials: "DS", location: "Cedar Park, TX 78613", text: "Mobile service came right to my driveway and did a ceramic coat on my SUV. The water beading is crazy. Great crew, fair price, and the quote matched the final bill exactly." },
  { initials: "AP", location: "Tarrytown, TX 78703", text: "We are extremely happy with the work we received from the Apex team! They handled both of our cars and the attention to detail is outstanding. Booking was easy and the shop is spotless." },
  { initials: "BW", location: "Wimberley, TX 78676", text: "Matte black Bronco with PPF and a matte-safe coating. They knew exactly what products to use. Zero shine, all protection. Exactly what I wanted." },
  { initials: "CH", location: "Katy, TX 77494", text: "Drove in from Katy for a ceramic coating and wasn't disappointed. The team walked me through every stage and the finish is flawless." },
  { initials: "SN", location: "Buda, TX 78610", text: "Window tint and headlight restoration, done in a day. Heat rejection is noticeable right away. Friendly team and a clean shop." },
];

export const faqs = [
  {
    q: `How much does a full detail or ceramic coating cost in ${site.primaryCity} or ${site.secondaryCity}?`,
    a: "Full interior and exterior details typically start around $260 for a sedan, while ceramic coating with paint correction generally starts around $850 and climbs with vehicle size, paint condition, and coating durability. Use the estimator above for a quick range, then we'll confirm an exact written quote after a short walkaround.",
  },
  {
    q: "How long does a ceramic coating or paint correction take?",
    a: "A full detail usually takes 4 to 8 hours. Paint correction plus ceramic coating typically takes 1 to 3 days depending on paint condition, because we correct the paint in multiple stages and let the coating cure in a controlled bay.",
  },
  {
    q: "Do you offer mobile detailing or only in-shop service?",
    a: `Both. Our ${site.primaryCity} studio handles ceramic coating, PPF, and multi-stage correction in a climate-controlled bay. Maintenance details, interior restoration, and many full details can be performed at your home or office with our insured mobile unit.`,
  },
  {
    q: "What is the difference between wax, sealant, and ceramic coating?",
    a: "Carnauba wax gives warm gloss for a few weeks. Paint sealants are synthetic and last about 4 to 6 months. A ceramic coating chemically bonds to your clear coat, giving harder, slicker, more chemical-resistant protection that lasts years rather than months.",
  },
  {
    q: "Can you remove all scratches and swirl marks from my paint?",
    a: "We can remove the majority of swirls, haze, water spots, and light-to-moderate scratches. If a scratch has gone through the clear coat, polishing can only soften it. We inspect with a paint-depth gauge and tell you what's realistic before any work starts.",
  },
  {
    q: `Is ${site.name} certified and insured?`,
    a: `Yes. We are an ${site.licenseShort}, and our shop and mobile unit are fully insured. Our installers are also ${site.certifications[0]}, ${site.certifications[1]}, and ${site.certifications[2]}.`,
  },
  {
    q: `Do you service ${site.secondaryCity} and the surrounding area?`,
    a: `Yes. We regularly travel to ${site.secondaryCity}, Katy, and The Woodlands for ceramic coating, PPF, and correction projects, and serve the whole corridor from Waco to San Antonio. Tell us your location in the quote form and we'll confirm scheduling.`,
  },
  {
    q: "What warranty do you offer on ceramic coatings and PPF?",
    a: `Ceramic coatings are available with up to a ${site.warrantyYears}-year warranty backed by the manufacturer and our certified installers. XPEL paint protection film carries a manufacturer warranty against yellowing, cracking, and peeling. Warranty terms are provided in writing with your quote.`,
  },
];

export const mapPins: { name: string; lat: number; lng: number; home?: boolean }[] = [
  { name: "Luxury Auto Detailing Spa", lat: 30.2672, lng: -97.7431, home: true },
  { name: "Luxury Auto Detailing Spa", lat: 30.2969, lng: -97.8064 },
  { name: "Luxury Auto Detailing Spa", lat: 30.3632, lng: -97.9795 },
  { name: "Luxury Auto Detailing Spa", lat: 30.3702, lng: -97.8806 },
  { name: "Luxury Auto Detailing Spa", lat: 30.5083, lng: -97.6789 },
  { name: "Luxury Auto Detailing Spa", lat: 30.4394, lng: -97.62 },
  { name: "Luxury Auto Detailing Spa", lat: 30.5052, lng: -97.8203 },
  { name: "Luxury Auto Detailing Spa", lat: 30.5788, lng: -97.8531 },
  { name: "Luxury Auto Detailing Spa", lat: 30.0852, lng: -97.8403 },
  { name: "Luxury Auto Detailing Spa", lat: 29.9891, lng: -97.8772 },
  { name: "Luxury Auto Detailing Spa", lat: 29.9974, lng: -98.0986 },
  { name: "Luxury Auto Detailing Spa", lat: 30.2752, lng: -98.8720 },
  { name: "Luxury Auto Detailing Spa", lat: 30.0474, lng: -99.1403 },
  { name: "Luxury Auto Detailing Spa", lat: 29.7858, lng: -95.8244 },
  { name: "Luxury Auto Detailing Spa", lat: 30.1658, lng: -95.4613 },
  { name: "Luxury Auto Detailing Spa", lat: 29.7604, lng: -95.3698 },
  { name: "Luxury Auto Detailing Spa", lat: 29.4241, lng: -98.4936 },
  { name: "Luxury Auto Detailing Spa", lat: 31.5493, lng: -97.1467 },
];
