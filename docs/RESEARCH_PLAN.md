# NEXUS research plan

Checked 7 December 2026. The fourth pass added caching, canonical URLs, diagram text, incident lessons, contrast, and a no-tracking rule. A later pass checked the lab formulas again and filled the gaps those sources name: a Wald interval, a sample-ratio check, and the missing automation nodes. A December 2026 pass checked Baseline motion and kept the next visual step as an HTML and SVG district map. It does not invent a name, employer, date, metric, client, or case study. Trademark notes are a collision check, not legal advice.

The full source list is at the end. Practitioner blogs are labeled as such. They are budgets to test, not standards to copy.

## What the original concept already decides

NEXUS is one content source with two ways to read it.

- Professional mode is the default. The three journeys in the product brief are a recruiter (identity, experience, selected work, CV, contact), a technical reviewer (case study, architecture, decision, evidence, a lab), and an explorer (an optional universe that still lands on the same record).
- Universe mode visualizes those records. It does not own them. Every 3D action has an HTML equivalent. There is no forced intro, audio, scroll hijacking, or mouse-only camera.
- Six districts name problem areas: Core, Systems, Product, Commerce, Automation, and Leadership. A technology name is not a claim of equal mastery.
- The launch bar in the brief is four substantial case studies, verified experience, three tested simulations, keyboard and touch, a 2D fallback, WCAG 2.2 AA, and Core Web Vitals at the 75th percentile.
- The working promise is: “I engineer complex ideas into practical digital systems.”
- The technology list in the master brief is a verification queue. It is not page copy.

The professional shell, the content checks, the static export, and three synthetic labs already exist. The public name, role, email, and seven roles from the 4 November 2022 resume are on the site. Case studies, a domain, and a production deploy are not.

## The standard for best

Best means a visitor can finish their job from the HTML, trust every sentence, and treat the universe as optional. A page passes only when every row below is true.

| Test              | Pass condition                                                                                                                                                                                                                                                                                                 | Authority                                                                                                                                                                                                                                                                                          |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Recruiter path    | Name, role, experience, one case study, and a contact link are in the first HTML response. No 3D step is required.                                                                                                                                                                                             | Product brief; [Google on static rendering](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)                                                                                                                                                          |
| Technical path    | The study states the problem, your role, the options, the decision, the architecture, the validation, and an outcome whose evidence you approved.                                                                                                                                                              | [Ashby past-project interview](https://www.ashbyhq.com/resources/engineer-past-projects-deep-dive), updated 25 July 2025; case-study template in `docs/handoff/01_PRODUCT_AND_UX.md`                                                                                                               |
| Decision path     | Each public decision has context, the choice, and the consequences, including what became harder.                                                                                                                                                                                                              | [Nygard, 2011](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions)                                                                                                                                                                                                       |
| Lab path          | The formula, units, assumptions, and a known numeric example are on the page. The figure is labeled synthetic.                                                                                                                                                                                                 | This plan, sections on queueing and experiments                                                                                                                                                                                                                                                    |
| One source        | The sentence on the page is the sentence in `src/content/site.ts`. Structured data describes only text the reader can see.                                                                                                                                                                                     | [Google structured-data quality guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)                                                                                                                                                                      |
| Universe path     | With WebGL unavailable, reduced motion on, and a keyboard only, the same facts remain reachable.                                                                                                                                                                                                               | WCAG 2.2; product brief                                                                                                                                                                                                                                                                            |
| Reading path      | At 320 CSS pixels wide the text reflows without a second scrollbar. Headings name the sections. A long page lists those headings as links. Lab figures reflow into labeled rows at 320 CSS pixels. The menu shows where you are without relying on color alone. Contact stays in the same order on every page. | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) 1.4.10, 1.4.12, 1.4.1, 3.2.6; [NN/g menu checklist](https://www.nngroup.com/articles/menu-design/), 7 June 2024; [NN/g on scanning](https://www.nngroup.com/articles/how-people-read-online/)                                                            |
| Pointer and print | Contents, breadcrumb, and district-action links are 44 CSS pixels tall, the size WCAG cites for touch. A printed page hides the sticky header so it cannot repeat over the article, and the accent link prints in the body color. Short headings balance their lines.                                          | [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) and [2.5.5](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html); [MDN text-wrap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap), baseline since March 2024 |
| Diagram path      | A public architecture figure has a title, a legend, a name and responsibility on every box, and a label on every arrow.                                                                                                                                                                                        | [C4 notation](https://c4model.com/diagrams/notation) and [checklist](https://c4model.com/diagrams/checklist)                                                                                                                                                                                       |
| Outcome path      | A published number names the indicator, the threshold, the window, and where it was measured.                                                                                                                                                                                                                  | [Google SRE, Service Level Objectives](https://sre.google/sre-book/service-level-objectives/)                                                                                                                                                                                                      |
| Reading contrast  | Body text is at least 4.5:1. UI and diagram marks that carry meaning are at least 3:1. Ratios are not rounded up.                                                                                                                                                                                              | [WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast)                                                                                                                                        |
| Cache path        | HTML revalidates. Fingerprinted files may be cached for a year.                                                                                                                                                                                                                                                | [web.dev, Love your cache](https://web.dev/articles/love-your-cache); [MDN Cache-Control](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control)                                                                                                                       |
| Privacy path      | The page sets no cookie and loads no analytics script.                                                                                                                                                                                                                                                         | [ICO statistical-purposes exception](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions), finalised 29 April 2026                                                      |

## What the wider research changes

### 1. A case study is a decision record with evidence

Ashby’s public interview guide, updated 25 July 2025, asks for a project the candidate led, with ambiguous constraints, business context, architecture, tradeoffs, testing, reliability, and outcomes the candidate saw after release. Projects that are mostly coordination, a straight technology swap, or unfinished when the person left are weak material for that conversation.

Will Larson’s [staff archetypes](https://staffeng.com/guides/staff-archetypes/) describe four shapes of senior work: Tech Lead, Architect, Solver, and Right Hand. The portfolio should show the shape the work actually had. A Systems study can carry boundaries and sequencing. A Leadership study can carry scope and the people who changed course. Forcing every study into one archetype would invent a career.

Michael Nygard’s architecture decision record, 15 November 2011, is the smallest durable shape: status, context, decision, consequences. Consequences include what became harder. The public decision pages should follow that shape. The project ADRs already do.

A study is ready to type in when you can answer all of these in your own words:

1. What stopped working, for whom, under which constraint?
2. What were you accountable for, and what did you explicitly not own?
3. Which two or three options were real, and which constraint broke the tie?
4. What did you personally design, build, or decide?
5. How was it validated, and what evidence may be published?
6. What remained imperfect after release?

Numbers are allowed when you supply the measurement window and the denominator, and when publication is approved. A percentage without those two facts stays out. Anonymized work still needs the architecture section. The schema already enforces that.

Four studies is the brief’s count. One flagship study that passes the six questions is more useful than four thin cards. Publish the first only when it passes. Leave the placeholder route disallowed until then.

### 2. Search engines should receive the same HTML a person reads

Google’s JavaScript SEO guide, still current on the pages retrieved 7 December 2026, says server-side rendering, static rendering, or hydration is the recommended path. Dynamic rendering, which serves a special HTML copy to bots, is described as a workaround. Google also notes that server-side or pre-rendered HTML is faster for users and for crawlers that do not run JavaScript.

That confirms the static export. The case study, the name, and the contact link belong in the built HTML file. A canvas may illustrate them later. It may not be the only place they exist.

A root `loading.tsx` broke that rule on this Next.js static export. The built file showed the word Loading and kept the page inside a hidden container until client JavaScript ran. With JavaScript off, the article never appeared. The error page stays. The loading boundary does not, because a static page is already the response.

On 13 October 2026, [web.dev](https://web.dev/blog/crux-experimental-soft-navs) described experimental Chrome User Experience Report metrics that include soft navigations. Stable Core Web Vitals scores were unchanged while those experiments run. A multi-page static site is measured as ordinary document loads. That is an advantage of the current architecture, and a reason to keep district changes as real URLs.

Structured data:

- [Google’s quality guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) require the markup to match visible content. Hidden or misleading `Person` data is out. Google does not promise a rich result even when the markup validates.
- [ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page) requires the page’s primary focus to be one person or organization. Valid examples include an About page. The home page of a store is listed as invalid. Put `Person` on the page that is actually about you, after your name is visible there. Keep the current `WebSite` object on the home page.
- A sitemap belongs at the site root, uses absolute URLs, and lists only URLs you want crawled ([Google sitemap guide](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)). Write it when the domain and the real project URLs exist. Omit the `_placeholder` path. A `Sitemap:` line in `robots.txt` can point at it after that.

### 3. The labs may claim only what the formula proves

**Architecture.** The lab in the repository is a constant-rate balance: origin arrivals after cache, capacity as workers times service rate, throughput as the minimum of those two, and excess either queued or rejected. That is a teaching model.

Queueing literature draws a sharper line around it:

- Utilization is `ρ = λ / (c μ)`. For an infinite queue, `ρ < 1` is necessary or the line grows without a steady state (the discrete-event treatment citing Loynes 1962: [Simulation and Optimization](https://simuloptibook.github.io/discrete_event.html)).
- Little’s law, `L = λ W`, relates average number present to arrival rate times average time in system. It holds in steady state across arrival and service distributions (Little 1961, as stated in the [Simio textbook chapter](https://textbook.simio.com/SASMAA6/ch-queueing.html)). It does not, by itself, produce a wait time. The lab must not print an M/M/1 or M/M/c wait.
- An M/M/c model adds Poisson arrivals, exponential service, identical servers, and one shared line. The current lab assumes none of that. Its “unstable” flag is the deterministic fact that arrivals exceed capacity in that one second. It is not a prediction of a random queue.

Any later sentence on the lab page should say those three limits next to the examples.

**Experimentation.** For a binary outcome and equal arms, the usual fixed-horizon sample size per arm is:

`n = 2 · p_pool · (1 − p_pool) · (z_{1−α/2} + z_{1−β})² / δ²`

with `p_pool` the average of the two rates and `δ` the difference you sized the test to detect (Fleiss 1973, as restated in [Liu, Wang, Liu, and Shen, 2023](https://arxiv.org/html/2305.16459v2)). The common planning pair is a 5% false-positive allowance and 80% power. It is a planning choice, not a law.

The worked example now in the lab uses a 10% baseline and a 12% comparison, so the pooled rate is 11%. With the standard normal quantiles 1.959963984540054 and 0.8416212335729143, the formula rounds up to 3,843 observations per arm. A synthetic count of 1,000 per arm is below that plan. The point of the illustration is scale. A short synthetic run cannot support a business claim.

Stopping a fixed-horizon test because the latest result looks significant inflates false positives. That warning is in Kohavi, Deng, and Vermeer (2022) and in the review by Larsen and others in _The American Statistician_ (2023), and it is why always-valid methods exist (Johari, Pekelis, Walsh, and others, _Operations Research_). The lab’s required sentence is: this page sizes a test; it does not watch a live test and stop early.

**Automation.** The third lab, when built, traces one fixed synthetic graph: a trigger, a check, a bounded retry, and a human approval. A retry without a bound is not a control. The output is a trace, not a reliability claim about a production system.

Randomness, if a later model needs it, takes a seed and a test that the same seed repeats. The architecture lab ignores its seed on purpose because the formula is not random. Keep that honesty.

### 4. The universe has a measured budget, and WebGPU is not the floor

Normative and official constraints:

- WCAG 2.2 AA [2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html): a focused control is not entirely hidden by author content such as a sticky header or a canvas overlay. Partial overlap still passes AA. The AAA criterion asks for no overlap. Measured on 7 December 2026, the header is 165px tall at 320 CSS pixels because the links wrap, and 77px tall at 1280. Scroll padding has to clear the taller one or an in-page target sits underneath it.
- WCAG 2.2 AA [2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements): a drag orbit needs a single-pointer alternative that is not itself a path gesture. Buttons for turn, zoom, and reset satisfy that. Keyboard support is a separate requirement (2.1.1). Handle only the keys the viewer owns, and leave Tab free so focus can exit (2.1.2).
- WCAG 2.2 AA [2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html): pointer targets are at least 24 by 24 CSS pixels, or they have the spacing exception. The header already uses a taller control. Keep that on any new control.
- WCAG 2.2 A [2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide): motion that starts by itself, lasts more than five seconds, and sits beside other content needs a way to pause, stop, or hide it. The clean pass is to start still. `prefers-reduced-motion` is a sufficient technique for the AAA criterion [2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) (technique [C39](https://www.w3.org/WAI/WCAG22/Techniques/css/C39)). It is also the product rule. Listen for changes to the preference, and offer a manual calm setting.
- Scroll-driven CSS animations became Baseline newly available on 27 October 2026, when Firefox 159 shipped them ([Chrome modern-web guidance](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/ui-behaviors/scroll-entry-exit-effects.md)). Use `@supports ((animation-timeline: view()) and (animation-range: entry))` and put the effect only inside `@media (prefers-reduced-motion: no-preference)`. Content stays at full opacity by default. A reveal that starts hidden fails with JavaScript off and fails the guidance. Same-document view transitions are Baseline; cross-document transitions are not, and Firefox still lacks them, so a multi-page static export does not depend on a page-to-page morph.
- The next visual step before any 3D slice is a 2D district map in HTML and SVG on the capability index: six labeled districts, each a real link to the same route the card already uses, with a title and a text list so the figure is never the only reading path. Color is not the only distinction. No Three.js, Fiber, or GSAP until a slice ADR names a district, a case study, and a lab.
- The [Three.js manual on responsive design](https://threejs.org/manual/pages/responsive.html) says a 3× device pixel ratio is nine times the pixels, and that a heavy app should often stay at 1× rather than render every device pixel. The [creating-a-scene manual](https://threejs.org/manual/pages/creating-a-scene.html) says the animation loop pauses when the tab is in the background. Use that pause. Render on demand when the scene is idle.
- [MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API) marks WebGPU as limited availability, not Baseline. The [web-features explorer](https://web-platform-dx.github.io/web-features-explorer/features/webgpu/), retrieved 7 December 2026, still lists Firefox as the Baseline blocker. [Can I use](https://caniuse.com/webgpu), retrieved the same day, showed about 86.7% support plus about 3.3% partial. Safari 26 and current Chromium ship it; Firefox stable coverage is incomplete. React Three Fiber 10 defaults to the WebGPU renderer. The first scene, when approved, starts on Fiber 9 and WebGL.

Practitioner budgets, to be remeasured on a real phone before any scene is called done. Device emulation does not stand in for a phone GPU.

| Budget                                    | Published figure                                                                                                                                | Source, retrieved 7 December 2026                                                                                      |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Scene script on a mid-range Android frame | About 8–10 ms inside a 16.6 ms frame                                                                                                            | [Ghimire](https://www.nabinghimire23.com.np/blog/threejs-60fps-mid-range-android)                                      |
| Draw calls                                | A two-digit count, checked in `renderer.info`                                                                                                   | Same                                                                                                                   |
| Phone pixel ratio                         | Cap near 1.5; Fiber’s default upper cap is 2                                                                                                    | [Muszarski](https://muszarski.com/en/blog/why-my-threejs-portfolio-was-slow-on-mobile/); Fiber default described there |
| Lazy 3D JavaScript                        | About 200 KB gzip for a plain Three.js scene; React plus Fiber was about 310 KB gzip in that author’s 5 October 2026 bundle test, before models | Muszarski                                                                                                              |
| Phone asset download                      | About 1 MB or less for the lazy 3D assets                                                                                                       | Muszarski                                                                                                              |
| One 2048×2048 RGBA texture                | About 16 MB uncompressed, about 22 MB with mipmaps                                                                                              | [Mobile WebGL memory guide](https://threejsresources.com/guides/mobile-performance)                                    |
| 4096 textures on a phone                  | Treated as a crash risk, especially where iOS ends the tab under memory pressure                                                                | Same guide                                                                                                             |

Decoded texture memory is the number that matters. The JPEG size is not. Dispose geometries, materials, and textures when leaving the scene. Keep the 3D code out of the first HTML response so the recruiter path can still meet the LCP target.

Core Web Vitals, unchanged on the pages retrieved 7 December 2026 ([web.dev/articles/vitals](https://web.dev/articles/vitals), last updated 31 October 2024; [INP](https://web.dev/articles/inp), last updated 2 September 2025):

- LCP ≤ 2.5 s
- INP ≤ 200 ms
- CLS ≤ 0.1

Judge each at the 75th percentile, mobile and desktop separately, from field data after the domain has visitors. A Lighthouse run is a diagnostic. It is not the launch gate. INP above 200 ms and at or under 500 ms is “needs improvement”; above 500 ms is poor.

### 5. Headers follow OWASP only where a static export can honor them

The [OWASP Secure Headers project](https://secure-headers-project.owasp.org/best-practices/) proposed set, retrieved 7 December 2026, includes HSTS, `X-Frame-Options: DENY`, `nosniff`, a strict Content-Security-Policy, `Referrer-Policy: no-referrer`, COOP, CORP, and a long Permissions-Policy. The [OWASP HTTP Headers Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html) recommends `Referrer-Policy: strict-origin-when-cross-origin` and disabling camera, microphone, and geolocation.

This site can ship, on the static host, the headers it already plans: `nosniff`, `strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, COOP `same-origin`, CORP `same-origin`, and a Permissions-Policy that disables camera, microphone, and geolocation. HSTS belongs on the response only after the real HTTPS domain exists.

A strict CSP is the gap. Next’s static export emits inline scripts that a `default-src 'self'` policy would block, and a static file cannot mint a per-request nonce. Leave CSP off until an ADR describes a policy that the export can satisfy. Do not add `Cross-Origin-Embedder-Policy: require-corp` for a portfolio page. That header is for cross-origin isolation, which this site does not need.

### 6. The name stays a codename

The December collision check still stands. Proofpoint’s NEXUS registration 8397789, serial 98872046, class 42, was registered 18 August 2026 and was live in the summaries read for the first pass. Hexagon’s class 42 application 79350797 was abandoned 17 February 2026. This pass did not ask a lawyer to clear the word. NEXUS remains the repository name. The public title, the domain, and the `Person` name wait for your decision.

### 8. A reader scans, so the study is built in layers

Nielsen Norman Group’s eyetracking write-ups, including [How People Read Online](https://www.nngroup.com/articles/how-people-read-online/) and the [F-shaped pattern](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/), find that people scan. An F-shaped path shows up when a page is a wall of text and the reader is in a hurry. Headings that say what the section contains produce a layer-cake scan, which lets a recruiter stop at the role and a reviewer jump to the decision.

For every case study the visible headings are the sections already in the brief: context, role, options, architecture, validation, outcomes, lessons. The first lines of each section carry the conclusion of that section. A long paragraph under a heading called “Overview” fails the scan test.

The same scan applies to a lab. Each lab page names its sections in a contents list: worked examples, assumptions, and, on the automation lab, one trace. The link text matches the heading.

A link that stands on its own, outside a sentence, uses the 44 CSS pixel target already used by the menu. WCAG 2.5.8 sets the AA floor at 24 CSS pixels and exempts a link whose height is constrained by the line of text around it. The understanding document for [2.5.5](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) keeps 44 CSS pixels as the enhanced size. Links inside the reading-order sentences stay inline. The lab index and a published study title use the whole row as the target, with the title as the accessible name.

Google’s [people-first content guide](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) uses the same test from the search side. Trust is the part of experience, expertise, authoritativeness, and trustworthiness that the guide calls most important. The guide asks whether the page shows first-hand knowledge, and it warns against fabricated credentials. It also says Google has no preferred word count. The page stays short until the sentences are yours.

### 9. Architecture figures follow the C4 checklist

Simon Brown’s [C4 model](https://c4model.com/diagrams) is four zoom levels: system context, containers, components, and code. The model’s own diagrams page says context and container are enough for most teams. A public study ships those two when they can be drawn from approved facts. A component diagram waits until the owner can name the parts. A code diagram is rare on a portfolio page.

The [notation page](https://c4model.com/diagrams/notation) and the [review checklist](https://c4model.com/diagrams/checklist) are the acceptance test for any figure, including one drawn inside the universe later:

- The figure has a title that states the type and the scope.
- A legend explains shape, color, and line style. Color is never the only distinction. WCAG 1.4.1 already requires that, and C4 repeats it for print and for color blindness.
- Every box has a name, a type, and a one-line responsibility. Every container names its technology.
- Every arrow is one direction, and the label matches that direction. A container-to-container line names the protocol.
- Acronyms are written out in the legend.
- Anonymized systems use role names the owner approved, such as “card processor,” and the same name is used in the prose.

A box labeled only “service” fails the checklist. The universe redraws the same elements the HTML figure already contains.

### 10. An outcome is an SLI, or it is not a number

The [Google SRE chapter on service level objectives](https://sre.google/sre-book/service-level-objectives/) separates three ideas. An SLI is the measurement, such as the fraction of requests that succeed or the share that finish inside a latency bound. An SLO is the target for that SLI. The error budget is what remains when the target is below 100%. The chapter’s clarity rule is that an objective states how it is measured and when it is valid. One of its examples is: 99% of `Get` calls complete in less than 100 ms, measured across the backend servers, averaged over one minute.

The [implementing-SLOs workbook](https://sre.google/workbook/implementing-slos/) treats a useful SLI as good events divided by all events, and it says 100% reliability is the wrong target because the path to the user includes systems you do not control.

Applied here: a case-study outcome is publishable when it names the indicator, the threshold, the window, and the place it was measured, and when you approve that sentence. “Improved reliability” and “five nines” without those four parts stay out. A claim of zero failures needs the same four parts. The lab pages do not borrow this language. Their numbers are synthetic worked examples, not SLOs of a production system.

### 11. A lab is an explanation with the model left open

Bret Victor’s [Explorable Explanations](https://worrydream.com/ExplorableExplanations/) (10 March 2011, postscript February 2024) describes a reactive document: the reader can change an assumption and see the next sentence change, the model is visible enough to argue with, and a hurried reader can still skim the author’s text.

The labs already meet the skim test with a table of known examples. The experimentation table now adds the two checks the sources separate from the z test. The 95% interval is the Wald interval for a difference of proportions, with an unpooled standard error, so it does not reuse the pooled error from the null test. The short-run interval includes no difference even though the point estimate matches the 2 point gap. Assignment is a chi-square goodness-of-fit against the equal split the sample-size formula assumed. A p-value under 0.001, the threshold published by Eppo and by Harness, is a sample-ratio mismatch, and that row is not interpreted. Fabijan and colleagues (KDD 2019) define the check and do not publish one cutoff; Microsoft’s platform uses 0.0005. This page uses 0.001 and says so. Five comparisons sharing a 5% family-wise bar would each have to clear 1%. The short-run p-value is above both bars.

The automation trace now includes the node types the simulation brief still lacked: a transformation, a condition that can stop the call, and an error handler when a retry is exhausted or an unsafe action is not sent again.

The third-pass rule is for the day those tables grow controls:

- The default values are the worked examples, and the prose is true at those values.
- Changing an input recomputes the result from the same function the unit test locks.
- The assumptions stay on the page at every input, including the inputs where the model stops applying.
- The page never rewrites a synthetic result into a sentence about a real employer.

### 12. The professional pages have their own WCAG bar

The second pass bound the universe. These criteria bind the HTML, from [WCAG 2.2](https://www.w3.org/TR/WCAG22/):

- **1.4.10 Reflow (AA).** At a width of 320 CSS pixels, which is a 1280-pixel viewport at 400% zoom, content scrolls on one axis. Diagrams, maps, and data tables may scroll on two axes. The case-study figure is allowed that exception. The prose is not.
- **1.4.12 Text spacing (AA).** If a reader sets line height to 1.5, paragraph spacing to 2, letter spacing to 0.12, and word spacing to 0.16, nothing is clipped. The site does not have to use those values as its own type styles.
- **2.4.7 Focus visible (AA).** The keyboard indicator stays visible and is not timed off. Its contrast also has to satisfy 1.4.11. The AAA criterion 2.4.13 describes a larger indicator. It is a quality aim, not the launch gate.
- **3.2.6 Consistent Help (A, new in 2.2).** Human contact details that repeat across pages stay in the same relative order. The header and footer already do this. A later universe overlay must not become the only place the contact link moves.

[ISO 9241-394:2020](https://www.iso.org/standard/73227.html) sets requirements for image content and electronic displays, including flat panels, to reduce visually induced motion sickness. Its scope treats visual global rotation as a principal factor in both passive viewing and active, controller-driven viewing. This plan does not copy the standard’s numeric limits out of a partial sample. The working rule is stricter and simpler: the camera does not yaw, pitch, or roll by itself; a user-started turn is a step that can be stopped; reduced motion shows a still frame.

### 13. The host is Cloudflare because static bytes are unlimited and headers are real

Compared from vendor pages retrieved 7 December 2026.

|                   | Cloudflare Pages                                                                                                                                                 | GitHub Pages                                                                                                                                                                                        |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Build             | 500 a month, 1 at a time, 20-minute timeout ([limits](https://developers.cloudflare.com/pages/platform/limits/))                                                 | Soft 10 an hour, waived when a custom Actions workflow builds the site; 10-minute deploy timeout ([limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)) |
| Size              | 20,000 files and 25 MiB per file on the free plan                                                                                                                | Published site at most 1 GB; source repository recommended at most 1 GB                                                                                                                             |
| Transfer          | Requests for static assets are free and unlimited on free and paid plans ([Pages Functions pricing](https://developers.cloudflare.com/pages/functions/pricing/)) | Soft 100 GB a month                                                                                                                                                                                 |
| Headers           | `public/_headers` is applied to static files                                                                                                                     | The limits and product pages do not document a custom response-header file. A `meta` tag cannot carry `X-Frame-Options`, HSTS, or Permissions-Policy                                                |
| Fit for this site | Matches the static export and the header list                                                                                                                    | Fine for a `github.io` reading copy. It cannot send the header set this plan already requires                                                                                                       |

GitHub’s own limits page also says Pages is not for running an online business, e-commerce, or commercial software as a service. A personal portfolio fits ordinary GitHub Pages use. Production stays on Cloudflare, because that host can send the header set this plan requires. Netlify can send headers too. Its current free plan is credit-based, and this pass did not re-read that price table, so it is not the chosen host. Functions on any of these hosts stay behind an ADR. Static asset requests on Cloudflare stay free only while no Function runs.

### 14. The platform pin is unchanged

Next.js is 16.5.1 until the [security release scheduled for 15 December 2026](https://nextjs.org/blog/upcoming-nextjs-security-release-december-2026) on the 16.5 line. A check on 7 December 2026 still found that notice unchanged, and 16.5.1 was still the newest release on that line. After that patch: lint, types, unit tests, content validation, export scan, and the browser journeys, in that order, before any deploy. Count files in `out/` against the 20,000-file cap before the first deploy. A Worker, a contact form, or any runtime that reads a request needs an ADR you approve first.

### 15. Cache the file that never changes, and revalidate the page

[web.dev’s caching article](https://web.dev/articles/love-your-cache) and [MDN’s Cache-Control page](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control) describe the same split. A fingerprinted URL, such as a Next.js file under `/_next/static/`, can be cached for a year because the URL changes when the bytes change:

`Cache-Control: public, max-age=31536000, immutable`

`immutable` tells the browser not to revalidate that URL on reload. MDN documents it for the cache-busting pattern. HTML cannot use that policy. The document URL stays `/projects/example/`, while the script URLs inside it change. [web.dev’s HTTP-cache codelab](https://web.dev/articles/codelab-http-cache) uses `Cache-Control: no-cache` on those documents so the browser revalidates and then picks up the new hashed files. A short CDN lifetime is a weaker alternative. This site prefers revalidation, because a new case study should not wait behind a cached document.

`public/_headers` sends the security headers on every path, then `Cache-Control: no-cache`. The fingerprinted path detaches that header and sets a one-year immutable policy. Cloudflare joins two `Cache-Control` values if the earlier one is left in place, so the detach has to come after the broad rule. Official header docs, retrieved 7 December 2026: [Cloudflare Pages headers](https://developers.cloudflare.com/pages/configuration/headers/).

### 16. One URL form, with the trailing slash

Google’s [2010 trailing-slash note](https://developers.google.com/search/blog/2010/04/to-slash-or-not-to-slash), still the Search Central statement retrieved 7 December 2026, treats `/projects/` and `/projects` as different URLs. The root URL is the exception: `https://example.com` and `https://example.com/` are the same. The current [canonical guide](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) ranks the signals as redirect, then `rel="canonical"`, then inclusion in the sitemap. A self-referential canonical belongs on the preferred page. Internal links, the sitemap, and the canonical tag have to name the same form.

This site already generates trailing slashes. When a domain exists, every public URL in the sitemap and every canonical tag keeps that slash. If Cloudflare can 301 the no-slash form to the slash form, that is the stronger signal. The canonical tag is the signal a static export can emit by itself. Do not list both forms in the sitemap.

### 17. A diagram’s text is the long description

The [W3C complex-images tutorial](https://www.w3.org/WAI/tutorials/images/complex/) requires two parts when a figure holds more than one sentence: a short name, and a long description of the relationships the picture encodes. The long description belongs in the page, where everyone can read it, not only in an `alt` attribute.

For a C4 figure that means the case-study prose names every box and every arrow the picture shows. The image `alt` is the figure’s title. If the drawing contains a relationship the prose omits, the prose gains that sentence before the figure ships. A decorative mark uses an empty `alt`. The universe view is covered by the same prose, so the canvas does not become the only copy of the architecture.

### 18. A lesson is blameless, and it stays inside what you can publish

The [Google SRE postmortem chapter](https://sre.google/sre-book/postmortem-culture/) defines a postmortem as the incident, its impact, the mitigating actions, the contributing causes, and the follow-up that reduces a repeat. The writing rule is blameless: the text looks for missing information and weak system design, and it does not indict a person. The [workbook](https://sre.google/workbook/postmortem-culture/) says the root-cause section answers what failed, not who failed.

A public lesson uses that shape and then stops. It may say what the system did, what information was missing, and what changed afterward, when you approve those sentences. It leaves out colleague names as causes, internal incident identifiers, customer names, and action items that are still private. A portfolio lesson is not a copy of an internal postmortem.

### 19. Contrast, language, data use, and the lockfile

**Contrast.** [WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) requires 4.5:1 for ordinary text and 3:1 for large text. [1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast) requires 3:1 for a control’s boundary and for a graphic mark that carries meaning, including a diagram edge that the reader must see. The understanding pages say not to round a ratio up: 4.499:1 fails 4.5:1. An earlier audit of this palette put muted text and the accent well above 4.5:1. This pass adds the threshold those colors have to keep clearing when new text or a diagram is introduced. Focus rings are non-text and use the 3:1 test.

**Language.** [3.1.1](https://www.w3.org/WAI/WCAG22/Techniques/html/H57.html) is met by `lang` on the `html` element. The root layout already sets `lang="en"`. [3.1.2](https://www.w3.org/TR/WCAG22/) applies when a passage is in another language. Proper names and ordinary technical terms are excepted.

**Nothing stored on the device.** The UK Information Commissioner’s guidance on storage and access technologies, finalised 29 April 2026, describes a statistical-purposes exception: aggregate measurements whose only purpose is improving the site, with a clear explanation and a free way to object. Identifying a person, or using the data for advertising, falls outside it. That guidance is UK PECR, not a worldwide statute. The decision here is stricter and simpler. The shipped pages set no cookie and load no analytics script, so there is no banner to write and no device store to justify. Field Core Web Vitals can be read later from the Chrome User Experience Report, which does not require a tag on the page. Host request logs, if Cloudflare keeps them, are described in a short privacy note at deploy. They are not a reason to add a script now.

**Slow connections.** `Save-Data` is a Chromium client hint. [Can I use](https://caniuse.com/wf-savedata), retrieved 7 December 2026, showed about 78.9% support and no support in Firefox or Safari. MDN marks it limited availability. A static file cannot see the request header unless a Worker is added, and this plan still refuses that Worker. The universe stays behind an explicit visit for every browser, which is also the data-saving path. A client check for `navigator.connection.saveData` may skip the scene download where the API exists. It is an extra, not the guarantee.

**Dependencies.** The [OpenSSF npm guidance](https://github.com/ossf/package-manager-best-practices/blob/main/published/npm.md) says a committed lockfile pins each package by a cryptographic hash, and `npm ci` installs that file without rewriting it. This repository’s CI already installs with `npm ci`. [GitHub’s dependency guidance](https://learn.github.com/well-architected/application-security/recommendations/managing-dependency-threats), retrieved 7 December 2026, says to enable Dependabot alerts, to let security updates open immediately, and to keep the default cooldown of at least three days on ordinary version updates. [GitHub’s version-update tutorial](https://docs.github.com/en/code-security/tutorials/secure-your-dependencies/optimizing-pr-creation-version-updates) says that three-day cooldown is now the default for version updates even when the file does not repeat it, and that security updates do not use it. Version updates still need `.github/dependabot.yml` before they are scheduled. Security updates are switched on in the repository settings, not by that file. The file in this repository sets the three-day cooldown explicitly and does not propose a Next.js or TypeScript major. Provenance, from [npm’s own docs](https://docs.npmjs.com/generating-provenance-statements/), links a package to a build. It does not prove the package is safe. Review a dependency bump before merging it. The 15 December 2026 Next.js patch is the planned bump. An audit that jumps major versions is out.

## Order of work

Each step has an exit test. Later steps do not start early to make the site look finished.

1. **Your packet.** Name, role, one contact address, employers, dates, and at least one case study that answers the six questions. Exit: you have marked each sentence public, anonymized, or private.
2. **Records.** Type only those sentences into `src/content/site.ts`. Exit: validation and the export scan pass, the placeholder project URL is gone if a real slug exists, each study heading names its section, and any figure passes the C4 checklist. An outcome number includes the indicator, threshold, window, and measurement point.
3. **Name and domain.** You accept a public title and a hostname. Exit: sitemap and self-referential canonicals use the trailing-slash URLs on that host, `Person` matches the visible About text, and `robots.txt` names the sitemap.
4. **Remaining labs.** The experimentation and automation labs now ship with locked synthetic examples. Exit: their unit tests stay green, and any new control still recomputes from the tested function.
5. **One district.** HTML and a 2D list first. Then a Fiber 9 scene that loads after an explicit visit, starts still, caps pixel ratio, and survives WebGL failure, reduced motion, and keyboard-only use. The camera does not rotate on its own. Exit: the same facts are readable with the canvas removed, the page still reflows at 320 CSS pixels, contact is in the same place, and a real phone has been timed.
6. **Patch.** On or after 15 December 2026, move to the patched 16.5 release and re-run the checks.
7. **Deploy.** Only after you approve the host. The header file already keeps the security headers, sets `no-cache` on HTML, and sets a one-year immutable policy on `/_next/static/` after detaching the broader cache header. No analytics script is added. Field Core Web Vitals are read from CrUX after traffic exists.

## What remains deliberately open

- Counsel on the public name and the exact domain.
- Which of the six districts has a public case study first. The working assumption is Systems, because the architecture lab already lives beside it. A different approved study would move the slice.
- Whether Fiber 10 is stable, and whether Firefox’s WebGPU coverage is broad enough, on the day a second scene is considered.
- The advisory text of the 15 December 2026 Next.js release, which is not public yet.
- Field LCP, INP, and CLS, which cannot exist before visitors.

## What this plan still refuses

- Filling the biography from the unverified technology list.
- Treating a lab figure as a business outcome or as an M/M/c prediction.
- A cinematic intro, scroll hijacking, audio, autoplay camera motion, or a WebGPU requirement.
- A chatbot, site search, or article index before approved text exists to search.
- A contact form or a Worker without a new ADR.
- A Content-Security-Policy that the static export cannot satisfy.
- Publishing NEXUS as a cleared brand.
- A diagram that fails the C4 checklist, or a universe box that the HTML figure does not contain.
- An outcome percentage with no indicator, window, or measurement point.
- A fabricated author, credential, or headshot.
- Automatic camera rotation, including yaw, pitch, and roll.
- An analytics or advertising script, or a cookie set by this site.
- A year-long cache on HTML, or a single cache policy applied to every file.
- A diagram whose relationships exist only in the picture.
- A lesson that names a person as the cause, or that copies a private incident record.

## Source register

Retrieved 7 December 2026 unless the row names an older publication date.

| Source                                                                                                                                                                                                                                                              | Kind                 | Used for                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | --------------------------------------------------------------------- |
| `docs/handoff/01_PRODUCT_AND_UX.md`                                                                                                                                                                                                                                 | Project              | Journeys, case-study sections, motion rules                           |
| [Ashby, past-project interview](https://www.ashbyhq.com/resources/engineer-past-projects-deep-dive), updated 25 July 2025                                                                                                                                           | Hiring primary       | What a technical reviewer tries to verify                             |
| [Larson, staff archetypes](https://staffeng.com/guides/staff-archetypes/)                                                                                                                                                                                           | Career primary       | Match the study to the work’s real shape                              |
| [Nygard, 15 November 2011](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions)                                                                                                                                                            | Literature           | Decision record shape                                                 |
| [Google JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)                                                                                                                                               | Normative for Search | Static HTML for the facts                                             |
| [Google structured-data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)                                                                                                                                                 | Normative for Search | Markup matches visible text                                           |
| [Google ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page)                                                                                                                                                             | Normative for Search | Where a `Person` may sit                                              |
| [Google sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)                                                                                                                                                               | Normative for Search | Absolute URLs, root sitemap                                           |
| [web.dev Core Web Vitals](https://web.dev/articles/vitals), updated 31 October 2024                                                                                                                                                                                 | Normative threshold  | LCP, INP, CLS at p75                                                  |
| [web.dev soft navigations](https://web.dev/blog/crux-experimental-soft-navs), 13 October 2026                                                                                                                                                                       | Platform note        | Stable thresholds unchanged; MPAs stay on hard loads                  |
| [WCAG 2.2 Understanding docs](https://www.w3.org/TR/WCAG22/) for 2.2.2, 2.3.3, 2.4.11, 2.5.7, 2.5.8 and technique [C39](https://www.w3.org/WAI/WCAG22/Techniques/css/C39)                                                                                           | Normative            | Universe interaction bar; motion off under reduced preference         |
| [Chrome scroll-entry guidance](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/ui-behaviors/scroll-entry-exit-effects.md); Baseline since 27 October 2026                                                           | Platform primary     | Scroll-driven CSS; content visible without the animation              |
| [Three.js responsive manual](https://threejs.org/manual/pages/responsive.html)                                                                                                                                                                                      | Vendor primary       | Pixel-ratio cost                                                      |
| [Three.js creating a scene](https://threejs.org/manual/pages/creating-a-scene.html)                                                                                                                                                                                 | Vendor primary       | Animation loop pauses in a hidden tab                                 |
| [MDN WebGPU](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API)                                                                                                                                                                                           | Platform primary     | Limited availability                                                  |
| [Can I use WebGPU](https://caniuse.com/webgpu)                                                                                                                                                                                                                      | Support table        | About 86.7% plus 3.3% partial on retrieval                            |
| [React Three Fiber v10 migration](https://r3f.docs.pmnd.rs/next/migration/v10)                                                                                                                                                                                      | Vendor primary       | WebGPU default while in beta                                          |
| [Next.js December 2026 security notice](https://nextjs.org/blog/upcoming-nextjs-security-release-december-2026)                                                                                                                                                     | Vendor primary       | Stay on 16.5.1 until the patched 16.5                                 |
| [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/)                                                                                                                                                                                 | Vendor primary       | File and build caps                                                   |
| [OWASP Secure Headers](https://secure-headers-project.owasp.org/best-practices/) and the [Headers Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)                                                                        | Security primary     | Which headers a static file can send                                  |
| Little 1961, via the [Simio chapter](https://textbook.simio.com/SASMAA6/ch-queueing.html); Loynes 1962, via [Simulation and Optimization](https://simuloptibook.github.io/discrete_event.html)                                                                      | Literature           | What the architecture lab must not claim                              |
| Fleiss 1973, via [Liu et al. 2023](https://arxiv.org/html/2305.16459v2); Kohavi, Deng, and Vermeer 2022; Larsen et al., _The American Statistician_, 2023                                                                                                           | Literature           | Sample size and the peeking warning                                   |
| [Ghimire](https://www.nabinghimire23.com.np/blog/threejs-60fps-mid-range-android), [Muszarski](https://muszarski.com/en/blog/why-my-threejs-portfolio-was-slow-on-mobile/), [mobile memory guide](https://threejsresources.com/guides/mobile-performance)           | Practitioner         | Phone budgets to remeasure                                            |
| [NN/g, How People Read Online](https://www.nngroup.com/articles/how-people-read-online/) and the [F-pattern](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)                                                                                | Research primary     | Headings that say what the section contains                           |
| [NN/g menu checklist](https://www.nngroup.com/articles/menu-design/), 7 June 2024                                                                                                                                                                                   | Research primary     | The menu shows the current location, and the cue is not color alone   |
| [NN/g, in-page links](https://www.nngroup.com/articles/in-page-links-content-navigation/)                                                                                                                                                                           | Research primary     | A long page gets a contents list whose links match the headings       |
| [Google, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)                                                                                                                                                     | Normative for Search | First-hand expertise; no fabricated credentials; no target word count |
| [C4 diagrams](https://c4model.com/diagrams), [notation](https://c4model.com/diagrams/notation), [checklist](https://c4model.com/diagrams/checklist)                                                                                                                 | Method primary       | What a public architecture figure must contain                        |
| [Google SRE, Service Level Objectives](https://sre.google/sre-book/service-level-objectives/) and [Implementing SLOs](https://sre.google/workbook/implementing-slos/)                                                                                               | Literature           | How a real outcome number is worded                                   |
| [Victor, Explorable Explanations](https://worrydream.com/ExplorableExplanations/), 10 March 2011, postscript February 2024                                                                                                                                          | Literature           | Labs stay readable and leave the model open                           |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) 1.4.10, 1.4.12, 2.4.7, 3.2.6                                                                                                                                                                                              | Normative            | Reflow, text spacing, focus, consistent contact                       |
| [ISO 9241-394:2020](https://www.iso.org/standard/73227.html)                                                                                                                                                                                                        | Standard             | Visually induced motion sickness; no self-driven camera rotation      |
| [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)                                                                                                                                                       | Vendor primary       | 1 GB site, soft 100 GB a month, no header file                        |
| [Cloudflare Pages Functions pricing](https://developers.cloudflare.com/pages/functions/pricing/)                                                                                                                                                                    | Vendor primary       | Static asset requests are free and unlimited                          |
| [web.dev, Love your cache](https://web.dev/articles/love-your-cache) and [MDN Cache-Control](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control)                                                                                     | Platform primary     | One-year immutable cache for fingerprinted files; revalidate HTML     |
| [Google, trailing slashes](https://developers.google.com/search/blog/2010/04/to-slash-or-not-to-slash) and [canonicals](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)                                                     | Normative for Search | One URL form; trailing slash is the preferred form here               |
| [W3C complex images](https://www.w3.org/WAI/tutorials/images/complex/)                                                                                                                                                                                              | Normative            | Short name plus a visible long description                            |
| [Google SRE postmortem culture](https://sre.google/sre-book/postmortem-culture/) and the [workbook](https://sre.google/workbook/postmortem-culture/)                                                                                                                | Literature           | Blameless lessons; no private incident copy                           |
| [WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast), [H57](https://www.w3.org/WAI/WCAG22/Techniques/html/H57.html)                                             | Normative            | 4.5:1 text, 3:1 UI and graphics, `lang` on `html`                     |
| [ICO storage-and-access exceptions](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions), finalised 29 April 2026                        | Legal primary, UK    | Why the site stores nothing on the device                             |
| [Can I use, Save-Data](https://caniuse.com/wf-savedata)                                                                                                                                                                                                             | Support table        | About 78.9% on retrieval; missing in Firefox and Safari               |
| [OpenSSF npm practices](https://github.com/ossf/package-manager-best-practices/blob/main/published/npm.md) and [GitHub dependency guidance](https://learn.github.com/well-architected/application-security/recommendations/managing-dependency-threats)             | Security primary     | Lockfile, `npm ci`, Dependabot cooldown                               |
| [Penn State, two proportions](https://online.stat.psu.edu/stat415/book/export/html/815)                                                                                                                                                                             | Textbook             | Wald interval uses the unpooled standard error                        |
| [Fabijan et al., KDD 2019](https://exp-platform.com/Documents/2019_KDDFabijanGupchupFuptaOmhoverVermeerDmitriev.pdf) and [Microsoft Research](https://www.microsoft.com/en-us/research/articles/diagnosing-sample-ratio-mismatch-in-a-b-testing/)                   | Literature           | Chi-square sample-ratio check; a mismatch invalidates the comparison  |
| [Eppo SRM](https://docs.geteppo.com/statistics/sample-ratio-mismatch/) and [Harness sample-ratio check](https://developer.harness.io/feature-management-experimentation/use-fme/experimentation/experiment-results/analyzing-experiment-results/sample-ratio-check) | Vendor primary       | Alert when the chi-square p-value is under 0.001                      |
