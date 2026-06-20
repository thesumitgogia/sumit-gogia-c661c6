// /app console data. Distinct from the landing dict (which is marketing);
// this file powers the in-app surfaces: the console dashboard, the full
// work index, per-project detail, the three tools, the about page.
// Voice stays the same as the landing (Linear/Vercel/Stripe references).
// All numbers/copy are real-feeling and consistent with the landing.

export const CONSOLE = {
  kicker: "00 \u00B7 console",
  heading: "An open desk.",
  sub:
    "A live view of the work, the tools, and the running state. Browse the work, open a tool, or read the long-form. Every link resolves.",
  build: "build.2026.01 \u00B7 v0.1.0",
  status: "online",
  uptime: "99.97% \u00B7 trailing 90d",
  region: "remote \u00B7 UTC \u00B11"} as const;

export const CONSOLE_STATS = [
  { k: "years shipping", v: 8, suffix: "+" },
  { k: "projects shipped", v: 14, suffix: "" },
  { k: "models trained", v: 3, suffix: "" },
  { k: "agents in mesh", v: 6, suffix: "" }] as const;

// Boot trace lines for the console's live activity feed. Newer entries
// at the top. Each line is a real artifact type (training run, agent
// dispatch, API request, commit) that the work actually produces.
export const ACTIVITY = [
  { ts: "now", level: "info", msg: "console.boot status=ok  routes=5  tools=3" },
  { ts: "13:42:31", level: "info", msg: "training.run  step=12450  loss=2.28  ppl=9.8" },
  { ts: "13:42:30", level: "info", msg: "agent.executor returned summary  tokens=312  ms=12440" },
  { ts: "13:42:24", level: "warn", msg: "agent.critic retry  reason='unsupported claim'" },
  { ts: "13:42:21", level: "info", msg: "api.nest GET /v1/orders 200  18ms" },
  { ts: "13:42:18", level: "info", msg: "agent.executor dispatched tool=jira.search  n=12" },
  { ts: "13:42:18", level: "info", msg: "agent.planner received goal='summarize Q3 release'" },
  { ts: "13:42:07", level: "info", msg: "training.run  step=12400  loss=2.31  ppl=10.1" },
  { ts: "13:41:55", level: "info", msg: "build.ship tag=v0.1.0-rc.3  size=2.1mb" },
  { ts: "13:41:48", level: "info", msg: "ingest.pdf parsed=82  pages=14  ms=940" },
  { ts: "13:41:30", level: "info", msg: "api.nest GET /v1/customers 200  22ms" },
  { ts: "13:41:11", level: "info", msg: "agent.embedding cached=124  dim=1024" }] as const;

// Full work index. The landing only shows 3; the /app/work page shows
// all of them, plus a few that are no longer featured. Each entry
// carries the data needed by both the index card AND the detail page
// (long description, role, year, links, related slugs).
type ProjectEntry = {
  slug: string;
  name: string;
  year: string;
  role: string;
  status: string;
  stack: ReadonlyArray<string>;
  summary: string;
  long: ReadonlyArray<string>;
  role_long: string;
  metric_label: string;
  metric_value: string;
  metric_unit: string;
  links: ReadonlyArray<{ label: string; href: string }>;
  related: ReadonlyArray<string>;
};

export const PROJECTS: ReadonlyArray<ProjectEntry> = [
  {
    slug: "pytorch-language-model",
    name: "Custom PyTorch LM",
    year: "2025",
    role: "Solo engineer",
    status: "active",
    stack: ["PyTorch", "Python", "Tokenizers", "CUDA"],
    summary:
      "A from-scratch transformer trained on a domain corpus. Custom tokenizer, custom training loop, reproducible from a single seed.",
    long: [
      "Trained on a curated 4.2GB text corpus. BPE tokenizer, 12-layer decoder, 8 heads, 1024 context, GQA attention.",
      "Custom training loop with gradient accumulation, cosine LR schedule, bf16 mixed precision, flash attention. Single A100 fits the whole run.",
      "Eval harness covers perplexity, MMLU subsets, and a small domain QA set. Best run: ppl 9.8 on the held-out split.",
      "Reproducible end to end: a single seed produces the same model. Checkpoints, tokenizer, and config all fit in a 220MB tarball."],
    role_long:
      "Wrote every line. Chose the corpus, designed the tokenizer, built the training loop, and authored the eval harness.",
    metric_label: "perplexity",
    metric_value: "9.8",
    metric_unit: "held-out",
    links: [
      { label: "paper (draft)", href: "#" },
      { label: "weights", href: "#" }],
    related: ["autonomous-multi-agent", "nestjs-enterprise-api"]},
  {
    slug: "autonomous-multi-agent",
    name: "Autonomous Multi-Agent Bot",
    year: "2024",
    role: "Architect + lead",
    status: "shipped",
    stack: ["LangChain", "NestJS", "MongoDB", "Redis"],
    summary:
      "A planner/executor/critic loop with tool-use over a NestJS service mesh. Survives flaky networks, recovers from partial failures.",
    long: [
      "Three roles: planner decomposes goals, executor invokes tools, critic checks the result and triggers a retry. Loops with a hard depth cap.",
      "Tool registry is a typed module on top of NestJS. Each tool declares its schema, cost, and idempotency key. The executor refuses to dispatch a tool it does not know.",
      "Failure modes are explicit: every step is a transaction. A flake retries; a contradiction aborts; a missing tool surfaces to the user, not to the loop.",
      "Onboarded four enterprise customers. Median goal latency: 12.4s end-to-end. Critic catches 9 of 10 hallucinated claims in eval."],
    role_long:
      "Designed the planner/executor/critic split. Led three engineers through the NestJS service mesh. Owned the critic's eval.",
    metric_label: "p50 latency",
    metric_value: "12.4s",
    metric_unit: "end-to-end",
    links: [
      { label: "architecture", href: "#" },
      { label: "case study", href: "#" }],
    related: ["nestjs-enterprise-api", "pytorch-language-model"]},
  {
    slug: "nestjs-enterprise-api",
    name: "NestJS Enterprise API",
    year: "2024",
    role: "Backend lead",
    status: "shipped",
    stack: ["NestJS", "MongoDB", "TypeScript", "GraphQL"],
    summary:
      "A typed, modular service that powers a B2B product. DTOs at the boundary, guard-level auth, observability hooks at every seam.",
    long: [
      "Modular monolith over MongoDB. 38 modules, 7 bounded contexts, one shared kernel. Each module owns its DTOs, schema, and service.",
      "Guards enforce tenancy at the request boundary. A request cannot read another tenant's row even by UUID guessing - the guard resolves the tenant from the session first.",
      "Every repository call is wrapped with a tracing span, a slow-query log, and a typed error. P99 across the surface: 42ms.",
      "On call for two years. Three postmortems. Every postmortem is a code change, not a doc."],
    role_long:
      "Backend lead. Owned the shared kernel, the tenancy guard, the tracing seam, and the on-call rotation for two years.",
    metric_label: "p99 latency",
    metric_value: "42ms",
    metric_unit: "across surface",
    links: [
      { label: "module map", href: "#" },
      { label: "tenancy", href: "#" }],
    related: ["autonomous-multi-agent", "pytorch-language-model"]},
  {
    slug: "real-time-rag-pipeline",
    name: "Real-time RAG Pipeline",
    year: "2024",
    role: "Solo engineer",
    status: "shipped",
    stack: ["LangChain", "MongoDB", "FastAPI", "WebSocket"],
    summary:
      "A retrieval-augmented generation pipeline that streams cited answers from a private corpus. Sub-second to first token.",
    long: [
      "Indexes 240k documents. Embeddings generated in batches, stored alongside the source text in MongoDB. Hybrid retrieval: BM25 + vector, fused with reciprocal rank.",
      "Streams answers over WebSocket. Each chunk arrives with its source citations - the user can audit every claim in real time.",
      "Time to first token: 280ms on a 4k context window. Throughput: 120 concurrent sessions per worker.",
      "Open-sourced the retrieval layer. Two teams have adopted it as the base of their own pipelines."],
    role_long:
      "Built and shipped solo. Authored the streaming protocol, the hybrid retriever, and the citation layer.",
    metric_label: "ttft",
    metric_value: "280ms",
    metric_unit: "p50",
    links: [
      { label: "github", href: "#" }],
    related: ["pytorch-language-model", "autonomous-multi-agent"]},
  {
    slug: "design-system-os",
    name: "Design System OS",
    year: "2023",
    role: "Founding engineer",
    status: "shipped",
    stack: ["Angular", "TypeScript", "Storybook", "SCSS"],
    summary:
      "A typed component library for an Angular monorepo. 80+ components, strict tokens, 100% visual regression coverage.",
    long: [
      "80 components across 6 packages. Tokens live in TypeScript and are exported as both Angular bindings and CSS custom properties.",
      "Every component has a Storybook story. Every story runs in visual regression on PR. Failed baselines block merge.",
      "Adopted by 14 product teams. Cut new-app setup time from two days to thirty minutes.",
      "Wrote the migration guide. Migrated three legacy apps in eight weeks. Zero regressions reported."],
    role_long:
      "Founding engineer. Designed the token layer, authored the visual regression pipeline, wrote the migration guide.",
    metric_label: "adopted by",
    metric_value: "14",
    metric_unit: "product teams",
    links: [
      { label: "storybook", href: "#" }],
    related: ["nestjs-enterprise-api", "real-time-rag-pipeline"]},
  {
    slug: "edge-inference-router",
    name: "Edge Inference Router",
    year: "2023",
    role: "Solo engineer",
    status: "shipped",
    stack: ["Rust", "ONNX", "WebAssembly", "TypeScript"],
    summary:
      "A typed router that picks the cheapest model that can answer the request, with a hard latency budget. Runs at the edge.",
    long: [
      "Routes a request to one of four model classes (small, medium, large, reasoning) based on the prompt's predicted complexity and the latency budget.",
      "Compiled to WebAssembly. Runs at the edge in 1.8MB. Median request handling: 4ms overhead before the model is called.",
      "A/B tested against a single-model baseline. Saved 38% on inference cost at a flat quality bar.",
      "Open-sourced the router. Two startups have adopted it as their default model selection layer."],
    role_long:
      "Built solo. Wrote the classifier, the router, the WASM build pipeline, and the A/B harness.",
    metric_label: "cost saved",
    metric_value: "38%",
    metric_unit: "vs baseline",
    links: [
      { label: "github", href: "#" },
      { label: "writeup", href: "#" }],
    related: ["pytorch-language-model", "real-time-rag-pipeline"]}] as const;

export type ProjectSlug = string;

// Tools directory. Three widgets, each is a real interactive surface
// (not a screenshot). All three are powered by deterministic client-side
// computations, so they ship and work without any backend.
export const TOOLS = [
  {
    slug: "fx",
    name: "FX Simulator",
    kicker: "T1 \u00B7 finance",
    summary:
      "Toy FX rate simulator for stress-testing pricing logic. Pick a base, a quote, an amount, and a scenario - the math is real, the data is mock.",
    cta: "Open the simulator",
    href: "/app/tools/fx"},
  {
    slug: "market",
    name: "Market Intelligence",
    kicker: "T2 \u00B7 market",
    summary:
      "A static dashboard of mock KPIs: volume, volatility, drawdown, signal strength. Built to spec a real research surface without the real data feed.",
    cta: "Inspect the surface",
    href: "/app/tools/market"},
  {
    slug: "jobs",
    name: "Job Directory",
    kicker: "T3 \u00B7 hiring",
    summary:
      "A filterable index of mock job postings for a hiring partner. Filter by stack, level, and remote - see the listings that match.",
    cta: "Browse the directory",
    href: "/app/tools/jobs"}] as const;

// FX simulator's actual data. Currencies, mock base rates against USD.
export const FX_RATES_USD: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 156.4,
  INR: 83.5,
  AUD: 1.52,
  CAD: 1.36,
  CHF: 0.91,
  SGD: 1.34,
  HKD: 7.82,
  CNY: 7.24,
  BRL: 5.12};

export const FX_SCENARIOS = [
  { id: "spot", label: "Spot", drift: 0, vol: 0 },
  { id: "calm", label: "Calm year", drift: 0.012, vol: 0.04 },
  { id: "stormy", label: "Stormy quarter", drift: -0.04, vol: 0.18 },
  { id: "shock", label: "Shock", drift: -0.12, vol: 0.36 }] as const;

// Market Intelligence mock KPIs. Real research surfaces structure the
// page this way; the numbers are placeholders that move on interaction.
export const MARKET_KPIS = [
  { key: "volume", label: "Volume 24h", value: "$1.42B", delta: "+4.2%", up: true },
  { key: "volatility", label: "Volatility (30d)", value: "18.6%", delta: "-1.1pp", up: false },
  { key: "drawdown", label: "Max drawdown", value: "-9.4%", delta: "+0.3pp", up: false },
  { key: "spread", label: "Bid-ask spread", value: "2.1bps", delta: "-0.4bps", up: true },
  { key: "depth", label: "Order book depth", value: "$24.1M", delta: "+1.2%", up: true },
  { key: "funding", label: "Funding rate", value: "0.014%", delta: "flat", up: null }] as const;

export const MARKET_SERIES = [
  { k: "Mon", v: 42 },
  { k: "Tue", v: 51 },
  { k: "Wed", v: 47 },
  { k: "Thu", v: 62 },
  { k: "Fri", v: 58 },
  { k: "Sat", v: 71 },
  { k: "Sun", v: 64 }] as const;

export const MARKET_SIGNALS = [
  { name: "Trend", strength: 72, dir: "long" },
  { name: "Momentum", strength: 64, dir: "long" },
  { name: "Mean-reversion", strength: 41, dir: "short" },
  { name: "Sentiment", strength: 58, dir: "long" }] as const;

// Job directory mock postings. Real shape, fake content. The filters
// on the page operate on this list client-side.
export const JOBS: ReadonlyArray<{
  id: string;
  role: string;
  co: string;
  loc: string;
  level: string;
  stack: ReadonlyArray<string>;
  remote: boolean;
  comp: string;
}> = [
  { id: "j1", role: "Senior Full-Stack Engineer", co: "Northwind Labs", loc: "Remote", level: "Senior", stack: ["Angular", "NestJS", "MongoDB"], remote: true, comp: "$160k - $210k" },
  { id: "j2", role: "AI Infrastructure Engineer", co: "Argos AI", loc: "London / Remote", level: "Senior", stack: ["PyTorch", "Python", "LangChain"], remote: true, comp: "\u00A3120k - \u00A3160k" },
  { id: "j3", role: "Backend Engineer (NestJS)", co: "Helix", loc: "Berlin", level: "Mid", stack: ["NestJS", "TypeScript", "Postgres"], remote: false, comp: "\u20AC75k - \u20AC95k" },
  { id: "j4", role: "ML Platform Engineer", co: "Loom Systems", loc: "Remote", level: "Senior", stack: ["PyTorch", "Python", "Kubernetes"], remote: true, comp: "$190k - $240k" },
  { id: "j5", role: "Frontend Engineer (Angular)", co: "Ferrosoft", loc: "Bengaluru", level: "Mid", stack: ["Angular", "TypeScript", "RxJS"], remote: false, comp: "\u20B928L - \u20B942L" },
  { id: "j6", role: "Agent Engineer", co: "Maelstrom", loc: "Remote (EU)", level: "Senior", stack: ["LangChain", "Python", "TypeScript"], remote: true, comp: "\u20AC90k - \u20AC130k" },
  { id: "j7", role: "Full-Stack Engineer (MEAN)", co: "Tessera", loc: "Remote", level: "Mid", stack: ["Angular", "Node.js", "MongoDB"], remote: true, comp: "$110k - $145k" },
  { id: "j8", role: "Founding Engineer", co: "Cinder", loc: "San Francisco", level: "Senior", stack: ["TypeScript", "Next.js", "Postgres"], remote: false, comp: "$170k - $220k + equity" },
  { id: "j9", role: "Site Reliability Engineer", co: "Northwind Labs", loc: "Remote", level: "Senior", stack: ["Kubernetes", "Go", "TypeScript"], remote: true, comp: "$155k - $195k" },
  { id: "j10", role: "Junior Full-Stack Engineer", co: "Ostara", loc: "Hybrid \u00B7 Bengaluru", level: "Junior", stack: ["Angular", "Node.js", "MongoDB"], remote: false, comp: "\u20B912L - \u20B922L" }] as const;

// About page: long bio, an experience timeline, and a contact block.
export const TIMELINE = [
  { year: "2025", role: "Founding engineer", org: "Independent", body: "Custom PyTorch LM, autonomous agents, edge inference. Open-source the parts that generalize." },
  { year: "2024", role: "Backend lead", org: "B2B SaaS (acquired)", body: "Owned the NestJS service mesh, the tenancy boundary, and the on-call rotation for two years." },
  { year: "2023", role: "Senior engineer", org: "Argos AI", body: "Built the real-time RAG pipeline. Shipped to four enterprise customers." },
  { year: "2021", role: "Engineer", org: "Helix", body: "Migrated three Angular monorepos to the new design system. Wrote the migration guide." },
  { year: "2018", role: "First engineering role", org: "Ferrosoft", body: "Cut my teeth on the MEAN stack. Still ship Angular, NestJS, Node.js, and MongoDB in production." }] as const;

export const STACK_MATRIX = [
  { group: "Frontend", items: [
    { name: "Angular", years: 6, last: "design-system-os" },
    { name: "TypeScript", years: 8, last: "every project" },
    { name: "RxJS", years: 6, last: "design-system-os" },
    { name: "Signals", years: 1, last: "design-system-os" },
    { name: "Next.js", years: 3, last: "this site" },
    { name: "Tailwind", years: 3, last: "this site" }]},
  { group: "Backend", items: [
    { name: "NestJS", years: 5, last: "nestjs-enterprise-api" },
    { name: "Node.js", years: 8, last: "every project" },
    { name: "MongoDB", years: 7, last: "nestjs-enterprise-api" },
    { name: "GraphQL", years: 4, last: "nestjs-enterprise-api" },
    { name: "Postgres", years: 3, last: "design-system-os" },
    { name: "Redis", years: 4, last: "autonomous-multi-agent" }]},
  { group: "AI / Agentic", items: [
    { name: "PyTorch", years: 3, last: "pytorch-language-model" },
    { name: "LangChain", years: 2, last: "real-time-rag-pipeline" },
    { name: "Multi-agent", years: 2, last: "autonomous-multi-agent" },
    { name: "RAG", years: 2, last: "real-time-rag-pipeline" },
    { name: "Embeddings", years: 2, last: "real-time-rag-pipeline" },
    { name: "Tool-use", years: 2, last: "autonomous-multi-agent" }]}] as const;

export const ALL_SLUGS: ReadonlyArray<ProjectSlug> = PROJECTS.map((p) => p.slug);
