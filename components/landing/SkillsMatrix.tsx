import { Marquee } from "@/components/registry/magicui/marquee";
import { WordRotate } from "@/components/registry/magicui/word-rotate";
import { BlurFade } from "@/components/registry/magicui/blur-fade";

const STACK_PILLS = [
  "Angular",
  "NestJS",
  "Node.js",
  "TypeScript",
  "MongoDB",
  "Express",
  "RxJS",
  "PyTorch",
  "LangChain",
  "OpenAI SDK",
  "PostgreSQL",
  "Redis"];

const SKILLS: { name: string; years: string; last: string }[] = [
  { name: "Angular", years: "06y", last: "Fintech dashboard, 2024" },
  { name: "NestJS", years: "05y", last: "Enterprise API gateway" },
  { name: "Node.js", years: "08y", last: "Daily driver" },
  { name: "MongoDB", years: "07y", last: "Catalog service" },
  { name: "Express", years: "08y", last: "Side-project ML serving" },
  { name: "TypeScript", years: "06y", last: "Everywhere" },
  { name: "PyTorch", years: "02y", last: "Custom LM, 2024" },
  { name: "LangChain", years: "01y", last: "Agent bot, 2024" },
  { name: "OpenAI SDK", years: "02y", last: "Tooling layer" },
  { name: "RxJS", years: "06y", last: "Stream pipelines" }];

export function SkillsMatrix() {
  return (
    <section
      id="02"
      aria-labelledby="skills-heading"
      className="border-b border-[color:var(--design-rule)] bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-20 lg:px-10 lg:py-28">
        <BlurFade inView inViewMargin="-10%">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.34em] text-[color:var(--design-secondary)]">
            02 / Stack
          </p>
        </BlurFade>
        <BlurFade inView inViewMargin="-10%" delay={0.06}>
          <h2
            id="skills-heading"
            className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-[color:var(--design-ink)] sm:text-5xl"
          >
            Tech I reach for{" "}
            <WordRotate
              words={["Angular.", "NestJS.", "PyTorch.", "TypeScript."]}
              duration={2200}
              className="inline-block text-[color:var(--design-tertiary)]"
            />
          </h2>
        </BlurFade>
        <BlurFade inView inViewMargin="-10%" delay={0.12}>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[color-mix(in_srgb,var(--design-ink)_70%,transparent)]">
            Ten tools I keep open. Years in the seat, last project that paid
            the rent.
          </p>
        </BlurFade>

        <div className="relative mt-12 overflow-hidden border-y border-[color:var(--design-rule)] py-6">
          <Marquee pauseOnHover className="[--duration:36s] [--gap:2.25rem]">
            {STACK_PILLS.map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center border border-[color:var(--design-rule)] px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-[color:var(--design-ink)]"
              >
                {pill}
              </span>
            ))}
          </Marquee>
        </div>

        <BlurFade inView inViewMargin="-10%" delay={0.05}>
          <ul className="mt-12 divide-y divide-[color:var(--design-rule)] border-y border-[color:var(--design-rule)]">
            {SKILLS.map((s) => (
              <li
                key={s.name}
                className="grid grid-cols-[1fr_auto] items-baseline gap-4 py-5 sm:grid-cols-[1.5fr_4rem_2fr] sm:gap-8"
              >
                <span className="font-display text-base font-medium text-[color:var(--design-ink)] sm:text-lg">
                  {s.name}
                </span>
                <span className="font-mono text-xs tabular-nums text-[color:var(--design-secondary)] sm:text-sm">
                  {s.years}
                </span>
                <span className="hidden font-mono text-xs text-[color-mix(in_srgb,var(--design-ink)_70%,transparent)] sm:block">
                  {s.last}
                </span>
              </li>
            ))}
          </ul>
        </BlurFade>
      </div>
    </section>
  );
}
