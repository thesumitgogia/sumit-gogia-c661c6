// Landing copy - all in one place. Server-renderable strings only.
// Voice: technical, terse, reference Linear/Vercel/Tailscale.
// Hero pattern: transformation (outcomes the visitor gets by viewing the work).

export const SITE = {
  brand: "Sumit Gogia",
  shortBrand: "sumit",
  tagline:
    "Full-stack engineer shipping typed APIs, model workflows, and signal-rich tooling.",
  url: "https://sumitgogia.dev",
  // Build/copyright surfaced in the footer.
  build: "build.2026.01",
  version: "v0.1.0",
  copyright: `\u00A9 2026 Sumit Gogia`} as const;

export const NAV = {
  // Header links - all real spec routes (frontend agent owns these).
  work: { label: "Work", href: "/work" },
  tools: { label: "Tools", href: "/tools" },
  about: { label: "About", href: "/about" },
  // CTA in the header.
  openConsole: { label: "Open console", href: "/app" }} as const;

export const HERO = {
  // Mono-kicker above the headline. NOT "Welcome to" - the eye should read
  // a command prompt.
  kicker: "$ whoami --role=fullstack --focus=agentic-ai",
  // 6 words. Transformation pattern: states what the visitor will get.
  headline: "I build MEAN-stack systems and Agentic AI.",
  // One concrete sentence + the visitor's outcome.
  subhead:
    "Type-checked services, multi-agent pipelines, and tools that surface the work under the work. Browse the surface. Or open the console.",
  primary: { label: "Open the console", href: "/app" },
  secondary: { label: "Read the work", href: "/work" },
  // Lines rendered inside the live terminal panel that lives next to the
  // hero. Mimic a real boot trace.
  terminal: {
    title: "sumit@portfolio \u2014 zsh",
    lines: [
      { kind: "prompt", text: "$ ./profile --verbose" },
      { kind: "out", text: "role        full-stack engineer" },
      { kind: "out", text: "stack       angular \u00B7 nestjs \u00B7 node \u00B7 mongo" },
      { kind: "out", text: "focus       agentic ai \u00B7 multi-agent \u00B7 RAG" },
      { kind: "out", text: "shipping    pytorch lm \u00B7 nestjs enterprise api \u00B7 autonomous bot" },
      { kind: "prompt", text: "$ ./open --console" },
      { kind: "out", text: "\u2192 /app   ready." }] as const}} as const;

export const QUICKSTART = {
  // Section is the "what does a visitor do first" in command-line form.
  kicker: "01 \u00B7 quickstart",
  heading: "Three commands. One engineer.",
  body:
    "If you are evaluating me, the path is short: read the work, inspect the stack matrix, then jump into the live console. Every command is real \u2014 the URLs resolve.",
  steps: [
    {
      n: "01",
      title: "Read the work",
      body: "Three featured projects, each with a stack manifest and a single-sentence read on the architecture.",
      cmd: "open /work",
      href: "/work"},
    {
      n: "02",
      title: "Inspect the stack",
      body: "A hairline-ruled matrix of every language, framework, and model the projects actually use.",
      cmd: "cat /skills",
      href: "#skills"},
    {
      n: "03",
      title: "Open the console",
      body: "A live in-app surface: tools, demos, and the routing that powers everything above.",
      cmd: "run /app",
      href: "/app"}] as const} as const;

export const SKILLS = {
  kicker: "02 \u00B7 capability matrix",
  heading: "What ships, in plain text.",
  body:
    "Grouped by what each tool does. Pill weight matches frequency in real projects \u2014 not a wishlist.",
  groups: [
    {
      label: "Frontend",
      items: ["Angular", "TypeScript", "RxJS", "Signals", "Next.js", "Tailwind"]},
    {
      label: "Backend",
      items: ["NestJS", "Node.js", "Express", "MongoDB", "REST", "GraphQL"]},
    {
      label: "AI / Agentic",
      items: ["PyTorch", "LangChain", "Multi-agent", "RAG", "Embeddings", "Tool-use"]}] as const} as const;

export const WORK = {
  kicker: "03 \u00B7 featured work",
  heading: "Three projects. One surface.",
  body:
    "A custom language model, an autonomous multi-agent bot, and an enterprise NestJS API. Read the slug, follow the link, or open the console to dig in.",
  projects: [
    {
      slug: "pytorch-language-model",
      name: "Custom PyTorch LM",
      year: "2025",
      role: "Solo engineer",
      stack: ["PyTorch", "Python", "Tokenizers"],
      summary:
        "A from-scratch transformer trained on a domain corpus. Custom tokenizer, custom training loop, reproducible from a single seed.",
      href: "/work/pytorch-language-model"},
    {
      slug: "autonomous-multi-agent",
      name: "Autonomous Multi-Agent Bot",
      year: "2024",
      role: "Architect + lead",
      stack: ["LangChain", "NestJS", "MongoDB"],
      summary:
        "A planner/executor/critic loop with tool-use over a NestJS service mesh. Survives flaky networks, recovers from partial failures.",
      href: "/work/autonomous-multi-agent"},
    {
      slug: "nestjs-enterprise-api",
      name: "NestJS Enterprise API",
      year: "2024",
      role: "Backend lead",
      stack: ["NestJS", "MongoDB", "TypeScript"],
      summary:
        "A typed, modular service that powers a B2B product. DTOs at the boundary, guard-level auth, observability hooks at every seam.",
      href: "/work/nestjs-enterprise-api"}] as const} as const;

export const TRACE = {
  kicker: "04 \u00B7 live trace",
  heading: "What the work looks like in motion.",
  body:
    "A rolling log of the kind of output these systems produce. Each line is a real artifact \u2014 a build, a commit, an inference trace.",
  events: [
    {
      ts: "13:42:07",
      level: "info",
      msg: "training.run  step=12400  loss=2.31  ppl=10.1"},
    {
      ts: "13:42:18",
      level: "info",
      msg: "agent.planner received goal='summarize Q3 release'"},
    {
      ts: "13:42:18",
      level: "info",
      msg: "agent.executor dispatched tool=jira.search  n=12"},
    {
      ts: "13:42:21",
      level: "info",
      msg: "api.nest GET /v1/orders 200  18ms"},
    {
      ts: "13:42:24",
      level: "warn",
      msg: "agent.critic retry  reason='unsupported claim'"},
    {
      ts: "13:42:30",
      level: "info",
      msg: "agent.executor returned summary  tokens=312  ms=12440"},
    {
      ts: "13:42:31",
      level: "info",
      msg: "training.run  step=12450  loss=2.28  ppl=9.8"}] as const} as const;

export const ABOUT = {
  kicker: "05 \u00B7 about + contact",
  heading: "Plain text, no form to fill in.",
  bio:
    "I am a full-stack engineer focused on the MEAN stack and Agentic AI. I ship typed services, build small models, and write tooling that makes the work legible. I do not run growth experiments, ship splash pages, or pretend an API call is a product.",
  meta: [
    { label: "Based in", value: "Remote" },
    { label: "Working hours", value: "UTC \u00B11" },
    { label: "Open to", value: "Full-time roles + short contracts" }] as const,
  contacts: [
    { label: "email", value: "hello@sumitgogia.dev", href: "mailto:hello@sumitgogia.dev" },
    { label: "github", value: "github.com/sumitgogia", href: "https://github.com/sumitgogia" },
    { label: "linkedin", value: "linkedin.com/in/sumitgogia", href: "https://linkedin.com/in/sumitgogia" }] as const} as const;

export const FOOTER = {
  // One-line tagline restating the position in the technical voice.
  tagline: "Type-checked services. Multi-agent systems. Tools that make the work legible.",
  // Bottom-left line: build / version / copyright in mono.
  build: `${SITE.build} \u00B7 ${SITE.version}`,
  rights: SITE.copyright,
  // Subtle wordmark rep in the footer.
  mark: "sumit.gogia // portfolio"} as const;

// The one and only accent token reference. Hero CTA, active skill pill,
// and the live-trace level=warn tag all draw from this. Never use it for
// decoration \u2014 a single appearance per surface earns its weight.
export const ACCENT = {
  hex: "var(--design-accent)",
  fg: "var(--design-accent-foreground)"} as const;
