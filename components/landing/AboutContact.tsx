import Link from "next/link";
import { HyperText } from "@/components/registry/magicui/hyper-text";
import { ShimmerButton } from "@/components/registry/magicui/shimmer-button";
import { BlurFade } from "@/components/registry/magicui/blur-fade";

const SOCIALS: { label: string; href: string; handle: string }[] = [
  {
    label: "GitHub",
    href: process.env.NEXT_PUBLIC_GITHUB_URL ?? "https://github.com/sumitgogia",
    handle: "@sumitgogia"},
  {
    label: "LinkedIn",
    href:
      process.env.NEXT_PUBLIC_LINKEDIN_URL ??
      "https://linkedin.com/in/sumitgogia",
    handle: "in/sumitgogia"},
  {
    label: "X",
    href: "https://x.com/sumitgogia",
    handle: "@sumitgogia"}];

const EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@sumitgogia.dev";

export function AboutContact() {
  return (
    <section
      id="05"
      aria-labelledby="about-heading"
      className="border-b border-[color:var(--design-rule)] bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <BlurFade inView inViewMargin="-10%">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.34em] text-[color:var(--design-secondary)]">
                05 / About + Contact
              </p>
            </BlurFade>
            <BlurFade inView inViewMargin="-10%" delay={0.06}>
              <h2
                id="about-heading"
                className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-[color:var(--design-ink)] sm:text-5xl"
              >
                Eight years on Node, two on PyTorch.
              </h2>
            </BlurFade>
            <BlurFade inView inViewMargin="-10%" delay={0.12}>
              <HyperText
                as="p"
                className="mt-6 max-w-md text-lg leading-relaxed text-[color-mix(in_srgb,var(--design-ink)_80%,transparent)]"
                startOnView
                animateOnHover={false}
                duration={600}
              >
                I build systems that ship and models that learn.
              </HyperText>
            </BlurFade>
            <BlurFade inView inViewMargin="-10%" delay={0.18}>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-[color-mix(in_srgb,var(--design-ink)_70%,transparent)]">
                Bengaluru-based, open to contract work and short engagements.
                Best fit: multi-tenant APIs, agentic backends, and the odd
                weekend model.
              </p>
            </BlurFade>
            <BlurFade inView inViewMargin="-10%" delay={0.24}>
              <ul className="mt-10 divide-y divide-[color:var(--design-rule)] border-y border-[color:var(--design-rule)]">
                {SOCIALS.map((s) => (
                  <li
                    key={s.label}
                    className="grid grid-cols-[5rem_1fr_auto] items-baseline gap-4 py-4"
                  >
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-[color:var(--design-secondary)]">
                      {s.label}
                    </span>
                    <span className="font-mono text-sm text-[color:var(--design-ink)]">
                      {s.handle}
                    </span>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-[color:var(--design-ink)] hover:text-[color:var(--design-tertiary)]"
                    >
                      Open →
                    </a>
                  </li>
                ))}
              </ul>
            </BlurFade>
          </div>

          <BlurFade inView inViewMargin="-10%" delay={0.1}>
            <form
              action={`mailto:${EMAIL}`}
              method="post"
              encType="text/plain"
              className="border border-[color:var(--design-rule)] bg-background p-6 lg:p-8"
            >
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.32em] text-[color:var(--design-secondary)]">
                Send a note
              </p>
              <h3 className="mt-4 font-display text-2xl font-bold leading-tight tracking-[-0.015em] text-[color:var(--design-ink)]">
                Opens your mail client.
              </h3>
              <p className="mt-3 text-sm text-[color-mix(in_srgb,var(--design-ink)_70%,transparent)]">
                No backend. The form hands off to{" "}
                <span className="font-mono text-[color:var(--design-ink)]">
                  mailto:
                </span>{" "}
                with your message pre-filled.
              </p>
              <div className="mt-8 space-y-5">
                <label className="block">
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-[color:var(--design-secondary)]">
                    Name
                  </span>
                  <input
                    type="text"
                    name="name"
                    required
                    className="mt-2 block w-full border-0 border-b border-[color:var(--design-rule)] bg-transparent py-2 font-body text-base text-[color:var(--design-ink)] outline-none focus:border-[color:var(--design-ink)]"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-[color:var(--design-secondary)]">
                    Message
                  </span>
                  <textarea
                    name="body"
                    required
                    rows={5}
                    className="mt-2 block w-full resize-none border border-[color:var(--design-rule)] bg-transparent p-3 font-body text-base text-[color:var(--design-ink)] outline-none focus:border-[color:var(--design-ink)]"
                  />
                </label>
                <ShimmerButton
                  type="submit"
                  background="rgba(0,0,0,1)"
                  shimmerColor="#DC2626"
                  className="w-full font-mono uppercase tracking-[0.24em] text-white"
                >
                  <span className="px-2 text-white">Email Sumit →</span>
                </ShimmerButton>
              </div>
            </form>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
