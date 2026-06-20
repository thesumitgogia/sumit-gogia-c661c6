"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { BlurFade } from "@/components/registry/magicui/blur-fade";
import { DotPattern } from "@/components/registry/magicui/dot-pattern";
import { BorderBeam } from "@/components/registry/magicui/border-beam";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@sumitgogia.dev";
const GITHUB =
  process.env.NEXT_PUBLIC_GITHUB_URL ?? "https://github.com/sumitgogia";
const LINKEDIN =
  process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "https://linkedin.com/in/sumitgogia";

type Status = "idle" | "ready" | "sending" | "sent" | "error";

const ANCHORS: ReadonlyArray<{
  label: string;
  value: string;
  href: string;
  arrow: string;
  hint: string;
}> = [
  {
    label: "email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    arrow: "\u2192",
    hint: "lowest friction"},
  {
    label: "github",
    value: "github.com/sumitgogia",
    href: GITHUB,
    arrow: "\u2197",
    hint: "code + writeups"},
  {
    label: "linkedin",
    value: "linkedin.com/in/sumitgogia",
    href: LINKEDIN,
    arrow: "\u2197",
    hint: "experience + referrals"},
  {
    label: "calendar",
    value: "cal.com/sumitgogia/30m",
    href: "#",
    arrow: "\u2197",
    hint: "30 min, async-friendly"}];

export default function ContactPage() {
  const [name, setName] = React.useState<string>("");
  const [email, setEmail] = React.useState<string>("");
  const [topic, setTopic] = React.useState<string>("contract");
  const [message, setMessage] = React.useState<string>("");
  const [status, setStatus] = React.useState<Status>("idle");
  const [touched, setTouched] = React.useState<boolean>(false);

  const trimmedMessage = message.trim();
  const nameValid = name.trim().length >= 2;
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const messageValid = trimmedMessage.length >= 8;
  const formValid = nameValid && emailValid && messageValid;

  React.useEffect(() => {
    if (status === "sent") {
      const t = setTimeout(() => setStatus("ready"), 4000);
      return () => clearTimeout(t);
    }
  }, [status]);

  const handleSubmit = React.useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setTouched(true);
      if (!formValid) return;

      setStatus("sending");
      const subject = `[${topic}] ${name}`;
      const body = `From: ${name} <${email}>\nTopic: ${topic}\n\n${trimmedMessage}\n`;
      const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(
        subject,
      )}&body=${encodeURIComponent(body)}`;

      // Defer the navigation so the UI can paint the sending state.
      window.setTimeout(() => {
        window.location.href = mailto;
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
        setTouched(false);
      }, 220);
    },
    [formValid, message, name, email, topic, trimmedMessage],
  );

  return (
    <>
      <ContactHero />
      <Channels />
      <FormBlock
        name={name}
        email={email}
        topic={topic}
        message={message}
        status={status}
        touched={touched}
        nameValid={nameValid}
        emailValid={emailValid}
        messageValid={messageValid}
        formValid={formValid}
        onName={setName}
        onEmail={setEmail}
        onTopic={setTopic}
        onMessage={setMessage}
        onTouched={() => setTouched(true)}
        onSubmit={handleSubmit}
      />
      <Availability />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Hero                                                                       */
/* -------------------------------------------------------------------------- */

function ContactHero() {
  return (
    <section
      aria-labelledby="contact-hero-heading"
      className="relative isolate overflow-hidden border-b border-border bg-background"
    >
      <DotPattern
        width={20}
        height={20}
        cx={1}
        cy={1}
        cr={1}
        className="opacity-20 text-muted-foreground [mask-image:radial-gradient(ellipse_at_top_left,white,transparent_65%)]"
      />
      <div className="relative z-10 mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
          <Link
            href="/app"
            className="border-b border-transparent transition-colors hover:border-foreground hover:text-foreground"
          >
            console
          </Link>
          <span aria-hidden>/</span>
          <span className="text-foreground">/contact</span>
        </div>

        <div className="mt-6 grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <BlurFade delay={0.05} duration={0.5}>
              <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
                <span aria-hidden className="text-[color:var(--design-accent)]">
                  &gt;
                </span>
                $ contact --open
              </p>
            </BlurFade>
            <h1
              id="contact-hero-heading"
              className="mt-5 font-display text-[clamp(2.25rem,5.6vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-foreground text-balance"
            >
              Reach out. No form to fill in<span className="text-[color:var(--design-accent)]">.</span>
            </h1>
            <BlurFade delay={0.15} duration={0.55}>
              <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted-foreground sm:text-base">
                Four anchors. One form. All traffic lands in the same inbox,
                read once a day, replied to within a working day. Pick the
                surface that matches the question.
              </p>
            </BlurFade>
            <BlurFade delay={0.22} duration={0.55}>
              <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
                <span className="flex items-center gap-2 rounded-sm border border-border bg-card px-2 py-1">
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full bg-[color:var(--design-accent)]"
                  />
                  inbox · open
                </span>
                <span className="flex items-center gap-2 rounded-sm border border-border bg-card px-2 py-1">
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60"
                  />
                  reply · &lt; 24h
                </span>
                <span className="flex items-center gap-2 rounded-sm border border-border bg-card px-2 py-1">
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60"
                  />
                  timezone · ist utc+5:30
                </span>
              </div>
            </BlurFade>
          </div>

          <BlurFade delay={0.2} duration={0.55}>
            <div className="overflow-hidden rounded-md border border-border bg-card">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <span className="font-mono text-[11px] tracking-[0.22em] text-foreground uppercase">
                  contact.manifest
                </span>
                <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase tabular-nums">
                  4 anchors
                </span>
              </div>
              <ol className="divide-y divide-border font-mono text-[12px]">
                {ANCHORS.map((a, i) => (
                  <li
                    key={a.label}
                    className="grid grid-cols-[3rem_1fr] items-center gap-3 px-4 py-2.5"
                  >
                    <span className="text-muted-foreground tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-foreground">
                      {a.label}{" "}
                      <span className="text-muted-foreground">
                        · {a.hint}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Channels                                                                   */
/* -------------------------------------------------------------------------- */

function Channels() {
  return (
    <section
      aria-labelledby="channels-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
              channels
            </p>
            <h2
              id="channels-heading"
              className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-foreground text-balance"
            >
              Four anchors, one inbox.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
              Email is the lowest friction. GitHub for code review,
              LinkedIn for a longer thread, calendar when the back-and-forth
              is the work itself.
            </p>
          </div>

          <ul className="overflow-hidden rounded-md border border-border bg-card">
            {ANCHORS.map((row, i) => (
              <BlurFade
                key={row.label}
                inView
                inViewMargin="-10%"
                delay={0.05 + i * 0.06}
                className="block"
              >
                <li
                  className={cn(
                    "group grid grid-cols-[5rem_1fr_auto] items-center gap-3 px-5 py-4",
                    i > 0 && "border-t border-border",
                    "transition-colors hover:bg-background",
                  )}
                >
                  <span className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
                    {row.label}
                  </span>
                  <div className="min-w-0">
                    <Link
                      href={row.href}
                      target={row.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        row.href.startsWith("http") ? "noreferrer" : undefined
                      }
                      className="block truncate font-mono text-[13px] tabular-nums text-foreground transition-colors hover:text-[color:var(--design-accent)]"
                    >
                      {row.value}
                    </Link>
                    <span className="mt-0.5 block font-mono text-[10px] tracking-[0.04em] text-muted-foreground">
                      {row.hint}
                    </span>
                  </div>
                  <span aria-hidden className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-[color:var(--design-accent)]">
                    {row.arrow}
                  </span>
                </li>
              </BlurFade>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Form                                                                       */
/* -------------------------------------------------------------------------- */

interface FormBlockProps {
  name: string;
  email: string;
  topic: string;
  message: string;
  status: Status;
  touched: boolean;
  nameValid: boolean;
  emailValid: boolean;
  messageValid: boolean;
  formValid: boolean;
  onName: (v: string) => void;
  onEmail: (v: string) => void;
  onTopic: (v: string) => void;
  onMessage: (v: string) => void;
  onTouched: () => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

function FormBlock(p: FormBlockProps) {
  return (
    <section
      aria-labelledby="form-heading"
      className="border-b border-border bg-card"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
              send a note
            </p>
            <h2
              id="form-heading"
              className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-foreground text-balance"
            >
              Opens your mail client.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
              No backend. The form composes a message and hands off to{" "}
              <span className="font-mono text-foreground">mailto:</span> with
              the subject and body pre-filled.
            </p>

            <FormStatus status={p.status} formValid={p.formValid} />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-md border border-border bg-background"
          >
            <BorderBeam
              size={120}
              duration={9}
              colorFrom="var(--design-accent)"
              colorTo="transparent"
              borderWidth={1}
            />
            <form
              onSubmit={p.onSubmit}
              noValidate
              className="flex flex-col"
              aria-describedby="form-status"
            >
              <div className="flex items-center justify-between border-b border-border px-5 py-3">
                <span className="font-mono text-[11px] tracking-[0.22em] text-foreground uppercase">
                  compose.sh
                </span>
                <span className="font-mono text-[10px] tracking-[0.22em] text-muted-foreground uppercase tabular-nums">
                  {p.formValid
                    ? "3/3 valid"
                    : p.touched
                      ? `${[p.nameValid, p.emailValid, p.messageValid].filter(Boolean).length}/3 valid`
                      : "untouched"}
                </span>
              </div>

              <div className="grid gap-5 px-5 py-5 sm:grid-cols-2">
                <Field
                  id="contactName"
                  label="name"
                  hint="shown in the greeting"
                  error={p.touched && !p.nameValid}
                >
                  <Input
                    id="contactName"
                    name="name"
                    autoComplete="name"
                    placeholder="Ada Lovelace"
                    value={p.name}
                    onChange={(e) => p.onName(e.target.value)}
                    onBlur={p.onTouched}
                    aria-invalid={p.touched && !p.nameValid}
                    required
                  />
                </Field>

                <Field
                  id="contactEmail"
                  label="reply-to"
                  hint="for the reply"
                  error={p.touched && !p.emailValid}
                >
                  <Input
                    id="contactEmail"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@team.co"
                    value={p.email}
                    onChange={(e) => p.onEmail(e.target.value)}
                    onBlur={p.onTouched}
                    aria-invalid={p.touched && !p.emailValid}
                    required
                  />
                </Field>
              </div>

              <div className="px-5">
                <fieldset>
                  <legend className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
                    topic
                  </legend>
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        { v: "contract", l: "contract" },
                        { v: "role", l: "role" },
                        { v: "advisor", l: "advisor" },
                        { v: "writing", l: "writing" },
                        { v: "other", l: "other" }] as const
                    ).map((opt) => {
                      const active = p.topic === opt.v;
                      return (
                        <button
                          key={opt.v}
                          type="button"
                          onClick={() => p.onTopic(opt.v)}
                          aria-pressed={active}
                          className={cn(
                            "rounded-full border px-3 py-1 font-mono text-[10.5px] tracking-[0.18em] uppercase transition-colors",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                            active
                              ? "border-[color:var(--design-accent)] text-[color:var(--design-accent)]"
                              : "border-border text-muted-foreground hover:border-foreground hover:text-foreground",
                          )}
                        >
                          {opt.l}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              </div>

              <div className="mt-5 px-5">
                <Field
                  id="contactMessage"
                  label="message"
                  hint={`${(p.message ?? "").trim().length} / 8 min characters`}
                  error={p.touched && !p.messageValid}
                >
                  <Textarea
                    id="contactMessage"
                    name="message"
                    placeholder="One paragraph is plenty. Project, timeline, budget range if relevant."
                    rows={6}
                    value={p.message}
                    onChange={(e) => p.onMessage(e.target.value)}
                    onBlur={p.onTouched}
                    aria-invalid={p.touched && !p.messageValid}
                    required
                  />
                </Field>
              </div>

              <div className="flex flex-col-reverse items-stretch justify-between gap-3 border-t border-border px-5 py-4 sm:flex-row sm:items-center">
                <span className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
                  to{" "}
                  <span className="text-foreground tabular-nums">{EMAIL}</span>
                </span>
                <SubmitButton
                  status={p.status}
                  disabled={!p.formValid && p.touched}
                  formValid={p.formValid}
                />
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  hint,
  error,
  children}: {
  id: string;
  label: string;
  hint?: string;
  error?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between">
        <Label
          htmlFor={id}
          className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase"
        >
          {label}
        </Label>
        {hint ? (
          <span
            className={cn(
              "font-mono text-[10px] tracking-[0.04em] tabular-nums",
              error ? "text-[color:var(--design-accent)]" : "text-muted-foreground",
            )}
          >
            {hint}
          </span>
        ) : null}
      </div>
      {children}
    </div>
  );
}

function SubmitButton({
  status,
  disabled,
  formValid}: {
  status: Status;
  disabled: boolean;
  formValid: boolean;
}) {
  const label =
    status === "sending"
      ? "opening mail client\u2026"
      : status === "sent"
        ? "drafted \u2713"
        : "send via mailto";
  return (
    <button
      type="submit"
      disabled={status === "sending" || (disabled && !formValid)}
      aria-disabled={status === "sending" || !formValid}
      className={cn(
        "inline-flex items-center justify-between gap-3 rounded-md px-4 py-2.5 font-mono text-[11.5px] tracking-[0.18em] uppercase",
        "transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        formValid && status !== "sent"
          ? "bg-[color:var(--design-accent)] text-[color:var(--design-accent-foreground)] hover:bg-foreground hover:text-background"
          : "border border-border bg-card text-foreground hover:border-foreground",
        status === "sending" && "cursor-wait opacity-80",
      )}
    >
      <span>{label}</span>
      <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
        {status === "sent" ? "\u2713" : "\u2192"}
      </span>
    </button>
  );
}

function FormStatus({ status, formValid }: { status: Status; formValid: boolean }) {
  const copy = (() => {
    if (status === "sent") {
      return {
        tone: "ready" as const,
        msg: "Draft handed off to your mail client. Hit send there."};
    }
    if (status === "sending") {
      return {
        tone: "ready" as const,
        msg: "Composing the mailto URL\u2026"};
    }
    if (!formValid) {
      return {
        tone: "idle" as const,
        msg: "Fill the three required fields to enable the send."};
    }
    return {
      tone: "ready" as const,
      msg: "Ready. Send will open your default mail client."};
  })();

  return (
    <div
      id="form-status"
      role="status"
      aria-live="polite"
      className="mt-6 flex items-start gap-3 rounded-md border border-border bg-background p-4"
    >
      <Badge
        variant="outline"
        className={cn(
          "rounded-sm border-border px-1.5 py-0 font-mono text-[9.5px] tracking-[0.22em] uppercase",
          copy.tone === "ready" &&
            "border-[color:var(--design-accent)] text-[color:var(--design-accent)]",
        )}
      >
        {status === "sent"
          ? "sent"
          : status === "sending"
            ? "sending"
            : formValid
              ? "ready"
              : "waiting"}
      </Badge>
      <p className="font-mono text-[12px] leading-6 text-muted-foreground">
        {copy.msg}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Availability                                                               */
/* -------------------------------------------------------------------------- */

function Availability() {
  const items: ReadonlyArray<{
    k: string;
    v: string;
    hint: string;
  }> = [
    { k: "open for", v: "contract", hint: "4\u201312 week engagements" },
    { k: "open for", v: "advisory", hint: "1 hr/wk, async" },
    { k: "open for", v: "writing", hint: "guest posts, conference talks" },
    { k: "closed for", v: "full-time", hint: "until Q3 2026" }];
  return (
    <section
      aria-labelledby="availability-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-[var(--design-section-y)] lg:px-10">
        <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[color:var(--design-accent)] uppercase">
              availability
            </p>
            <h2
              id="availability-heading"
              className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-foreground text-balance"
            >
              What I\u2019m taking, what I\u2019m not.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground">
              Honest framing: short engagements, async-friendly advisory, and
              the occasional writing slot. Full-time is closed for now.
            </p>
          </div>

          <ul className="divide-y divide-border overflow-hidden rounded-md border border-border bg-card">
            {items.map((row, i) => (
              <BlurFade
                key={`${row.v}-${i}`}
                inView
                inViewMargin="-10%"
                delay={0.05 + i * 0.05}
                className="block"
              >
                <li className="grid grid-cols-[6rem_1fr_auto] items-center gap-3 px-5 py-3.5">
                  <span className="font-mono text-[10.5px] tracking-[0.22em] text-muted-foreground uppercase">
                    {row.k}
                  </span>
                  <span className="font-mono text-[13px] text-foreground tabular-nums">
                    {row.v}
                  </span>
                  <span className="font-mono text-[10.5px] tracking-[0.04em] text-muted-foreground">
                    {row.hint}
                  </span>
                </li>
              </BlurFade>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}