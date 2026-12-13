import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pages } from "@/lib/pages";
import { site } from "@/lib/site";
import { RequestSection } from "@/components/RequestSection";

type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(pages).map((k) => ({ slug: k.split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug.join("/")];
  if (!page) return {};
  return { title: page.title, description: page.intro };
}

export default async function InnerPage({ params }: Props) {
  const { slug } = await params;
  const page = pages[slug.join("/")];
  if (!page) notFound();

  return (
    <main>
      <section className="aad-page-hero">
        {page.eyebrow && <p className="aad-eyebrow">{page.eyebrow}</p>}
        <h1>{page.title}</h1>
        <p>{page.intro}</p>
      </section>

      {(page.sections || page.links || page.contact) && (
        <section className="aad-bleed aad-white">
          {page.contact && (
            <div className="aad-prose" style={{ marginBottom: 24 }}>
              <p>
                <strong>{site.name}</strong>
                <br />
                {site.street}, {site.cityStateZip}
                <br />
                <a href={`tel:${site.phoneE164}`} className="aad-link">{site.phoneDisplay}</a> ·{" "}
                <a href={`mailto:${site.email}`} className="aad-link">{site.email}</a>
                <br />
                {site.hours} · {site.hoursNote}
              </p>
            </div>
          )}
          <div className="aad-prose">
            {page.sections?.map((s) => (
              <div key={s.heading}>
                <h2>{s.heading}</h2>
                {s.body?.map((b) => <p key={b}>{b}</p>)}
                {s.bullets && (
                  <ul>
                    {s.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
          {page.links && (
            <div className="aad-subnav">
              {page.links.map((l) => (
                <Link key={l.href} href={l.href}>
                  <strong>{l.label}</strong>
                  {l.desc && <span>{l.desc}</span>}
                </Link>
              ))}
            </div>
          )}
        </section>
      )}

      <RequestSection />
    </main>
  );
}
