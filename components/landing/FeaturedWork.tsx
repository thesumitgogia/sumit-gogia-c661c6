import Link from "next/link";
import { MagicCard } from "@/components/registry/magicui/magic-card";
import { BlurFade } from "@/components/registry/magicui/blur-fade";

const PROJECTS: {
  slug: string;
  title: string;
  summary: string;
  chips: string[];
  year: string;
}[] = [
  {
    slug: "pytorch-language-model",
    title: "A PyTorch language model.",
    summary:
      "Custom 1.3B parameter transformer. Trains on a single A100. Tokenizer, sampler, and chat template hand-rolled.",
    chips: ["PyTorch", "CUDA", "Tokenizer", "2024"],
    year: "2024"},
  {
    slug: "autonomous-multi-agent-bot",
    title: "An autonomous multi-agent bot.",
    summary:
      "Three agents coordinate through a shared scratchpad. Planner, researcher, and coder. Tasks run for hours without hand-holding.",
    chips: ["LangChain", "OpenAI", "RxJS", "2024"],
    year: "2024"},
  {
    slug: "nestjs-enterprise-api",
    title: "A NestJS enterprise API.",
    summary:
      "Multi-tenant gateway behind a fintech. Twelve internal services, one rate limit, three regions. Contract work, shipped, in production.",
    chips: ["NestJS", "MongoDB", "Redis", "2023"],
    year: "2023"}];

export function FeaturedWork() {
  return (
    <section
      id="03"
      aria-labelledby="work-heading"
      className="border-b border-[color:var(--design-rule)] bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-20 lg:px-10 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <BlurFade inView inViewMargin="-10%">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.34em] text-[color:var(--design-secondary)]">
                03 / Work
              </p>
            </BlurFade>
            <BlurFade inView inViewMargin="-10%" delay={0.06}>
              <h2
                id="work-heading"
                className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-[color:var(--design-ink)] sm:text-5xl"
              >
                Three recent builds.
              </h2>
            </BlurFade>
          </div>
          <BlurFade inView inViewMargin="-10%" delay={0.12}>
            <Link
              href="/app/work"
              className="font-mono text-xs uppercase tracking-[0.24em] text-[color:var(--design-ink)] hover:text-[color:var(--design-tertiary)]"
            >
              All work →
            </Link>
          </BlurFade>
        </div>

        <div className="mt-14 grid gap-px bg-[color:var(--design-rule)] md:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <BlurFade
              key={p.slug}
              inView
              inViewMargin="-10%"
              delay={0.08 + i * 0.08}
            >
              <MagicCard
                gradientFrom="#DC2626"
                gradientTo="#0A0A0A"
                gradientSize={260}
                gradientColor="#DC2626"
                gradientOpacity={0.18}
                className="h-full"
              >
                <Link
                  href={`/app/work/${p.slug}`}
                  className="group block h-full p-7 lg:p-8 bg-[color:var(--design-accent)] text-[color:var(--design-accent-foreground)]"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-[color:var(--design-secondary)]">
                      {p.year}
                    </span>
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-[color:var(--design-secondary)]">
                      {String(i + 1).padStart(2, "0")} / 03
                    </span>
                  </div>
                  <h3 className="mt-10 font-display text-2xl font-bold leading-[1.1] tracking-[-0.015em] text-[color:var(--design-ink)] sm:text-[1.65rem]">
                    {p.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[color-mix(in_srgb,var(--design-ink)_70%,transparent)]">
                    {p.summary}
                  </p>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {p.chips.map((c) => (
                      <li
                        key={c}
                        className="border border-[color:var(--design-rule)] px-2.5 py-1 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[color-mix(in_srgb,var(--design-ink)_80%,transparent)]"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-10 inline-flex items-center font-mono text-[0.72rem] uppercase tracking-[0.24em] text-[color:var(--design-ink)] group-hover:text-[color:var(--design-tertiary)]">
                    Open the case →
                  </p>
                </Link>
              </MagicCard>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
