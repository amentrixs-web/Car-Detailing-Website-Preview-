import { site } from "@/lib/site";

export function Logo({ variant = "horizontal" }: { variant?: "horizontal" | "stacked" }) {
  const [first, ...rest] = site.name.split(" ");
  const restText = rest.join(" ").toUpperCase();
  const label = site.name;
  if (variant === "stacked") {
    return (
      <svg viewBox="0 0 230 101" width="230" height="101" role="img" aria-label={label} style={{ maxWidth: "100%", height: "auto" }}>
        <polygon points="85,50 115,2 145,50 131,50 115,24 99,50" fill="#b8272d" />
        <polygon points="104,50 115,33 126,50" fill="#fff" />
        <text x="115" y="80" textAnchor="middle" fontFamily="Barlow Condensed, Arial Narrow, sans-serif" fontWeight="800" fontSize="34" letterSpacing="4" fill="#fff">
          {first.toUpperCase()}
        </text>
        <text x="115" y="98" textAnchor="middle" fontFamily="Barlow Condensed, Arial Narrow, sans-serif" fontWeight="700" fontSize="14" letterSpacing="5" fill="#fff">
          {restText}
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 285 52" role="img" aria-label={label}>
      <polygon points="2,48 24,3 46,48 36,48 24,22 12,48" fill="#b8272d" />
      <polygon points="16,48 24,33 32,48" fill="#fff" />
      <text x="58" y="31" fontFamily="Barlow Condensed, Arial Narrow, sans-serif" fontWeight="800" fontSize="36" letterSpacing="3" fill="#fff">
        {first.toUpperCase()}
      </text>
      <text x="59" y="47" fontFamily="Barlow Condensed, Arial Narrow, sans-serif" fontWeight="700" fontSize="14" letterSpacing="5.5" fill="#fff">
        {restText}
      </text>
    </svg>
  );
}
