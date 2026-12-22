import { JsonLd } from "@/components/json-ld";
import { NewsletterBand } from "@/components/newsletter-band";
import { container, Eyebrow } from "@/components/ui";
import { pageMeta } from "@/lib/metadata";
import { site } from "@/lib/site";
import { toolCategories, tools } from "@/lib/tools";

export const metadata = pageMeta({
  title: "Tools I Actually Use",
  description:
    "Honest, plain-English verdicts on the AI, 3D, audio, and everyday tools I actually use without coding — what they are best for and what to watch out for.",
  path: "/tools",
});

export default function ToolsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Tools I Actually Use — Life with AI",
          url: `${site.url}/tools`,
          inLanguage: "en-GB",
        }}
      />

      <section className={`${container} pb-10 pt-14 lg:pb-14 lg:pt-22`}>
        <div className="max-w-3xl">
          <Eyebrow>Tested without coding</Eyebrow>
          <h1 className="mt-4 font-serif text-[2.75rem] leading-[1.04] tracking-[-0.02em] sm:text-6xl lg:text-[4.25rem]">
            Tools I actually use —{" "}
            <span className="highlight-mark">honest verdicts</span>.
          </h1>
          <p className="mt-5 max-w-[40rem] text-lg leading-relaxed text-ink-soft lg:text-xl">
            I am not a software developer. Every tool below is one I genuinely
            use on ordinary evenings and weekends — with what works, what trips
            beginners up, and zero hype.
          </p>
        </div>

        <aside
          aria-label="How links and reviews work"
          className="mt-10 rounded-2xl border-2 border-ink bg-sand p-6 lg:p-8"
        >
          <Eyebrow>How links &amp; reviews work</Eyebrow>
          <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-ink lg:text-lg">
            Every verdict here is my own honest opinion based on real use. If a
            link is ever an affiliate link, it will be clearly marked{" "}
            <strong>[Affiliate link]</strong> — you never pay more, and it helps
            keep the free lessons running. Separate paid help-centre videos and
            onboarding audits for software teams live at{" "}
            <a
              href="https://hillmade.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              hillmade.uk
            </a>{" "}
            and never buy a positive review.
          </p>
        </aside>
      </section>

      <section className={`${container} space-y-14 pb-16 lg:space-y-20 lg:pb-24`}>
        {toolCategories.map((category) => {
          const items = tools.filter((tool) => tool.category === category);
          return (
            <div key={category}>
              <div className="mb-6 border-b-2 border-ink pb-3">
                <h2 className="font-serif text-3xl leading-tight lg:text-4xl">
                  {category}
                </h2>
              </div>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {items.map((tool) => (
                  <article
                    key={tool.name}
                    className="flex flex-col rounded-2xl border border-line bg-card p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-serif text-2xl leading-tight">
                        {tool.name}
                      </h3>
                      {tool.linkType === "affiliate" ? (
                        <span className="shrink-0 rounded-full bg-highlight px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.04em] text-ink">
                          Affiliate link
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-4 text-sm font-semibold uppercase tracking-[0.06em] text-tomato-deep font-mono">
                      Best for
                    </p>
                    <p className="mt-1 text-base leading-relaxed text-ink">
                      {tool.bestFor}
                    </p>
                    <p className="mt-4 text-sm font-semibold uppercase tracking-[0.06em] text-ink-soft font-mono">
                      Watch out for
                    </p>
                    <p className="mt-1 text-base leading-relaxed text-ink-soft">
                      {tool.watchOutFor}
                    </p>
                    <p className="mt-4 border-t border-rule pt-4 text-base leading-relaxed text-ink">
                      <strong>My verdict:</strong> {tool.verdict}
                    </p>
                    {tool.deal ? (
                      <p className="mt-3 rounded-xl border border-line bg-sand px-3.5 py-2.5 text-sm leading-relaxed text-ink">
                        <strong>Current deal:</strong> {tool.deal}
                      </p>
                    ) : null}
                    <div className="mt-auto pt-5">
                      <a
                        href={tool.href}
                        target="_blank"
                        rel={
                          tool.linkType === "affiliate"
                            ? "sponsored noopener noreferrer"
                            : "noopener noreferrer"
                        }
                        className="inline-flex items-center gap-2 font-bold text-ink underline decoration-tomato underline-offset-4 hover:decoration-2"
                      >
                        Visit {tool.name}
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          );
        })}

        <div className="rounded-2xl bg-ink p-8 text-on-navy lg:p-10">
          <Eyebrow tone="highlight">For software &amp; tool makers</Eyebrow>
          <h2 className="mt-3 font-serif text-3xl leading-tight lg:text-4xl">
            Build a tool for normal, non-technical users?
          </h2>
          <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-on-navy-soft">
            I run separate async First-10-Minutes onboarding audits and 4K
            help-centre walkthrough films for B2B teams at{" "}
            <a
              href="https://hillmade.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-navy underline decoration-highlight underline-offset-4"
            >
              hillmade.uk
            </a>
            .
          </p>
        </div>
      </section>

      <section className={`${container} pb-14 lg:pb-28`}>
        <NewsletterBand />
      </section>
    </>
  );
}
