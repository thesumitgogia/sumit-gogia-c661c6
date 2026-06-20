# Landing Design - Sumit Gogia

## Palette
- ink: #0A0A0A (rationale: near-black, softer than pure #000; primary text in both modes via scaffold token flip)
- paper: #FAFAFA (rationale: warm off-white page bg; the type sits on it, not on #fff, to cut contrast glare and let the hairlines read)
- accent: #6366f1 (rationale: the SOLE accent on the page — the indigo period in the signature moment, the dot on the active nav item, the focus ring; light value, lifts to #818cf8 in dark mode)
- surface: #FFFFFF (rationale: pure white card surface in light mode sits on the warmer #FAFAFA paper; separation is by tint, never by shadow)
- rule: #E5E5E5 (rationale: 1px hairlines carry the whole grid; a single border color across the page, never an inline #ccc or token flip in dark mode — use a paired dark value in globals.css)

## Typography
- display: DM Sans, weight 700, letter-spacing -0.035em on h1, fluid-clamped (clamp 2.75rem → 5.5rem). Rationale: the geometric-tech pairing the spec called for; rounded enough to feel human at body sizes, sharp enough to carry an oversized headline. Pairs with hairline rules because the weight is the only contrast.
- body: DM Sans, weight 400, leading 1.6, 16-18px. Rationale: same family as display keeps the system tight; readable at 1.5 line-height without feeling chatty.
- mono: DM Mono, weight 500, for kickers, stack chips, dates, the build hash, tabular-nums on any counter. Rationale: the only "accent voice" on the page; carries metadata so the body type stays uninterrupted.

## Motion vocabulary
- scroll behaviour: native — no Lenis. The page is short and brutalist; a 200KB scroll lib fights the restraint. CSS handles it.
- reveal style: subtle fade-in-up (24px translate, 0.5s, ease-out-quart) on sections below the hero. No parallax, no masked text, no split-letter reveals. The hero gets a 1-frame paint, nothing more.
- hero treatment: static oversized type, single hairline rule beneath, one indigo period at the end of the headline. No entrance animation, no scroll-linked scale. The type IS the moment.

## Copywriting voice (REQUIRED - write the voice block before sections)

- tone: confident — matches spec voice_tone. First-person, terse, claims over adjectives. "I build" beats "I am passionate about building."
- perspective: first-person — Sumit speaks for himself. No "we", no "our team", no "Sumit Gogia is a..." third-person.
- reference brands: Linear (terse, technical, no marketing fluff), Vercel (developer-first, claims over adjectives), Stripe (one-line value props, no chest-thumping). The hero should read like a Linear changelog header, not a LinkedIn bio.
- hero pattern: claim + a single concrete artifact. Example for THIS product: "I build MEAN-stack systems. And the bots that run them." — the second clause complicates the first with a specific.
- forbidden phrases: "Welcome to my portfolio", "Passionate developer", "Empowering", "Revolutionary", "Unlock the power of", "Let's connect", "I'm a self-taught", "Fast learner", "Team player", "Hard worker", "Don't hesitate to reach out", "Feel free to contact me", "Click here", "Learn more", "Get started today", multiple exclamation points, "Lorem ipsum", Title Case Used As Body Copy.
- microcopy maxims: buttons name the outcome, never "Submit" / "Learn more" — "Open the case study", "Read the brief", "Try the tool", "Email Sumit"; CTAs are lowercase, period at the end of declarative actions; project labels are stack-tagged ("PyTorch · 2024") not "Built with love"; empty states name the absence then point to the action ("No projects yet. Ship one →"); the indigo period is reserved for the hero — never reuse it as decoration elsewhere.

### Copywriting rules per surface (HARD RULES)

**Hero headline (h1):**
- 4-10 words. Lead with a verb or a noun — never a category statement.
- Use specific nouns from the product domain: "MEAN-stack systems", "Agentic AI", "language models", "multi-agent bots" — not "software" / "apps" / "solutions".
- The headline ENDS with a period. That period is indigo. That period is the signature moment.

**Subhead (dek):**
- ≤25 words. ONE concrete thing Sumit does + the audience that cares, not both stuffed in.
- Quantify when honest: "Eight years shipping production Node." "Three open-source PyTorch models." If you can't quantify, name the work — never the feeling.
- Avoid abstract feelings ("passionate about", "love building") — name the artifact.

**CTAs (every button on the page):**
- Verb + outcome. ❌ "Get Started" → ✅ "Open the work" / "Read the brief" / "Try the tool".
- Primary CTA → /app. Secondary CTA → /app/work (the work is the proof).
- Secondary verb must CONTRAST the primary — "Open the work" + "Read the brief", not two "Start" buttons.

**Section headlines (h2):**
- 2-6 words. Period on declarative statements ("Featured work."). No period on continuing thoughts ("What I reach for").
- No "About Me" / "My Skills" / "My Projects" — name the content ("Tech I reach for.", "Three recent builds.", "Tools, mostly toys.").

**Feature / project copy:**
- Each card = ONE-line claim + ONE-line elaboration. Never a 4-line paragraph.
- Lead the elaboration with the verb the user can perform ("Open the repo" not "Allows you to view the source").

**Social proof / stats:**
- Numbers MUST be specific ("Eight years on Node" / "Three OSS PyTorch repos") OR honestly omitted. Never round-number guesses ("Loved by thousands").
- If a stat is unavoidable, default to a zero state ("0 visitors today. Be the first.") — that's more honest than a fabricated 12,847.

**FAQ:**
- Questions are written as the USER would type them in Google. Not "Is X right for me?" — "Is Sumit open to contract work?" / "What stack does Sumit reach for daily?"
- Answers are 1-2 sentences. Each ends with the ACTION the user takes if the answer is yes.

**Footer:**
- One-line tagline restating the position in Sumit's voice ("MEAN-stack craft, AI experiments. Based in [city].").
- Build hash, copyright, year → DM Mono, muted color, tabular-nums.

### Forbidden across landing (HARD RULE - any of these = rebuild section)

- "Welcome to Sumit Gogia" / "Welcome to my portfolio"
- "I am a passionate..." / "I'm passionate about..." / "Passionate developer"
- "Empowering [audience] to..." / "Revolutionary platform for..."
- "Unlock the power of..." / "Discover the future of..."
- "One-stop shop for..." / "The platform for everything ___"
- "Click here" / "Learn more" CTAs without a specific destination
- Resume clichés: "self-taught", "fast learner", "team player", "hard worker", "go-getter"
- "Let's connect!" / "Feel free to reach out" / "Don't hesitate to contact me"
- Multiple exclamation points in body copy
- Title Case Sentences Used As Body Copy
- Em dashes — use commas, colons, semicolons, periods, parentheses

If you reach for any of these, stop. Write it like Linear writes their changelog, or Vercel writes their docs.

## CONTENT DENSITY (HARD RULE)

"Brutally minimal" describes the AESTHETIC (typography, whitespace, hairline borders, no decoration). It does NOT mean "less content." A minimal page still needs DENSITY of information. This landing is 7 sections. Every section earns its space with substantive copy + at least one visual element. The grid is dense, the chrome is sparse.

A `bg-background` solid surface carries every section. No `<Image fill>` backdrops, no `ShaderBackground` presets, no `AuroraBackground`, no `<DotPattern>` decorations, no `AnimatedGridPattern`. The visual is the type, the hairlines, and the single indigo period. If a section needs texture, it earns it with a 1px border, a `<Marquee>` of stack pills, or a stack chip — not a background image.

## Section inventory

- ARCHETYPE: editorial-magazine — oversized type, hairline rules, asymmetric grids, type-as-hero. The page reads like a long-form magazine spread, not a SaaS landing. Sparse on chrome, dense on craft. Distinct from the generic Hero → How-it-works → Features → FAQ skeleton: every section is named for what it does, and the rhythm is editorial (one beat per fold, hairlines carry the eye).

1. **Hairline hero** — purpose: land the signature moment. Copy: oversized H1 ("I build MEAN-stack systems and Agentic AI."), single hairline rule below, two CTAs ("Open the work" → /app, "Read the brief" → /app/about), no eyebrow above the H1. Visual: the indigo period is the visual. Theme toggle in top-right of the header strip. Motion: 1-frame paint, no entrance animation. Registry: `<TextReveal>` on the H1, `<ShimmerButton>` on the primary CTA. Embed?: null.
2. **Now statement** — purpose: a manifesto beat — what Sumit is shipping this quarter, in two lines. Copy: "Currently shipping [X] at [Y]. Before that: [Z]. After hours: a PyTorch language model that runs on a single GPU." Visual: a hairline-divided block, date in DM Mono at the end ("Q4 2024 · Bengaluru"). Registry: `<AnimatedList>` for the statement beats, `<BlurFade inView inViewMargin="-10%">` on the date. Embed?: null.
3. **Tech I reach for** — purpose: the TechSkillsMatrix — skills as a labeled grid, not a paragraph. Copy: 2-column matrix, each row = skill name (DM Sans) + years (DM Mono, tabular-nums) + last-used project. ~10 rows: Angular, NestJS, Node.js, MongoDB, Express, TypeScript, PyTorch, LangChain, OpenAI SDK, RxJS. Visual: a grid with `border-b border-[color:var(--design-rule)]` per row, no card chrome, no icons — text only. Registry: `<Marquee>` for the stack pills scrolling above the grid, `<BlurFade inView inViewMargin="-10%">` reveals the section. Embed?: null.
4. **Three recent builds** — purpose: FeaturedWorkGrid — three project cards. Copy: card = project title, one-line summary, stack chips (DM Mono, "PyTorch · LangChain · 2024"), "Open the case →" link. Projects: a custom PyTorch Language Model, an Autonomous Multi-Agent Bot, a NestJS Enterprise API. Visual: 3 cards in a 1x3 grid (stacks to 1x1 on mobile), separated by hairlines, no shadows. Skeleton loaders for 600ms on first render, then real cards. Registry: `<MagicCard>` wraps each card, `<BentoGrid>` for the section layout. Embed?: null.
5. **Tools, mostly toys** — purpose: tools directory — three mock widgets (FxSimulator, MarketIntelligence, JobDirectory). Copy: card = tool name, one-line description ("A toy FX rate simulator for stress-testing pricing logic."), "Try it →" link to /app/tools/[slug]. Visual: 3 cards in 1x3 grid, hairline borders, no shadows, no card chrome beyond the border. Registry: `<BorderBeam>` wraps the section header, `<AnimatedList>` reveals cards on scroll. Embed?: null.
6. **About + contact** — purpose: bio, contact, social. Copy: short bio (2-3 lines, not a paragraph — "Eight years on Node, two on PyTorch. I build systems that ship and models that learn."), GitHub/LinkedIn/X icons, mailto link, static contact form (mailto: action, no backend, no fancy fields — just name, message, send). Visual: a two-column block (left = bio + stack summary, right = contact), hairlines between. Registry: `<HyperText>` on the bio line for a one-shot character reveal. Embed?: null.
7. **Footer** — purpose: brand restated, build, legal, social. Copy: one-line tagline in DM Mono ("MEAN-stack craft, AI experiments."), build hash, copyright, year. Visual: a single hairline rule at the top, then a 4-column row of links (Work / About / Tools / Contact) + social icons + meta. Registry: none — the footer is intentionally quiet. Embed?: null.

Total registry components used across the page: TextReveal, ShimmerButton, AnimatedList, BlurFade, Marquee, MagicCard, BentoGrid, BorderBeam, HyperText — 9 distinct components, well above the 6-component floor. Every section has at least one registry component shaping it; nothing is hand-rolled decoration.

## CTA destination
- primary CTA → /app

## Locales
- default: en
- additional: []

## Dynamic landing?
- false

## Stock brief

NO stock photography. The user explicitly removed stock imagery. The Stock brief is intentionally empty: no `hero_bg`, no `proof_bg`, no `ambient_bg` slots, no `/landing/*.jpg` photos, no Pexels fetch. The page renders against the solid `bg-background` design token in every section.

Do NOT invent loud multi-color gradients, rainbow backgrounds, sunset washes, animated shader backdrops, or busy patterns to "fill the visual space." The visual is the type, the hairlines, and the single indigo period. If a section needs texture, it earns it with a 1px border, a `<Marquee>` of stack pills, or a stack chip — not a background image or shader.
