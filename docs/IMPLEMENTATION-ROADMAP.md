# binesheb.github.io — Implementation Roadmap

**Canonical engineering roadmap** · Review baseline: 2026-12-14 · Status: **NOT ASSESSED**

- Repository: `binesheb/binesheb.github.io`
- Scope, lifecycle, supported platforms, data classes and constraints: derive from the PRD, README, code and deployment files; record source links here. Unknowns remain NOT ASSESSED.

## Governance standard

Apply proportionately and document applicability; this is not a certification claim:
- **Secure SDLC:** [NIST SP 800-218 SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final): prepare, protect, produce, respond.
- **Web/API:** [OWASP ASVS 5.0.0](https://asvs.owasp.org/), [OWASP Top 10](https://owasp.org/www-project-top-ten/) and [Cheat Sheets](https://cheatsheetseries.owasp.org/); select a risk-based verification level after threat modelling.
- **Weakness taxonomy:** [CWE](https://cwe.mitre.org/).
- **Supply chain:** [SLSA v1.2](https://slsa.dev/spec/v1.2/) and [OpenSSF Scorecard](https://scorecard.dev/).
- **Infrastructure:** relevant [CIS Benchmarks](https://www.cisecurity.org/cis-benchmarks) plus platform/vendor hardening.
- Adapt controls for mobile, embedded/firmware, network, library, data, desktop or documentation-only repositories; do not apply web controls blindly.

## Requirements, design and traceability

- [ ] Identify authoritative PRD/product brief; if absent record PRD NOT PRESENT and whether one is needed.
- [ ] Map each requirement to implementation components, tests and acceptance evidence; resolve stale or contradictory docs.
- [ ] Record actual users, assets, data classification, interfaces, dependencies, trust boundaries and threat model.
- [ ] Maintain architecture diagrams and ADRs for material decisions.
- [ ] Link existing PRD, architecture, security, release and operations documents; consolidate duplicate plans into this canonical roadmap.

## Phased plan

| Phase | Deliverable / exit criteria | Status |
|---|---|---|
| P0 Discovery | Repo inventory; PRD, source, tests, dependencies, CI, deployment and documentation baseline | NOT ASSESSED |
| P1 Design | Architecture, threat model, data flows, ADRs, acceptance criteria | NOT ASSESSED |
| P2 Foundation | Reproducible build, config/secrets model, CI and test harness | NOT ASSESSED |
| P3 Implementation | Traceable features and defect fixes; acceptance tests pass | NOT ASSESSED |
| P4 Assurance | Security, dependency, static, integration, resilience and recovery tests as applicable | NOT ASSESSED |
| P5 Release | Versioning, release notes, SBOM, provenance/signing where feasible, deployment and rollback | NOT ASSESSED |
| P6 Operations | Monitoring, alerting, backup/restore, support and vulnerability response | NOT ASSESSED |

Add evidence-based milestones, dependencies, owners and dates only after inspection.

## Security, privacy and reliability workstream

- [ ] Threat model entry points, trust boundaries, abuse cases and critical assets.
- [ ] Verify authentication, authorization, least privilege and tenant/site isolation where applicable.
- [ ] Validate inputs/outputs, file handling, injection defenses, rate limits and abuse controls.
- [ ] Scan secrets; protect credentials in source, logs, images, CI and artifacts; define rotation/incident response.
- [ ] Verify cryptography, key/certificate lifecycle, data minimization, retention, deletion and auditability.
- [ ] Review dependencies, provenance, licenses, patch policy, CI permissions, branch protections and workflow pinning.
- [ ] Review container/host/network exposure, service accounts, filesystem permissions and backups where applicable.
- [ ] For devices/firmware: review enrollment, debug interfaces, secure boot, signed OTA and anti-rollback as applicable.
- [ ] Record findings with stable ID, severity, confidence, affected path/line, evidence, impact, remediation, testable verification and residual risk.

## Quality and release gates

- [ ] Automated unit, integration, end-to-end and negative/authorization tests as appropriate.
- [ ] Static analysis, lint/format/type checks, dependency/SCA, license and secret scans.
- [ ] IaC/container/device/configuration scans where relevant.
- [ ] SBOM and artifact integrity/provenance; signing where supported.
- [ ] Performance, accessibility, compatibility and resilience checks where applicable.
- [ ] Migration, backup restore, rollback and disaster-recovery rehearsal for stateful systems.
- [ ] CI evidence and release approval; unresolved release-blocking findings prevent production release.

## Deployment and documentation

Document prerequisites, supported environments, ports/network flows, configuration, secrets, persistent data, migrations, health checks, resource limits, logging, monitoring, backups, restore, upgrade, rollback, support and end-of-life. Maintain one authoritative PRD, architecture/ADR, SECURITY, installation, operations/recovery, testing and troubleshooting document as justified. Cross-link them and avoid conflicting copies. Never store live credentials here.

## Task and finding register

Allowed statuses: **NOT ASSESSED, OPEN, PLANNED, IN PROGRESS, BLOCKED, FIXED—UNVERIFIED, VERIFIED, ACCEPTED RISK**. Use VERIFIED only with implementation evidence and test result, reviewer and date. Accepted risks need rationale, approver and review date. Map controls to applicable standard IDs; do not claim compliance from checklists alone.

| ID | Task | Priority | Status | Acceptance evidence |
|---|---|---|---|---|
| ENG-001 | Complete repository, PRD and requirements baseline | High | NOT ASSESSED | Inventory and traceability links |
| SEC-001 | Complete threat model and applicable security assessment | High | NOT ASSESSED | Threat model and mapped tests |
| QA-001 | Establish automated quality/security gates | High | NOT ASSESSED | Passing CI reports |
| OPS-001 | Verify deployment, rollback and recovery | High | NOT ASSESSED | Rehearsal evidence or justified N/A |

For each new finding add stable ID, severity, confidence, path/line, evidence, impact, standard mapping, remediation, verification, dependency, owner only if known, review date and residual risk.

## Change control

Documentation-only improvements may proceed. Production, credentials, customer/employee data, network exposure, firmware, destructive migrations and persistent storage changes require explicit approval, backup, change plan and rollback. Do not claim a fix without implementation and verification. Reassess each audit cycle; preserve evidence and history.

## Review log

| Date | Result |
|---|---|
| 2026-12-14 | Standard roadmap baseline created; project-specific state remains NOT ASSESSED pending evidence-based review |

## Project-specific assessment — 2026-12-15

### Scope and architecture
Static public portfolio website. README describes HTML/assets, local preview, GitHub Pages publishing, fast-forward updates and rollback. `index.html` is the entry point; local CSS/JS/assets and Google Fonts are used. The inspected contact section is a mailto link. No server/API was identified in the inspected entry point. PRD and ADRs were not found at checked paths; README is the current product brief. Actual Pages source, DNS, HTTPS enforcement, deployment environment and branch protection remain NOT ASSESSED.

### Evidence reviewed
- `README.md`: purpose, architecture, preview, update/rollback and maintenance priorities.
- `index.html`: page structure, local assets, external Google Fonts, mailto contact.
- `CHANGELOG.md`: releases 0.1.0–0.1.2 and unreleased 404 correction.
- `.github/workflows/site-check.yml`: push/PR/manual triggers; `contents: read`; actions pinned to full SHAs; HTML parsing, local-reference, internal-link and duplicate-ID checks.
- `assets/js/custom.js`: legacy jQuery behavior and generic form handler posting to a configured `data-php-path`; no active PHP endpoint was established in inspected `index.html`.

### Findings
| ID | Severity / confidence | Evidence and impact | Remediation and verification | Status / residual risk |
|---|---|---|---|---|
| SITE-QA-001 | Low / High | `.github/workflows/site-check.yml` uses permissive Python `HTMLParser` and regex extraction of `src`/`href`; it excludes `documentation/` from local-link checks. Some malformed markup/references may escape validation. | Add standards-based HTML validation and documentation link checking; test malformed markup, broken nested links, fragments and query strings. | OPEN. Existing checks still catch useful failures; no exploitability claim. |
| SITE-GOV-001 | Low / High | No separate PRD or ADR file found at checked paths; README serves as brief/architecture summary. | Maintain requirement-to-page-section/test traceability here; add PRD/ADRs only if scope or decisions justify them. | OPEN. Traceability and decision history remain limited. |
| SITE-OPS-001 | NOT ASSESSED | Pages settings, DNS, HTTPS, branch protection and live publication not inspected. | Verify Pages source, HTTPS, custom domain, deployment protection and rollback rehearsal. | NOT ASSESSED; deployment risk unknown. |
| SITE-SUPPLY-001 | NOT ASSESSED | Vendored jQuery 3.3.1 and Bootstrap assets observed; full asset inventory, exact versions/licenses and vulnerability status not established. | Inventory assets/licenses; run SCA, secret and static asset scans; regression-test any upgrades. | NOT ASSESSED; no vulnerability inferred from filenames. |

### Standards applicability
- NIST SP 800-218 SSDF 1.1: proportionate source review, change control, release integrity and vulnerability response.
- OWASP ASVS 5.0: server/API verification is not applicable to the inspected static surface; reassess if authentication, forms, APIs or dynamic processing are added. Browser-facing HTML/accessibility/dependency checks remain relevant.
- OWASP Top 10/Cheat Sheets: apply relevant client-side controls if dynamic inputs/backend integrations are introduced.
- CWE: do not assign an exploitable weakness class without demonstrated vulnerability; SITE-QA-001 is a validation-coverage gap.
- SLSA/OpenSSF: preserve least-privilege CI and immutable action references; consider SBOM/provenance if a build artifact pipeline is introduced.
- CIS: no managed OS/container runtime found in inspected deployment source; Pages hosting controls remain NOT ASSESSED.
- Privacy: avoid adding analytics/tracking/third-party embeds without purpose and disclosure review.

### Phases and release gates
| Phase | Owner | Dependencies | Acceptance criteria | Status |
|---|---|---|---|---|
| P0 Hosting/requirements baseline | Unassigned | Repository settings access | Document Pages source, domain, HTTPS and requirements traceability | IN PROGRESS |
| P1 Validation | Unassigned | Select HTML/link validators | Positive and negative HTML/site/docs link tests pass | PLANNED |
| P2 Asset assurance | Unassigned | Asset inventory | Versions, licenses, scan evidence and upgrade decisions recorded | NOT ASSESSED |
| P3 Operations | Unassigned | Pages settings access | Protected publishing, reproducible preview and rollback evidence | NOT ASSESSED |

**Release gate:** do not claim deployment assurance until Pages settings, HTTPS, validation and rollback are evidenced. Preserve static architecture absent a documented requirement. Owners are unassigned, not inferred.

### Review boundary
No tests/build/browser/accessibility audit, dependency/license/secret scan, external link crawl or live deployment check was run. Root directory listing returned 404 through one retrieval route; targeted files above were retrieved. `SECURITY.md`, `ROADMAP.md`, `_config.yml` and root `.gitignore` were not found at checked paths; equivalent material elsewhere is not ruled out. No production/site source changes were made.


## Owner-controlled improvement register — 2026-12-23

One change at a time. Propose evidence, requirement, rationale, approach, impact and acceptance tests; implement only after owner approval. HOLD items return after the other changes are reviewed. Reassess the website and repository after each commit; do not mark VERIFIED without objective evidence. No unrelated changes are authorized by a single approval.

| Change ID | Finding | Owner decision | Status | Acceptance / verification |
|---|---|---|---|---|
| CR-001 | SITE-UX-002 / SITE-A11Y-001: project links hidden until hover | APPROVED, 2026-12-23 | FIXED—UNVERIFIED | Existing three links visible without hover; keyboard focus, touch activation, unchanged destinations, regression check, successful CI and Pages deployment. |
| CR-002 | SITE-CNT-002: script replaces first About paragraph with overlapping biography | APPROVED, 2026-12-23 | FIXED—UNVERIFIED | Node syntax and simulated DOM regression passed; verify committed and live script, unchanged HTML, CI and Pages deployment; real-browser check pending. |
| CR-003 | SITE-CNT-001: runtime expertise rewrite mismatches icons and content | APPROVED, 2026-12-23 | FIXED—UNVERIFIED | Node syntax and isolated simulated DOM regression passed; verify all six cards against canonical HTML, committed/live script, CI/Pages and browser regression. |
| CR-004 | SITE-CNT-003: existing Capabilities link removed by script | APPROVED, 2026-12-23 | FIXED—UNVERIFIED | Node syntax and simulated DOM regression passed; six nav targets valid; verify live files, CI/Pages, mobile/desktop layout and keyboard navigation. |
| CR-005 | SITE-A11Y-003 / SITE-PERF-005: full-screen overlay depends on JavaScript image-loading callback | APPROVED, 2026-12-23 | FIXED—UNVERIFIED | Exact one-attribute HTML change and selector verification passed; verify committed/live HTML, unchanged scripts/CSS, CI/Pages and real-browser behavior with JS enabled/disabled. |
| CR-006 | SITE-A11Y-006: 404 button foreground/background contrast below AA | APPROVED, 2026-12-23 | VERIFIED | Calculated contrast 5.416:1 versus 2.754:1 baseline; verify one-color change, existing link/focus preserved, CI/Pages, live page and browser view. |
| CR-007 | SITE-UX-001 / initial hero readability: transparent hero over dark body before image display | APPROVED, 2026-12-23 | FIXED—UNVERIFIED | Scoped light fallback and isolated stacking context; calculated name/subtitle contrast 12.49:1 and 6.78:1; verify image layer, live page, CI/Pages and delayed/unavailable-image behavior. |
| CR-008 | SITE-A11Y-003 (related): primary name starts invisible until JS adds loading-done | APPROVED, 2026-12-23 | FIXED—UNVERIFIED | Source assertion: default opacity 1, no translation/transition; remove redundant loading-done heading rule; other CSS byte-for-byte preserved. Verify CI/Pages, browser heading and failed/delayed JS behavior. |

| CR-009 | SITE-OPS-001 (related): unversioned main CSS URL can serve stale styles | APPROVED, 2026-12-23 | VERIFIED | Exact one-attribute version change; verify successful CI/Pages, updated live stylesheet and CR-008 computed heading styles. |

| CR-010 | SITE-UX-001 (related): hero subtitle crosses dark portrait | APPROVED, 2026-12-23 | FIXED—UNVERIFIED | Scoped 28rem maximum width; version CSS by blob hash; verify desktop wrapping, contrast against image, responsive layout, CI and live delivery. |

| CR-011 | SITE-A11Y-006 (related): rotating professional title insufficient contrast on light hero fallback | APPROVED, 2026-12-23 | FIXED—UNVERIFIED | Only title inline color changes; calculated fallback contrast 2.504:1 to 4.924:1; verify desktop appearance, title rotation, unchanged other elements, CI and live delivery. |

| CR-012 | SITE-A11Y-003 (related): six expertise cards hidden by default until script-driven scroll animation | APPROVED, 2026-12-23 | FIXED—UNVERIFIED | Remove only six data-animate and five data-delay attributes; unchanged content, icons and layout; verify live opacity, CI and disabled-JS behavior. |

| CR-013 | SITE-PERF-005 (related): hero photograph JavaScript dependency | CLOSE AS SUPERSEDED, 2026-12-24 | CLOSED—SUPERSEDED | Current CSS directly assigns hero image; HTML preloads it. Existing entrance animation retained. Source rechecked; disabled-JS browser test outstanding. Owner accepted closure without further code changes. |

| CR-014 | SITE-UX-002 / SITE-A11Y-003: restore expertise motion without hiding essential content | APPROVED, 2026-12-23 | FIXED—UNVERIFIED | Default visible; 15% intersection, one-time 0–500ms stagger, .6s motion with minimum opacity .75, reduced-motion fallback; verify CI/live and mobile. |

| CR-015 | SITE-SEO-001: no homepage canonical URL declaration | APPROVED, 2026-12-23 | VERIFIED | Exactly one absolute HTTPS self-referencing canonical in HTML head; verify source, live metadata, CI and retained design. |

| CR-016 | SITE-SEO-002: incomplete Open Graph social preview metadata | APPROVED, 2026-12-23 | FIXED—UNVERIFIED | Add og:url, og:image, og:image:alt using existing public JPEG; verify exact tags, image dimensions and URL, CI and live metadata. |

| CR-017 | SITE-UX-003 / SITE-SEO-003: homepage lacks explicit favicon declaration | APPROVED, 2026-12-23 | FIXED—UNVERIFIED | One icon link references existing 128×128 PNG; validate live URL and declaration, unchanged artwork and CI. |

| CR-018 | SITE-CNT-004: BINESH OS project button links to general profile instead of its repository | APPROVED, 2026-12-23 | VERIFIED | Change only href to verified public binesheb/binesh-os; verify unchanged UI and other links, CI and live destination. |

| CR-019 | SITE-CNT-005: NavIC / GPS Bridge card lacks project repository link | APPROVED, 2026-12-23 | FIXED—UNVERIFIED | Add one existing-style project link to verified public repo; verify visibility, keyboard focus, target, other cards, CI and live delivery. |

| CR-020 | SITE-CNT-006: Parking Management card lacks project repository link | APPROVED, 2026-12-23 | VERIFIED | Add one existing-style link to verified public repo; verify visibility, keyboard focus, unchanged design, CI and live delivery. |

| CR-021 | SITE-A11Y-007: repetitive project link accessible names | APPROVED, 2026-12-23 | VERIFIED | Five unique aria-labels include original visible text; preserve destinations, styling and keyboard focus; verify accessibility tree, CI and live delivery. |

| CR-022 | SITE-A11Y-008: no skip navigation link | REJECTED, 2026-12-24 | CLOSED—REJECTED | Owner rejected keyboard-focus-only skip link; no implementation. Accessibility limitation accepted as outstanding. |

| CR-023 | SITE-A11Y-009: rotating professional titles exposed as a second top-level heading | APPROVED, 2026-12-23 | VERIFIED | Retain primary name H1; use non-heading title container with existing typography classes and animation; verify accessibility tree, computed styles, title rotation, CI and live delivery. |

| CR-024 | SITE-A11Y-010: twenty section subheadings skip H3 | APPROVED, 2026-12-23 | FIXED—UNVERIFIED | Promote the 20 H4 elements to H3; preserve original typography at breakpoints and card hover transitions; verify structure, computed styles, CI and live delivery. |
| CR-070 | QA-001: automated browser regression coverage | APPROVED, 2026-12-23 | VERIFIED | Chromium smoke tests for desktop/mobile, navigation, rotating titles, reduced motion, disabled JS, missing assets and custom 404; existing Site check job runs before browser tests. Verify passing CI on main; live Pages and physical-device tests remain separate. |
| CR-071 | QA-002: mobile navigation opening-transition race | APPROVED, 2026-12-23 | VERIFIED | Defer collapse hide until shown.bs.collapse when opening; preserve tests. Site check run 51350666543 passed; owner confirmed manual verification. |
| CR-072 | QA-003: automated accessibility audit | APPROVED, 2026-12-23 | HOLD | Pinned axe-core; desktop, mobile, expanded navigation and 404; zero serious/critical findings; preserve smoke tests; review incomplete results. |
| CR-073 | Portfolio project metadata and release links | APPROVED, 2026-12-23 | VERIFIED | Nine cards; public repository metadata checked; NOOP upstream attribution; existing design preserved; owner confirmed visual verification. |
| CR-074 | Education, research and innovation | APPROVED, 2026-12-23 | VERIFIED | Added academic qualifications, research topics and entrepreneurship; no patent grant claim; source checks passed; owner confirmed verification. |
| CR-075 | Professional experience timeline | APPROVED, 2026-12-23 | VERIFIED | Four career entries; contractual RailTel relationship explicit; no unconfirmed dates; source checks passed; owner confirmed verification. |
| CR-076 | Grouped navigation | APPROVED, 2026-12-23 | VERIFIED | Five primary links and two Bootstrap split dropdowns; preserve section anchors and mobile collapse; source checks passed; owner confirmed verification. |
| CR-077 | Portfolio filtering | APPROVED, 2026-12-23 | VERIFIED | Nine cards retained; categories Software, Engineering, Automation, Infrastructure; progressive enhancement, pressed state and live count; source checks passed; owner confirmed verification. |
| CR-078 | Featured projects | APPROVED, 2026-12-23 | VERIFIED | BINESH OS, LetterVault and OpenTV featured above nine existing filterable cards; source checks passed; owner confirmed verification. |
| CR-079 | Professional contact section | APPROVED, 2026-12-23 | VERIFIED | Four enquiry categories, existing email and social links, city-level location; no backend or tracking; source checks passed; owner confirmed verification. |
| CR-080 | Professional footer | APPROVED, 2026-12-23 | VERIFIED | Existing logo, four section links, three contact links and back-to-top anchor; responsive Bootstrap layout; source checks passed; owner confirmed verification. |
| CR-081 | Website-wide visual consistency | APPROVED, 2026-12-23 | VERIFIED | Scoped spacing, heading rhythm, portfolio card styling, filter contrast, focus outlines and dropdown wrapping; existing palette and hero retained; source checks passed; owner confirmed verification. |
| CR-082 | Professional identity SEO | APPROVED, 2026-12-23 | VERIFIED | Updated title and social descriptions; linked ProfilePage, Person and WebSite JSON-LD with approved education; existing canonical, robots and sitemap retained; JSON parse passed; owner confirmed verification; external indexing and rich-result validation not performed. |
| CR-083 | Professional CV and contact email | APPROVED, 2026-12-23 | HOLD | Email updated in 977bed5; approved PDF awaits owner upload; download link and live verification pending. |
| CR-084 | Website loading optimization | APPROVED, 2026-12-23 | VERIFIED | Commit 1057018 defers six scripts in original dependency order and adds logo loading hints; existing font swap and image dimensions retained. Repository readback exact. Owner confirmed tested and working on 2026-12-23; quantitative performance measurements pending; no new CI. |
| CR-085 | Professional content audit | APPROVED, 2026-12-23 | VERIFIED | Commit 84d2cfe aligns experience, education, publication and patent application details with approved CV. Targeted repository readback passed; full string comparison did not match on initial readback. Owner confirmed tested and working on 2026-12-23; external link checks remain pending. |
| CR-086 | External links and project accuracy | APPROVED, 2026-12-23 | VERIFIED | Seven linked repositories confirmed public and non-archived; README descriptions consistent. NOOP upstream link resolves. Release and Instagram pages inaccessible to web verifier; owner confirmed tested and working on 2026-12-23. No confirmed broken links or HTML changes; no new CI. |
| CR-087 | Research and publication cards | APPROVED, 2026-12-23 | VERIFIED | Commit 23f19ad adds publisher-verified citation and PDF links, two inventor-reported published patent applications and three confidential ongoing initiatives. Blob SHA and inserted markup readback verified. Patent identifiers and independent legal status unverified; owner confirmed tested and working on 2026-12-23. No new CI. |
| CR-088 | Technical skills and competency profile | APPROVED, 2026-12-23 | VERIFIED | Commit 84b2af6 adds seven responsive competency cards; exact markup and blob readback verified; owner confirmed tested and working on 2026-12-23. No proficiency scores or new CI. |
| CR-089 | Professional achievements and impact | APPROVED, 2026-12-23 | VERIFIED | Commit 92570c0 adds five responsive achievement cards before Capabilities. Figures based on owner-confirmed career and research details; patent grants not claimed. Blob SHA and markup readback verified; owner confirmed tested and working on 2026-12-23. No new CI or dependencies. |
| CR-090 | Professional introduction and personal branding | APPROVED, 2026-12-23 | REVERTED | Owner requested restoration to CR-089. Commit d9b4c31 restores index.html exactly to verified CR-089 blob d898548d2b1d4ddfbf8c4325f08c1d345ee04d8f; original rotating titles restored. History retained. |
| CR-091 | Navigation and section accessibility | APPROVED, 2026-12-23 | VERIFIED | Commit 3c9ef15 adds Professional Achievements to About submenu. All ten navigation anchors verified unique; existing mobile collapse and smooth-scroll handlers retained. Exact HTML readback passed. CR-089 hero preserved. Owner confirmed tested and working on 2026-12-23; no new CI or dependencies. |
| CR-092 | Project portfolio expansion | APPROVED, 2026-12-23 | VERIFIED | Commit a0bb08e adds CLIMORA, Universal Scanner and Windows AI Agent after public visibility and README checks; 12 project cards total. RetailLens excluded (private); OpenAudioShare excluded (404). Exact HTML readback passed. Existing categories, hero and layout preserved. Owner confirmed tested and working on 2026-12-23. No new CI or dependencies. |
| CR-093 | Project portfolio organisation | APPROVED | VERIFIED | Commit 532b9c2 adds category counts (12 total; software 5, engineering 3, automation 3, infrastructure 1), flex card sizing and standardised status labels. Counts derived from current HTML at edit time; update when adding cards. Existing links unchanged and exact source readback passed. Owner confirmed tested and working. No new CI, dependencies or branches. |
| CR-094 | Final website review | APPROVED | PARTIALLY VERIFIED—LIVE CHECK BLOCKED | 2026-12-24: source checks passed for unique IDs, anchors, 12 category counts, JSON-LD parsing, HTTPS resource/link references, noopener on new-tab links, no inline event handlers or forms. IJITEE article and PDF accessible through web retrieval. Live homepage inaccessible via web retrieval and container DNS resolution failed; independent responsive, performance, HTTP headers and full external-link/asset verification remain outstanding. Owner-tested CR-093 baseline retained. CV CR-083 held. No website or CI changes. |
| CR-095 | Restore Sanskrit educational philosophy | APPROVED | IMPLEMENTED—OWNER TEST PENDING | Commit f141bd4 restores both approved Sanskrit shlokas and English summaries below academic qualifications, using lang=sa and existing Bootstrap classes. Exact source readback and isolated-change check passed. Original historical typography not recovered; approved standardised text used. No CI, dependencies or other website changes. |

**Hold queue:** CR-063 — manual animation pause/resume; CR-065 — section navigation history; CR-072 — additional accessibility CI; CR-083 — approved CV upload. CR-013 superseded; CR-022 rejected.

CR-001 implementation: scoped CSS in `assets/css/style.css` only; always-visible underlined labels, minimum 24px target height, visible focus, no decorative clipping or hover-dependent transforms. Dependencies: existing portfolio markup and dark section. Residual risk: physical touch-device and cross-browser coverage pending. Verification reviewer: pending. Rollback: revert this change commit. Local Chromium executable was missing its underlying binary, so local browser verification is unavailable; live deployment verification is required.

CR-001 verification evidence (2026-12-23): commit `b3a85b0`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51274837811), [Pages deployment passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51274836462). Live HTML and CSS byte-for-byte matched repository files; all three original project URLs retained. Browser keyboard/touch and visual checks remain outstanding; retain FIXED—UNVERIFIED. Reviewer: ChatGPT source/deployment review.

CR-002 implementation: remove only About paragraph rewrite from `assets/js/custom.hero.js`, preserving three canonical paragraphs in `index.html`. Node syntax validation and isolated simulated DOM regression reproduce the old rewrite, demonstrate new script does not mutate the first paragraph, and confirm identical other script behavior (hero, social, expertise, contact, nav). No biography rewrite or unrelated behavior change. Residual risk: full-browser visual regression remains pending. Rollback: revert this change commit.

CR-002 verification evidence (2026-12-23): commit `69c4367`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51275421248), [Pages deployment passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51275419257). Live script and HTML byte-for-byte matched expected files; CR-001 CSS hash retained. Isolated simulated DOM assertions passed. Source and deployment verified; real-browser visual check remains pending (FIXED—UNVERIFIED for the complete acceptance gate). Reviewer: ChatGPT source/deployment review.

CR-003 implementation: remove the expertise rewrite block from `assets/js/custom.hero.js` only. All six titles, descriptions, actual icon sources and alt attributes are preserved in unchanged `index.html`; no active expertise footer markup was present. Node syntax check and simulated DOM regression reproduced old inconsistent card ordering, confirmed no mutation of canonical content and identical unrelated hero/social/contact/nav behavior; CR-002 remains intact. Residual risk: full-browser visual and touch checks pending. Rollback: revert this change commit.

CR-003 verification evidence (2026-12-23): commit `dba4d89`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51276008484), [Pages deployment passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51276006215). Live HTML and JS matched committed files byte-for-byte; CR-001 CSS hash unchanged. All 25 referenced local assets and six internal anchors present across 455 tracked files. Simulated DOM regression passed; real-browser visual and touch checks remain outstanding. Reviewer: ChatGPT source/deployment review.

CR-004 implementation: remove only navbar deletion block in `assets/js/custom.hero.js`; no testimonials link exists in current canonical markup. All six existing navigation labels, hrefs, and section IDs preserved. Node syntax and simulated DOM regression reproduce the loss of Capabilities and confirm preservation after change, with unchanged hero/social/contact behavior; CR-002/003 rewrites remain absent. Residual risk: real browser layout/keyboard/touch tests pending. Rollback: revert this change commit.

CR-004 verification evidence (2026-12-23): commit `e19926f`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51276566961), [Pages deployment passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51276564536). Live script and HTML matched committed files byte-for-byte; CR-001 CSS hash retained. All 25 local references and six anchor targets verified. Simulated DOM regression passed (six nav links retained); responsive and keyboard/touch verification pending. Reviewer: ChatGPT source/deployment review.

CR-005 implementation: remove only the `has-loading-screen` body class from `index.html`. Python HTML parsing confirms exactly one attribute removed and all other markup unchanged. All four overlay CSS rules depend on that class, and neither custom script re-adds it. The existing imagesLoaded callback and all CSS/JS files are preserved. This removes the specific blocking overlay, not all other JS-dependent page behavior. Residual risk: real-browser visual and delayed/disabled JavaScript verification outstanding. Rollback: revert this change commit.

CR-005 verification evidence (2026-12-23): commit `7017274`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51277038522), [Pages deployment passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51277034897). Live HTML, CSS and both custom scripts matched expected files byte-for-byte. All 25 asset references and six anchor targets valid; previous corrections retained. Real-browser visual and disabled-JavaScript tests remain outstanding. Reviewer: ChatGPT source/deployment review.

CR-006 implementation: replace only `#F97536` with `#B94316` in the 404 page button background declaration. White text contrast calculated using sRGB relative luminance: 2.754:1 before, 5.416:1 after (AA normal text 4.5:1 threshold). The existing href, focus outline and all other markup/styles are unchanged. Residual risk: broader error-page accessibility/navigation issues unrelated to contrast are not in scope. Rollback: revert this change commit.

CR-006 verification evidence (2026-12-23): commit `45cb991`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51279306799), [Pages deployment passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51279304197). Actual desktop Chrome computed color rgb(255,255,255) on rgb(185,67,22), 5.416:1. Tab focus outline visible; Enter successfully returned to homepage from /404.html. CR-006 narrowly scoped contrast gate VERIFIED; reviewer: ChatGPT, 2026-12-23. Broader error-page accessibility and nested paths remain outside this change. Desktop homepage re-review confirmed all three project labels visible, three About paragraphs, six canonical expertise titles and six navigation labels; computed body overlay content none. Full responsive, touch and disabled-JavaScript testing remains pending for earlier changes.

CR-007 implementation: add `background-color: #f4f4f4` and `isolation: isolate` to the existing `#ts-hero` rule. Isolation is required to keep the existing absolutely positioned photograph layer (z-index -2) within the hero's stacking context above its background; no image, HTML, animation or JS changes. Text color contrast on fallback: name 12.488:1, subtitle 6.778:1. Existing animation can delay title visibility and other colors/overlap remain separate findings. Residual risk: explicit delayed/unavailable-image and responsive behavior need browser verification. Rollback: revert this change commit.

CR-007 verification evidence (2026-12-23): commit `eb86c90`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51281920010), [Pages deployment passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51281917858). Desktop Chrome computed hero background rgb(244,244,244), isolation isolate, photograph URL unchanged, background layer opacity 1; screenshot showed the original photograph and positioned text. Six nav links, three About paragraphs, six expertise cards, three visible project-link transforms and absent overlay rechecked. Image-failure simulation and responsive tests remain pending. Reviewer: ChatGPT source/deployment and desktop browser review.

CR-008 implementation: change only the primary name heading CSS to default opacity 1, transform none and transition none. Remove the now-redundant heading-specific loading-done override. All remaining stylesheet text byte-for-byte unchanged; rotating title, photograph, social and expertise animations remain outside scope. No changes to HTML or JS. Residual risk: real-browser delayed/disabled JavaScript verification pending; full hero readability and subtitle overlap remain separate findings. Rollback: revert this change commit.

CR-008 verification evidence (2026-12-23): commit `942be69`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51283052731), [Pages deployment passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51283050629). Source assertions passed; desktop browser still loaded the obsolete unversioned stylesheet (old heading opacity 0 and 1s transition before loading-done). Exact cause not established; retain FIXED—UNVERIFIED pending CR-009 and delayed/disabled-JS verification. Reviewer: ChatGPT.

CR-009 implementation: append `?v=942be69` to the main stylesheet href in `index.html` only. Version identifies the commit containing the current stylesheet revision; update to the corresponding revision whenever the stylesheet changes. Existing CI strips URL query strings for path checks. No CSS/JS or other HTML changes. Residual risk: stale HTML or intermediary caches may still delay delivery; browser verification and future manual version maintenance required. Rollback: revert this change commit.

CR-009 verification evidence (2026-12-23): commit `ca77629`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51284146552). Live desktop browser loaded versioned CSS, with primary name opacity 1, transform none, transition 0s. Live publication confirmed; separate Pages workflow result not available. CR-009 scoped gate VERIFIED. CR-008 desktop computed style gate passed; disabled/delayed JavaScript tests remain pending. Reviewer: ChatGPT.

CR-010 implementation: add only `#ts-hero h3 { max-width: 28rem; }` to primary stylesheet. Update stylesheet query parameter to `d721aaa71c43` (prefix of exact CSS Git blob hash; avoids circular commit hash dependency). This is a width cap, not a fixed width; copy, font, portrait and rotating titles remain unchanged. Desktop subtitle previously 710px wide at 1363px viewport, visibly overlapping jacket. Residual risk: portrait cropping and mobile layouts may still need separate treatment; verify before marking complete. Rollback: revert this change commit.

CR-010 verification evidence (2026-12-23): commit `efdb7bf`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51287509158). Live desktop browser at 1363×936 loaded stylesheet `d721aaa71c43`; subtitle width 448px (previously 710px), right edge 567px (previously 829px), no horizontal overflow, photograph and earlier corrections retained. Separate Pages workflow result unavailable; mobile verification pending, retain FIXED—UNVERIFIED for full acceptance. Reviewer: ChatGPT.

CR-011 implementation: replace only `#F97536` with `#B94316` in the rotating hero title's inline style. Calculated WCAG sRGB contrast against solid `#f4f4f4` fallback increases from 2.504:1 to 4.924:1; large text threshold 3:1. No change to other accents, CSS, scripts, text or animation. Photograph contrast varies with cropping and needs visual checks; no claim of sitewide conformance. Rollback: revert this change commit.

CR-011 verification evidence (2026-12-23): commit `c8509c0`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51289312045). Live desktop computed title color rgb(185,67,22), font size 56px, fallback rgb(244,244,244), Engineer and Systems Builder rotation observed, all six title strings retained. Original photograph and 448px subtitle preserved. Contrast is 4.924:1 against fallback only; mobile and all photograph crops remain unverified; separate Pages workflow result unavailable. Reviewer: ChatGPT.

CR-012 implementation: remove six `data-animate="ts-fadeInUp"` attributes and five corresponding `data-delay` attributes from the expertise cards only. No CSS or script changes. Existing card markup, headings, descriptions, icons and classes preserved. Baseline CSS sets opacity 0 for [data-animate] and custom.js invokes scrolla in imagesLoaded callback; live browser observed all six card opacities 0 before scrolling. After removal the cards no longer match that hiding selector or animation initialization. Residual risk: disabled-JS browser and responsive verification pending. Rollback: revert this change commit.

CR-012 verification evidence (2026-12-23): commit `e2094d1`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51299427993). Fresh live homepage revision `?v=e2094d1` verified all six card opacities 1, animation-name none, zero animation-specific attributes; desktop 1363px three-column layout, original titles/icons and previous hero corrections retained. Ordinary URL initially served cached HTML. Disabled-JavaScript and mobile browser tests remain pending; separate Pages workflow result unavailable. Reviewer: ChatGPT.

CR-013 owner decision (2026-12-23): HOLD. No implementation authorized; retain original photograph URL, animation, opacity rules and callback dependency unchanged. Revisit after all other changes have been reviewed.

CR-014 implementation: owner prefers animations as part of UI identity; preserve them wherever possible and progressively enhance visible content, respecting reduced motion. Append a scoped expertise-only IntersectionObserver enhancement to `assets/js/custom.hero.js` and matching CSS to `assets/css/style.css`; each card is observed then unobserved after first qualifying intersection. Animation lasts 600ms, stagger 100ms per card, translateY(12px) and opacity .75 to fully visible; CSS applies only for no-preference motion. With JS disabled, unsupported API, or reduced motion, the unmodified card defaults remain visible. Version CSS `8053c63c5dcc` and JS `24cdffbad59b` from their exact blob hashes. Node VM mock assertions passed: six registrations, threshold, no offscreen/low-ratio activation, 0–500ms delay, six unobservations, reduced-motion and unsupported-API paths. Existing hero photo and all original code preserved; CR-013 stays HOLD. Residual risk: actual disabled-JS, reduced-motion and mobile browser tests pending; live browser normal-motion check required. Rollback: revert this change commit.

CR-014 verification evidence (2026-12-23): commit `d5902d8`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51301665603). Fresh live revision verified versioned CSS and JS, six offscreen cards at opacity 1 with no entrance class, six entrance classes after navigating to expertise, animation duration .6s and computed delays 0–.5s, final opacity 1 and original 3-column grid. Node VM tests verified unobserve, reduced-motion and unsupported API. Real reduced-motion, disabled-JS and mobile tests remain pending; Pages workflow result unavailable. Reviewer: ChatGPT.

CR-015 implementation: add exactly one self-referencing canonical link to the HTML head targeting `https://binesheb.github.io/`. Root homepage is the established public URL; no CNAME or sitemap found at checked paths. Google Search Central recommends a self-referencing canonical (https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls). The annotation is a signal, not a guarantee of indexing or rankings. No edits to visual content, CSS, JavaScript, animations, or other metadata. CR-013 remains HOLD. Residual risk: search engine-selected canonical remains external and may take time to update; Search Console access not established. Rollback: revert this change commit.

CR-015 verification evidence (2026-12-23): commit `904de24`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51302350541). Live refreshed homepage revision had exactly one canonical URL, `https://binesheb.github.io/`; unchanged versioned CSS and JS, six navigation links, six expertise cards, three About paragraphs, three project links and original photo path. Search-engine-selected canonical remains outside direct control. Reviewer: ChatGPT; scoped gate VERIFIED.

CR-016 implementation: add only `og:url`, `og:image` and `og:image:alt` metadata adjacent to existing Open Graph tags. Existing hero JPEG inspected from repository base64 bytes: 1989×1168 pixels, 1,019,614 bytes, JPEG, aspect ratio 1.703:1; suitable landscape preview candidate without creating or altering an image. URL matches existing published hero resource. Follow Open Graph specification (https://ogp.me/). No changes to CSS, scripts, visual content, photo, or animation; CR-013 remains HOLD. Residual risk: platform-specific crops, limits, cache and rendering may differ; actual third-party previews are not guaranteed. Rollback: revert this change commit.

CR-016 verification evidence (2026-12-23): commit `1863d68`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51303001037). Live refreshed homepage showed all six Open Graph tags, exact canonical URL, image URL and alt description; screenshot confirmed existing JPEG and unchanged site design. CSS and JS versions retained, six navigation links/cards, three About paragraphs and three project links. Third-party rendering and recaching remain external. Reviewer: ChatGPT.

CR-017 implementation: add only `<link rel="icon" type="image/png" sizes="128x128" href="assets/img/icon.png">` inside HTML head. Reuse existing navigation-brand PNG, inspected repository header confirmed 128×128 pixels, 46,909 bytes; prior live browser confirmed image loaded at native dimensions. Root favicon.ico was not found at checked path. Google favicon guidance: https://developers.google.com/search/docs/appearance/favicon-in-search. No visual content, image asset, CSS or JavaScript change; CR-013 remains HOLD. Residual risk: browser icon caching and search engine appearance/recrawl outside direct control. Rollback: revert this change commit.

CR-017 verification evidence (2026-12-23): commit `8c20f29`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51303517592). Live fresh homepage verified exactly one icon declaration, HTTPS destination, PNG type and sizes 128×128, and the same logo resource loaded with native dimensions 128×128. Canonical, six Open Graph tags, six expertise cards/navigation links, three project links and existing CSS/JS versions retained. Browser chrome caching and search display outside direct control. Reviewer: ChatGPT.

CR-018 implementation: change only the BINESH OS project button href from `https://github.com/binesheb` to `https://github.com/binesheb/binesh-os`. GitHub API confirmed repository public, non-archived, default branch main; README identifies the corresponding modular automation and edge operating platform. Unchanged button text, classes, target, rel, social profile link and other project links. No CSS/JS or animation change; CR-013 remains HOLD. Residual risk: future repo rename or access change; recheck external links periodically. Rollback: revert this change commit.

CR-018 verification evidence (2026-12-23): commit `6520fd6`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51303995784). Source exact one-href change and public destination verified; live root and fresh revision still served the previous href after refreshes. No custom script mutates portfolio links. Retain FIXED—UNVERIFIED until live correction appears. Reviewer: ChatGPT.

CR-019 implementation: append one existing project-link component after the NavIC / GPS Bridge description, target `https://github.com/binesheb/navic-gps-bridge`, with target _blank, rel noopener and existing ts-link-arrow-effect styling. GitHub API confirmed repository public and non-archived; README confirms corresponding ESP32-S3 GNSS bridge. No wording, other links, CSS or script modifications. CR-013 remains HOLD. Residual risk: future repository moves and physical mobile/keyboard browser verification; recheck CR-018 on live deployment. Rollback: revert this change commit.


CR-018 follow-up verification (2026-12-23): fresh desktop homepage at revision bf7a85e displayed the corrected direct repository href; CI evidence above passed. Scoped destination correction VERIFIED; physical touch testing pending. Reviewer: ChatGPT.

CR-019 verification evidence (2026-12-23): commit `bf7a85e`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51304854606). Fresh desktop homepage showed direct NavIC URL, visible label at opacity 1, target _blank, rel noopener, and keyboard Tab focus with solid 2px outline; four project links, six nav links and six expertise cards retained. Physical touch/cross-browser checks pending; separate Pages workflow result unavailable. Reviewer: ChatGPT.

CR-020 implementation: append a single existing-style View project link to the Parking Management card, targeting public non-archived `binesheb/parking-management`. Project README confirms an Android ANPR development baseline; no production release is claimed. Exact source addition only; all other wording, links, CSS and JavaScript retained. CR-013 remains HOLD. Residual risk: repository renames/access changes; mobile and cross-browser tests pending. Rollback: revert this change commit.

CR-020 verification evidence (2026-12-23): commit `7b84811`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51305476152). Fresh desktop homepage confirmed five portfolio links, Parking Management direct URL, visible label opacity 1, target _blank and rel noopener; Tab from LetterVault focused Parking Management with solid 3px outline. Scoped link correction VERIFIED; physical touch/cross-browser coverage remains pending. Reviewer: ChatGPT.

CR-021 implementation: add exactly five descriptive aria-label attributes to existing project links; each starts with the corresponding visible text and adds the project name. All hrefs, targets, rel, classes, visible text, CSS, JavaScript and non-project markup are unchanged. Exact inverse source assertion passed. No changes to CR-013 HOLD. Residual risk: real assistive-technology/device coverage beyond browser accessibility tree remains pending; keep labels aligned when project names change. Rollback: revert this change commit.

CR-021 verification evidence (2026-12-23): commit `2085383`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51306165609). Fresh live desktop accessibility tree confirmed all five unique project names and corresponding direct GitHub destinations; visible labels remain unchanged, opacity 1; six navigation links and six expertise headings retained. Scoped accessible-name gate VERIFIED. Physical device and individual screen-reader testing remain pending. Reviewer: ChatGPT.

CR-022 owner decision (2026-12-23): HOLD. No website modification authorized. Revisit after remaining changes; only this roadmap records the decision.

CR-023 implementation: replace only rotating title H1 wrapper with a div using existing Bootstrap h1 and theme ts-h1 typography utility classes; explicit font weight 400 preserves the former heading rule. The div retains original orange inline color and ts-bubble-border class, all six title strings and exact inner markup. Bootstrap .h1 matches H1 line-height/margins; theme .ts-h1 matches H1 responsive sizes and margins. Animation JS selects classes, not h1 elements. Original name H1, subtitle, CSS, JS and all other markup unchanged. Source inverse assertion passed. Desktop baseline from CR-022 review: 56px font, 67.2px line height and weight 400. Verify visual parity and rotation in browser; residual risk: cross-browser, mobile and assistive-technology checks pending. CR-013 and CR-022 remain HOLD. Rollback: revert change commit.

CR-023 verification evidence (2026-12-23): commit `6b61797`; [site check passed](https://github.com/binesheb/binesheb.github.io/actions/runs/51308909112). Fresh public desktop page accessibility tree showed the name as sole H1 and rotating title as non-heading text; computed hero title font 56px, line-height 67.2px, weight 400, margin-bottom 40px and color rgb(185,67,22) match prior baseline. Multiple active titles observed and screenshot showed visible Photographer title with original portrait. Scoped semantic correction VERIFIED; mobile, full assistive-technology and transition-frame visual checks remain pending. Reviewer: ChatGPT.

CR-024 implementation: promote exactly 20 H4 tags to H3, maintaining text and existing classes, and add h4/ts-h4 typography classes. Exclude ts-h4 elements from the theme H3 typography rules without increasing specificity of ordinary H3 selectors. Extend the three existing card heading hover/transition rules to h3 elements carrying ts-h4; retain the original h4 selectors. Keep all style values, content, JS, main headings and labels unchanged; version stylesheet by blob prefix `9c01ab424663`. Inverse markup and CSS assertions passed. Live desktop baseline at 1363px: all 20 headings 24px font, 28.8px line-height, weight 400, 30px margin-bottom, white; 13 card headings transition .3s/delay .05s, About heading .6s/0s, six capability headings 0s/0s. CR-013 and CR-022 remain HOLD. Residual risk: live delivery and cross-browser/mobile computed styles remain to verify. Rollback: revert this change commit.


CR-071 verification (2026-12-23): original run 51349777761 failed mobile aria-expanded assertion. Fix ffaa217 and cache revision 8598522; [Site check](https://github.com/binesheb/binesheb.github.io/actions/runs/51350666543) passed source and browser jobs. Owner reported manual verification. Independent live deployment inspection and physical device details not recorded. Rollback: revert both implementation commits. CR-063 and CR-065 remain HOLD.


CR-072 implementation: commits 463b5c7 and 254c808; axe-core 4.10.3 installed in runner temporary directory with lifecycle scripts disabled. Four reduced-motion browser states audited; JSON reports in CI logs; serious/critical findings fail the gate. Manual accessibility and normal-motion visual checks remain necessary. CI evidence pending. Rollback: revert both implementation commits. Holds unchanged.


### Visual compliance tracker

| ID | Finding | Status | Implementation and verification |
|---|---|---|---|
| VC-001 | Inconsistent content card treatment | VERIFIED | CSS 6e1ea24 and HTML 35cd4e2 apply shared site-card to 34 cards; 1px white 22% border, 8px radius, 1.5rem padding desktop and 1rem mobile, existing grid and alignment retained. Exact source readback, unchanged text and links verified. Owner confirmed tested and working; independent visual test outstanding. No CI or dependencies. |
| VC-002 | Excessive spacing risk | VERIFIED | CSS ce2d1dc and HTML 17d92bf refine section padding to clamp(2.5rem,4vw,4rem), heading gap to clamp(1.5rem,3vw,2.5rem), remove legacy expertise bottom padding and About padding override; add 1.5rem expertise row gap. Exact source readback, unchanged text and hero verified. Owner confirmed tested and working; independent visual check outstanding. No CI. |
| VC-003 | Heading overrides | VERIFIED | CSS 652028e and HTML 15e0c27 standardise main content heading sizes, body and supporting text, line heights and Sanskrit system font fallbacks; hero, navigation and footer excluded. Exact source readback passed; HTML changed only stylesheet cache version. Owner confirmed tested and working; independent rendering check outstanding. No CI or dependencies. |
| VC-004 | Education column balance | VERIFIED | Latest owner approval supersedes rejection. HTML 0ec3745 uses two responsive columns, shared cards for education and entrepreneurship, and full-width philosophy with two Sanskrit quotations in accent colour. Exact source readback passed; text preserved and publication links retained. Owner confirmed tested and working; independent visual check outstanding. No CI. |
| VC-005 | Animation inconsistency | VERIFIED | CSS 619db7c and HTML 5cb64ed remove legacy content hover translation, add 200ms actionable card border feedback for fine-pointer hover and focus-within, and reduced-motion content transition rules. Hero and expertise entrance animations retained. Exact source readback passed; HTML only cache version changed. Older browsers without :has retain link feedback and focus-within. Owner confirmed tested and working; independent interaction test outstanding. No CI. |


**Final visual compliance review:** All VC-001–005 owner accepted. Source checks: 37 shared cards, two Sanskrit quotations, no duplicate IDs or missing internal anchors, responsive spacing and typography rules present, legacy hover translation removed, hero rotation markup retained, stylesheet cache vc005. Independent rendered screenshots, computed contrast and viewport testing remain outstanding; no new CI. Stable owner-accepted visual baseline.


### CR-096 — Historical content recovery (review only)
Status: PARTIALLY REVIEWED — RESTORATION APPROVAL PENDING. Enumerated 122 index.html commits across two API pages; inspected selected historical snapshots, not every revision. Evidence: b0613ab (2021 Day-0 philosophy and titles), 6dfe0c0 (2022 academics and Sanskrit), c8ab642 (2023 academics), cc05875 (2026 Foundations, original tagline and titles). Candidates: original philosophy heading, fuller Sanskrit meanings (retain corrected Sanskrit), secondary education subject to owner confirmation, Day-0 philosophy, historical titles and professional statements, three earlier competency descriptions. Do not restore old private contact details, template placeholders, unverified testimonials or obsolete metrics. Preserve approved visual baseline. No website changes pending explicit restoration approval.

**CR-096 implementation:** VERIFIED. Owner confirmed tested and working. Owner explicitly approved HR-010–022. Commit b48c163 restores historical heading, fuller meanings, secondary qualifications, Day-0 statement, five additional rotating titles (existing six retained), January 2026 tagline, About statement and three competency descriptions. Corrected Sanskrit unchanged; existing links unchanged; exact HTML readback passed. Existing card styles and layout retained; no CSS/JS/CI changes. Live long-title wrapping and visual acceptance pending. Historical audit remains sampled rather than exhaustive.


### CR-097 — Content consolidation
Status: VERIFIED — owner confirmed tested and working. Approved four editorial changes to Expertise, About Me opening, Capabilities and Contact introductions. Commit 42ef352; exact HTML readback and identical markup verified. All other content, links, CSS, JS and CI unchanged. CR-096 restored content retained. Owner visual acceptance pending.


### CR-097A — Dynamic hero title box
Status: VERIFIED — owner confirmed tested and working. Removed responsive auto width/height override and overlapping grid; independently measure active title with column-width cap, wrapping and remeasure after rotation initialization. CSS 9fe1d3f, JS 996008d, HTML cache fe4b5c7. Exact source readback passed for all three. Existing 11 titles, timing, border animation and reduced-motion fallback retained. Independent browser testing of resize, wrapping and transitions pending. No CI additions.


### CR-099 — Personal identity
Status: VERIFIED — owner confirmed tested and working. PI-001 Beyond Engineering added within About; PI-002 reviewed logo usage (same icon asset in navigation, footer and favicon; consistent alt text, existing portrait social metadata retained); PI-003 historical footer statement restored; PI-004 existing GitHub and Instagram links contextualised, no unconfirmed profiles added. Commit 963a940; exact HTML readback, hero and href sequence unchanged. No CSS, JS or CI changes. External profile activity and rendered appearance not independently verified. PI-005 deferred to CR-102.


### CR-100 — Final baseline acceptance
Status: VERIFIED — OWNER FINAL BASELINE ACCEPTED. Approved visual design frozen; future changes require explicit approval. Existing independent verification gaps and holds remain. CR-099 owner acceptance recorded in eaefa53. Baseline index blob 43a561b1cdfa250cf7b83c922685fd1f7747bbbf: unique IDs, internal anchors, all 11 rotating titles, image dimensions/alt attributes, and new-tab noopener checks passed. CR-097/097A/098/099 owner accepted. Existing holds CR-063, CR-065, CR-072, CR-083 remain; CR-094 independent live checks remain outstanding. No website or CI changes. Final owner acceptance is not independent browser, accessibility, performance or security certification. Future enhancements CR-101 onward separate from baseline.


### CR-101 — Project case studies
Status: VERIFIED — owner confirmed tested and working. Twelve static project pages under projects/<slug>/index.html, linked from existing cards (c295ccb). All twelve files confirmed present on main; homepage exact readback and twelve links verified. Ten case studies based on current repository README documentation with source blob references; HR/payroll and infrastructure based on owner-approved portfolio only. No independent runtime claims. Existing CSS, JS, hero and CI unchanged. Live layout and navigation verification pending. Creation batch exceeded tool-call limit after files were created; subsequent readback confirmed all twelve present.


### CR-102 — Personal photography showcase
Status: HOLD — owner deferred photo population; framework implemented, asset and browser gates pending. Owner approved PH-001–010 and Instagram @bnsh.studio as source. Direct profile retrieval failed; no original photographs or verified captions available. Do not publish placeholders or unverified images. Obtain owner-exported original photographs, remove sensitive metadata, optimise, add accessible responsive gallery, category filters and full-screen viewer, then link from Beyond Engineering. Preserve frozen baseline and existing CI. No public site changes until assets available.

CR-102 framework: five files under photography/ created and read back; JavaScript syntax and empty manifest verified. Native dialog, category filtering, lazy thumbnails, optional metadata and copyright implemented. Empty collection message only; no placeholder photographs. Metadata removal is documented ingestion requirement, not yet performed. Homepage link deferred until approved images and browser checks. Existing website CSS/JS and CI unchanged.


### CR-103 — Research and innovation timeline
Status: OWNER TEST PASSED — timeline accepted; dedicated research page and explicit link remain unimplemented relative to approved RT-001/009. Existing inline timeline retained pending scope confirmation. Owner approved RT-001–010; added six chronological milestones within Education & Research before Educational Philosophy, using existing responsive grid and site cards. Dates from previously owner-approved biography and existing research records; M.E. date year only, patent grant/status not claimed, ongoing research confidential. Existing research references retained. Index commit c568b35; exact readback, no duplicate IDs, removing new block restores prior HTML exactly. No CSS, JS or CI changes. Individual RT-001–010 definitions not available in current record; no item-by-item verification claimed. Live rendering pending owner test.


### CR-104 — Dynamic GitHub project metadata
Status: OWNER ACCEPTED — all seven browser acceptance checks passed per owner; independent cache and failure-path testing remains outstanding. GH-001–012 approved. Added isolated assets/js/github-projects.js (805dcc1), public unauthenticated API, stars/forks, latest stable release, repository updated date, archived indication, 24-hour localStorage cache, stale fallback, rate-limit cooldown and viewport-triggered loading. Static content remains on failure; no credentials, new CI or dependencies. Homepage ten metadata nodes (02d56d6) and ten case study pages each one node verified by readback. Initial batch tool limit interrupted final page; resumed and verified Windows AI Agent (9b4831c). Syntax checked; browser/API/cache behavior not independently tested. Public API requests disclose visitor IP to GitHub; latest endpoint excludes prereleases. Existing CSS unchanged; metadata may increase card height.


### CR-105 — Quality audit (2026-12-24)
Status: PARTIAL SOURCE AUDIT — live measurement blocked by DNS resolution in audit runtime. Owner approved QA-001–016, audit first, no CI or visual changes. Homepage blob f63ffd95c5099b28f8c647d6a2bb746410e7b59c: zero duplicate IDs/missing fragment targets, 9/9 img alt and dimensions, 7/7 external scripts deferred, canonical/social/JSON-LD present, hero preload, no unsafe target blank links. Source checks are not WCAG certification or measured performance. QA-001–006, 011, 013–014 live/manual checks pending; QA-007–010 and 012 partial source checks; QA-015 tracker below; QA-016 no website edits. Owner CR-104 acceptance is not independent failure-path evidence.

| ID | Severity | Evidence | Remediation / acceptance | Status |
|---|---|---|---|---|
| QA105-01 | Medium | github-projects.js reveals hidden metadata after async fetch; potential layout shift | Measure CLS on cold cache; if above 0.1, approve layout reservation or alternative placement; repeat mobile/desktop test | OPEN, impact unmeasured |
| QA105-02 | Medium | AbortSignal.timeout called without feature detection | Test supported browsers; propose AbortController fallback if required; simulate timeout and confirm static fallback | OPEN |
| QA105-03 | Medium | GitHub API calls may run concurrently; fixed one-hour cooldown only after 403/429; no Retry-After handling | Mock rate limit, timeout, offline and stale cache; consider bounded concurrency and response-aware cooldown; verify no repeated requests during cooldown | OPEN |
| QA105-04 | Medium | Live DNS lookup failed; no Lighthouse or header evidence | Obtain desktop/mobile Lighthouse reports and response headers; record LCP, CLS, FCP, TTFB and INP field data if available; no invented scores | BLOCKED |
| QA105-05 | Medium | WCAG keyboard/contrast/browser checks not executed | Manual keyboard and contrast checks plus automated accessibility scan; record findings, not certification | OPEN |
| QA105-06 | Low | Gallery back link /#about-me and asset links need cross-page verification | Check all local and external links and asset sizes; confirm no broken routes | OPEN |

Owner not assigned; reviewer automated source review 2026-12-24. Dependencies: reachable deployed site, browser measurements, owner approval for fixes. Residual risk: runtime accessibility, layout, security headers and performance unmeasured. No website/CI changes. Targets Lighthouse >=90 each category, LCP <=2.5s, CLS <=0.1, INP <=200ms (field p75), FCP <=1.8s, TTFB <=800ms. No release quality certification.


### Future review — NAV-OVERLAY-001: Fixed navbar and section visibility
Status: HOLD — retained for future owner review (2026-12-24). Current stylesheet uses --section-scroll-offset with 6.5rem fallback (104px at 16px root) in padding-top, padding-bottom and scroll-padding-top. Review whether fixed navbar obscures section headings/content during navigation and scrolling on desktop, tablet and mobile; assess excess spacing and whether offset should adapt dynamically to actual navbar height. Acceptance: headings remain visible, no unwanted spacing or overlap, existing navigation and frozen visual baseline preserved. Original CR number not established. Do not modify behavior without owner approval. No website or CI changes.

### QA105-05 — text-contrast regression repair, 2026-12-28

Failed exact code baseline `d05fb74141474af0fac9f93444dedf52be742659` [Site check 51770680800](https://github.com/binesheb/binesheb.github.io/actions/runs/51770680800) produced axe color-contrast violations for desktop, mobile and expanded mobile. Legacy paragraph opacity .5 blended existing foreground tokens into light backgrounds (reported ratios 2.04–2.95); scroll-linked title animation also fades readable content. Proposed focused fix restores opaque content/footer paragraphs and removes the title animation's opacity fade while retaining translation, layout, navigation and palette. Cache-busting token refreshed across homepage and project pages. Computed token contrast: muted #686868 ≥5.24:1, ink #292d38 ≥12.94:1 and action #b9470c ≥4.98:1 against observed white/light backgrounds. Browser smoke on the exact branch and owner visual review remain required; no live deployment claimed. Existing navbar hold remains unchanged. No accessibility certification claimed.
