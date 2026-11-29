# Aaron Tabi: knowledge for the "See if we're a fit" assistant

Last reviewed: 29 November 2026.

This file is public. Everything in it may be shown to any visitor. It never names Aaron's employer's clients or colleagues and contains no internal financial figures. Every entry carries a status and an "as of" date; when two facts conflict, the newer one wins.

Status labels:
- **Shipped**: built and in regular use.
- **Pilot**: running on real data in a controlled rollout.
- **Early results**: built and measured on a small sample; not yet a general result.
- **In progress**: being built now.
- **Explored**: researched or prototyped, not built for production.
- **Past**: finished or no longer in use.

---

## 1. Who Aaron is

- **Name:** Aaron Adomako Tabi (goes by Aaron Tabi).
- **Based in:** Accra, Ghana (GMT, no daylight saving). Works remotely, including with UK and US teams.
- **Current role:** Growth & Automation at Augmentum Media, a UK-based influencer marketing agency, since January 2025. Joined in December 2023 as Operations Specialist.
- **Also:** runs Pantheon Advertising (pantheonadvertising.com), his own B2B outbound and automation consultancy.
- **Education:** B.Sc. in Information Technology, Valley View University, Accra (2020).
- **Website:** aarontabi.com. LinkedIn: linkedin.com/in/aarontabi.

**How he describes his work:** He designs and builds AI-powered business and growth systems that replace fragmented manual processes with software, data infrastructure and automation. His method is to understand the business, find the constraint, and build a better system around it.

**What actually sets him apart:** He combines three things that usually sit with different people: running an operation (he leads a team and owns delivery), building the software it runs on (internal apps, databases, integrations), and the growth side (prospect data, outbound, attribution). His strongest evidence is shipped systems with measured results, not credentials.

**How he builds software:** He builds with AI coding tools (Claude Code and Codex) as core infrastructure. He writes the requirements, designs the architecture and data model, directs and reviews the implementation, tests it and ships it. He does not claim to hand-write every line. He uses GitHub for source control and deploys to Vercel, Supabase, Railway, Render and Cloudflare.

**Questions this answers:** Who is Aaron? Where is he based? What does he do? What time zone? Is he an engineer or an operator? Does he code?

---

## 2. Career timeline

| Period | Role | Focus |
|---|---|---|
| Jan 2025 – now | Growth & Automation, Augmentum Media | Internal software, AI systems, data, outbound infrastructure; leads the creator discovery team |
| Dec 2023 – Dec 2024 | Operations Specialist, Augmentum Media | Campaign operations, spreadsheet-based operational systems, Zapier/Python/Apps Script automations across 8–10 concurrent campaigns |
| Aug 2022 – Jun 2024 | E-commerce Specialist, No Guilt Bakes (London, remote) | Klaviyo email marketing for a 4,000+ contact list, segmented flows, conversion testing with Google Analytics and Microsoft Clarity, SEO content reaching 5,000+ monthly organic visitors, Amazon listing work |
| Ongoing | Founder, Pantheon Advertising | B2B outbound across cold email and LinkedIn, automation builds for clients |

**How his role has grown:** operations specialist (running workflows) → automation engineer (replacing repetitive work with scripts and integrations) → business systems and AI engineer (internal apps, databases, AI qualification) → technical systems owner and team lead (owning interconnected systems, redesigning a department). These are stages, not official titles.

**Questions this answers:** How long has he been at Augmentum? What did he do before? Has he worked in e-commerce? Has he worked with UK companies?

---

## 3. Roles he fits

| Role | Fit | Why |
|---|---|---|
| GTM engineer / growth engineer | Strong | Prospect sourcing, enrichment, qualification, outbound infrastructure at scale, reply routing, AI personalisation, account-based outreach |
| AI automation engineer | Strong | AI applications in production, Claude/OpenAI/Gemini APIs, agent workflows, human-in-the-loop design, measured results |
| Business systems engineer / internal tools | Strong | Database-backed internal apps, data modelling, identity resolution, integrations across departments |
| Technical operations / AI transformation lead | Strong | Leads a team, redesigned a department, built metrics and capacity systems, trained non-technical staff on AI |
| RevOps engineer | Good | Pipeline architecture, data routing, attribution, integrations. Less depth in HubSpot or Salesforce administration specifically. |
| Solutions engineer / technical consultant | Good | Requirements discovery, client-facing demos, implementation |
| Data engineer | Partial | Strong practical ingestion, enrichment and reconciliation; less formal data-warehouse depth |
| ML engineer | Partial | Applied model evaluation and qualification; not deep statistical modelling or training large models |
| Senior software engineer (conventional) | Partial | Ships real applications, but builds AI-assisted rather than from a traditional CS engineering background |

When asked about fit for a role, the assistant should be honest about "Partial" areas rather than overselling.

---

## 4. Skills and tools

- **Languages:** Python, TypeScript, JavaScript, SQL, Google Apps Script, HTML/CSS.
- **Application development:** Next.js, FastAPI, SQLAlchemy, Chrome extensions (Manifest V3).
- **Databases:** PostgreSQL, Supabase (row-level security, RPCs, migrations), relational modelling, entity and identity resolution.
- **Infrastructure:** Vercel, Supabase, Railway, Render, Cloudflare R2, GitHub, DNS, Google Workspace administration.
- **Integrations:** REST APIs, webhooks, API authentication, data synchronisation, Gmail API.
- **Automation:** Make, Zapier, Apps Script, Python scripts, scheduled jobs.
- **AI:** Claude Code, Codex, Claude Skills, Anthropic API (including vision and tool use), OpenAI API, Gemini (image and video analysis), Whisper (transcription), voice AI (Retell). Agent orchestration, multimodal analysis, human-in-the-loop design, evaluation.
- **Data work:** ingestion, transformation, enrichment waterfalls, deduplication, caching, validation, reconciliation, idempotent pipelines.
- **Data acquisition:** Apify, Modash API, custom Python scrapers, website contact extraction.
- **GTM tools:** Clay, Instantly, MillionVerifier, Gmail, Modash, LinkedIn outreach.
- **Outbound infrastructure:** domain purchasing, mailbox provisioning, SPF/DKIM/DMARC, warm-up, sending limits, deliverability troubleshooting.
- **CRM and sales tools:** Salesforce (built an extension that reads and files Salesforce records), GoHighLevel. Not a certified Salesforce or HubSpot administrator.
- **Affiliate and social data:** Superfiliate, Social Snowball, Levanta, Refunnel, CreatorIQ, Archive.
- **E-commerce:** Shopify, Matrixify, Klaviyo.
- **Analytics and BI:** KPI dashboards, attribution, cohort analysis, utilisation and capacity reporting, Google Analytics, Microsoft Clarity, Umami.
- **Operations tools:** Toggl, Asana, Slack, Fathom, Google Workspace, Notion.
- **People:** requirements gathering, team leadership, resource allocation, training, stakeholder management.

This is a list of tools he has used in real work, not a claim of expert depth in every one.

**Questions this answers:** Does he know Python / SQL / TypeScript? Has he used Clay / Instantly / Salesforce / HubSpot / Shopify / Supabase? Can he work with APIs?

---

## 5. Projects and experience

### 5.1 Creator Discovery Platform (ADP)
- **Status:** Shipped. As of November 2026.
- **Case study:** aarontabi.com/creator-discovery-platform.html
- **Problem:** Finding, vetting and delivering creators for client campaigns ran on fragmented Google Sheets. Work was duplicated, the same data was bought repeatedly, and nobody could see capacity.
- **What he did:** Led requirements, architecture and AI-assisted development of a full-stack operations platform (Next.js, Supabase Postgres, Vercel). One app and one database for discovery, peer vetting, campaign-manager requests and delivery. An AI "apportioner" assigns work: an LLM proposes who should take what, deterministic capacity maths enforces the limits, and a human approves with one click. Every action is a timestamped event, so each team member's speed, trust and niche fit are calculated live from their work and feed the next assignment.
- **Details:** Three roles (admin, discovery member, campaign manager). Deduplication built into the data model, so two people can't deliver the same creator to the same client. Email enrichment inside the workflow. Historical creator records so nothing is rediscovered. Trust scoring from peer vetting, QA sweeps and appeal rechecks. A 4-week demand-versus-capacity forecast with early warnings. Row-level security on every table, all writes through audited database functions, 160+ migrations. About 169,000 creators imported on day one across 18 clients.
- **Results:** 250,000+ campaign deliveries processed in 139 days. Supports an operation handling 70,000+ creator profiles a month.
- **Questions this answers:** Has he built an internal tool / web app / full-stack app? Has he used AI to assign or route work? Has he built a CRM-like system? Has he replaced spreadsheets with software? Has he done database design?

### 5.2 Argus: content intelligence and reporting
- **Status:** Shipped. As of November 2026.
- **Case study:** aarontabi.com/argus.html
- **Problem:** Content reporting across 18+ campaigns ran on Google Drive, spreadsheet formulas and automation scenarios. Numbers were inconsistent and teams stopped trusting them.
- **What he did:** Audited the reporting setup, then built a system (TypeScript, PostgreSQL, Cloudflare R2, Apify) that collects, identifies, checks, files and delivers creator content for 26 brands. It identifies files by their contents, tracks creators in an indexed database and sends only genuinely uncertain files to a person. Added validation, historical reconciliation, and links between creators, content and campaigns. Designed (not yet fully shipped) a paid-campaign module covering onboarding, deliverables, offers, affiliate codes and payouts.
- **Results:** One person's daily content work fell from about 4.5 hours to 1.5 hours. About 98% of files need no per-file human action.
- **Questions this answers:** Has he built reporting systems? Data pipelines? Has he fixed data people didn't trust? Has he worked with file storage or media?

### 5.3 Spine: shared identity layer
- **Status:** Pilot (controlled production rollout). As of November 2026.
- **Problem:** Four internal apps (discovery, AI vetting, content reporting, affiliate data) each kept their own records of the same creators. The same person could exist four times, and attribution broke when someone changed their username.
- **What he did:** Designed a shared identity layer that separates a platform account (an Instagram or TikTok handle) from the person behind it. Accounts are linked to a person only with evidence of ownership; confirmed and unconfirmed links are kept apart so two different people are never merged. Every app checks Spine before creating a record and reuses what exists. Affiliate links are scoped per client so data never crosses between clients. Ran PostgreSQL integration tests and a controlled rollout on live records.
- **Results:** In the initial rollout, 24 accounts were linked automatically, 41 content pieces and 1,083 affiliate conversions were reconciled for a pilot creator, and replaying ingestion produced no duplicate records.
- **Questions this answers:** Has he done identity resolution / entity matching / master data management? Has he dealt with duplicates? Has he built idempotent pipelines? Has he integrated several apps on one data model? Has he done data governance?

### 5.4 Creator qualification model
- **Status:** Early results. As of November 2026.
- **Problem:** Most sourced creators were rejected at final review, so most vetting effort was wasted.
- **What he did:** Defined the success metric before building: the campaign manager's acceptance rate. Assembled training signal from historical human accept/reject decisions across apps and spreadsheets, plus hand-picked seed profiles per campaign. Designed shadow-mode scoring (scores are recorded but don't affect production) and staged rollout, with universal safety rules and campaign-specific restrictions. Evaluating open-source vision models and video-native analysis.
- **Results:** On the first campaign brief tested, the model's top 25% of candidates were accepted 31% of the time against an 11% baseline: 2.8× the rate, +20 percentage points. This is one brief so far, not a general result. Next step is repeating it across campaigns and tying qualification to campaign outcomes.
- **Questions this answers:** Has he done machine learning? Model evaluation? A/B or shadow testing? Lead scoring? Has he measured AI against a baseline?

### 5.5 Atlas: AI-powered creator discovery and vetting
- **Status:** Shipped; he continues to improve it. As of November 2026.
- **What he did:** Atlas was first built with other team members; Aaron's contribution is architecture, development, testing, integration and improvement, not sole authorship. He mapped manual discovery into software, worked with the Modash Discover API (including its filtering limits and pricing), and built campaign-specific qualification. Used Gemini to analyse creator images and video, with sampling limits to control AI costs, and investigated Whisper for transcription. Reviewed the AI vetting code, found cases where AI approved or skipped profiles a human would not, and designed calibration and feedback loops using human-approved and rejected creators. Connected Atlas to Spine.
- **Questions this answers:** Has he used multimodal AI / vision models? Has he built AI agents for research or qualification? Has he controlled AI costs? Has he designed human-in-the-loop review?

### 5.6 Email enrichment pipeline
- **Status:** Shipped (about 90% complete, in active use). As of November 2026.
- **Problem:** The team relied on a third-party enrichment tool costing about $2,000 a month and kept buying the same data again.
- **What he did:** Built a profiles database fed passively by every discovery run, with a cost-ordered waterfall: check owned data, scrape the profile, scrape the creator's linked website, try a secondary scraper, and pay a data provider only as a last resort. Integrated Apify, Modash, Clay and email verification (MillionVerifier), with caching and deduplication. Built a custom Python Instagram scraper. Documented the process and trained non-technical colleagues to use it.
- **Results:** Follower-data coverage rose from 63.3% to 71.4% after a provider refresh. Sized for 30,000–40,000 email lookups a month. Cut reliance on the ~$2,000/month tool.
- **Questions this answers:** Has he built an enrichment waterfall? Used Clay? Reduced SaaS or data costs? Done lead enrichment? Built-versus-buy decisions?

### 5.7 Multi-client outbound email infrastructure
- **Status:** Shipped and growing. As of November 2026.
- **What he does:** Owns the sending infrastructure behind outbound for dozens of client accounts: buying and configuring domains, provisioning Google Workspace mailboxes, SPF/DKIM/DMARC, connecting to Instantly, warm-up, sending limits and windows, and per-campaign mailbox allocation using tags. Handles failures: authentication errors, disabled warm-ups, domain renewals (added auto-renewal safeguards after an expired domain took a campaign offline). Diagnosed a campaign projected to take ten days to reach 248 recipients and fixed the throughput bottleneck. Wrote the provisioning SOP and designed an AI-assisted provisioning workflow with human approval checkpoints. Researched (Explored, not built) running proprietary email infrastructure to reduce vendor dependency.
- **Scale:** About 770 active mailboxes, 390 domains and 37 client workspaces. About 1,250 mailboxes provisioned over time; grows by roughly 100 mailboxes a month as four to five new clients onboard.
- **Questions this answers:** Does he know email deliverability? Cold email infrastructure? DNS / SPF / DKIM / DMARC? Instantly? Google Workspace admin? Has he run outbound at scale?

### 5.8 Outbound reply routing
- **Status:** Shipped. As of November 2026.
- **What he did:** Integrated Instantly and Gmail so every reply is captured with its campaign, thread and message IDs, matched to the right prospect record across systems, classified as a new opt-in or a returning contact, and routed to the right next step. AI extracts shipping addresses from free-text replies and passes them to fulfilment. This is the same shape of work as inbound lead routing and CRM sync in B2B.
- **Questions this answers:** Has he done lead routing? CRM sync? Inbound processing? Gmail API? Has he connected outbound tools to a database?

### 5.9 Discovery department leadership
- **Status:** Ongoing. As of November 2026.
- **What he does:** Leads a distributed team of 7 that sources and vets creators for 20+ live client campaigns (about 70,000 profiles a month), with a mandate to automate much of the work. Started with structured handover interviews and a full process audit, documented knowledge that only lived in people's heads, and mapped the operation from campaign brief to qualified creator delivered. Set up central tracking with task-level ownership, assigns work by campaign complexity and individual strength, extended planning from two-week cycles to multi-month visibility, standardised daily progress reporting, and runs one-to-ones and skills-gap reviews. Separated work suited to automation from work that needs human judgment. The Creator Discovery Platform came out of this redesign.
- **Questions this answers:** Has he managed people? Led a team? Remote or distributed teams? Run a department? Done resource planning or capacity management? Process redesign? Change management?

### 5.10 Getting a non-technical team building with AI
- **Status:** Ongoing. As of November 2026.
- **What he did:** Introduced Claude Code to colleagues who don't code and taught them structured AI workspaces: project context files, persistent instructions, reusable skills that ask clarifying questions before running. For the marketing team's account-based outreach to target brands, turned their research and outreach instructions into reusable workflows and demonstrated six parallel agents researching six brands and building a personalised landing page for each at once; handed the workflow over for the team to run and improve. Ran company-wide workshops on the spreadsheet systems and time-tracking. Reviews AI model choice and cost for company-wide use.
- **Questions this answers:** Has he trained people on AI? Led AI adoption? Change management? Account-based marketing (ABM)? Agentic workflows? Parallel agents?

### 5.11 Operations metrics dashboard
- **Status:** Shipped; some metric definitions (churn, lifetime value, satisfaction, gross margin) were still being validated. As of mid-2026.
- **What he did:** Built a live dashboard and monthly reporting inputs for leadership covering revenue per client and per team member, gross margin from time-tracking hours, capacity and utilisation, client lifetime value, churn events (separating real churn from projects ending normally), upsells and expansions, team-level performance and delivery against targets. Worked with leadership to agree metric definitions. Specific company figures are confidential.
- **Questions this answers:** Has he built BI dashboards? KPIs? Worked with leadership? Financial or margin analysis? Churn analysis?

### 5.12 Capacity and utilisation tracking
- **Status:** Shipped. As of mid-2026.
- **What he did:** Built a weekly workflow (with Claude Code) that pulls Toggl time-tracking data and compares projected against actual hours per person and per campaign, flags over- and under-capacity, adjusts for holidays and part-time staff, and hides variances already explained so review time goes only to those needing a person. Designed the company's time-tracking conventions (project taxonomy, naming, rules for fragmented tasks) so time data could support capacity and profitability analysis. Also worked on client-level profitability analysis from time-tracking data.
- **Questions this answers:** Has he done capacity planning? Workforce analytics? Time tracking? Profitability analysis?

### 5.13 Pulse: campaign performance tracking
- **Status:** Shipped. As of 2026.
- **What he did:** Designed and deployed a campaign-performance app (Next.js, TypeScript, Supabase, Vercel) with weekly KPI targets, automatic status calculations, historical corrections and audit logs, replacing parts of spreadsheet-based monitoring.
- **Questions this answers:** Has he built KPI tracking? Audit logs? Next.js apps?

### 5.14 Pantheon Platform: outbound data warehouse
- **Status:** Shipped (for his own consultancy). As of May 2026.
- **What he did:** Built a marketing data warehouse and API (FastAPI, SQLAlchemy, Postgres on Supabase, deployed on Render) with a bronze/gold design: raw webhook and scrape data lands in append-only tables, idempotent normalisers turn it into clean tables every 5 minutes, and a read API serves it. Treats outbound as experiments (audience × offer × message × channel, measured on reply rate) so campaigns are killed or scaled on evidence. Windowed deduplication absorbs duplicate reply events. Unifies cold email, LinkedIn and 620 Upwork proposals in one funnel.
- **Questions this answers:** Has he built a data warehouse? FastAPI? Webhook ingestion? Medallion / bronze-silver-gold architecture? Outbound experimentation? Attribution?

### 5.15 Cold email engine
- **Status:** Shipped (for his own consultancy). As of May 2026.
- **What he did:** A 7-stage pipeline: scrape leads to a niche spec, verify deliverability, tidy names into casual form (Claude Haiku), write a one-sentence personalised opener per prospect (Claude Sonnet), skip low-signal leads instead of sending a generic opener, upload to the sending tool as drafts, and link every campaign back to the data platform. Recovers new contacts from "this person has left the firm" auto-replies.
- **Results:** About $0.003 per personalised lead.
- **Questions this answers:** Has he done AI personalisation? Cold email? Lead generation? Cost per lead?

### 5.16 Salesforce lead capture extension
- **Status:** Shipped; productised for a paying client. As of June 2026.
- **What he did:** A Chrome extension that captures a CRM record on screen, sends it to Claude vision with a forced tool call for guaranteed-structure output, and writes it to Google Sheets. First version built in about 30 minutes against a two-week deadline. Later turned into a paid product: a queue runner that works through a list of Salesforce records on its own, opening each, assigning it, capturing about 15 fields across lazy-loaded sections, and logging a contact note, with human-like pacing.
- **Questions this answers:** Has he worked with Salesforce? Built browser extensions? Used vision models for data extraction? Built something fast?

### 5.17 AI dispatch system (client project)
- **Status:** Past. Built to about 95%, then paused when the client cancelled for external reasons.
- **What he did:** End-to-end operations automation for a roll-off dumpster rental company with about 300 active rentals and no human dispatcher: a voice-AI receptionist (Retell) booking jobs 24/7, GPS geofencing (Samsara) as the source of truth for field events, a daily route optimiser (Google Maps) texting drivers their runs, and automated tiered invoicing and payment reminders (Make, GoHighLevel).
- **Questions this answers:** Has he built voice AI? Field-service or logistics automation? Worked with small businesses outside marketing?

### 5.18 Matrixify / Shopify order automation
- **Status:** Shipped and rolled out across several Shopify clients. As of 2026.
- **What he did:** Introduced Matrixify for bulk Shopify order creation, presented and demonstrated it live to a client, built spreadsheet-to-Shopify transformations with SKU mapping and multi-product grouping, wrote validation checklists and small-batch testing procedures, and trained campaign staff. Built an AI cleaning skill that fixes the validation errors that break bulk imports (missing cities, country codes, malformed addresses) and logs order names to catch duplicate shipments.
- **Results:** Took a real historical batch (91 completed, 37 failed, 12 warnings) to zero errors in testing.
- **Questions this answers:** Has he worked with Shopify? E-commerce operations? Fulfilment? Client-facing demos?

### 5.19 Shipping and fulfilment automation
- **Status:** Shipped. As of 2026.
- **What he did:** Automated extraction of shipping details from email replies with AI address parsing, consolidated four separate shipping data sources into one master workflow (about 1,900 records at the time), added product and SKU lookups, separated new shipments from affiliate restocks, and added validation for missing details. Synchronisation went from every 120 minutes to every 45.

### 5.20 Content tracking and ingestion
- **Status:** Shipped (later largely replaced by Argus).
- **What he did:** A scheduled overnight pipeline that takes content files from several platforms, extracts and normalises the creator handle from each filename, matches it to a master list and files it in the right folder, with monthly reporting on video versus image content and unique creators.

### 5.21 AI video compliance checks
- **Status:** Shipped for one campaign; a fuller brief-checking system was Explored, not built.
- **What he did:** A Python tool that processes batches of creator videos, filters non-video files, checks duration, detects whether a face appears on camera and outputs a compliance report, run monthly for a campaign with about 700 affiliates. Investigated Gemini-based transcription for checking content against written briefs.

### 5.22 Client reporting deck generator
- **Status:** Shipped.
- **What he did:** A reusable Claude skill that builds on-brand client reporting decks from source data in one command. Also built reporting demos and reusable reporting back-ends for clients (niche performance, content growth, content mix).

### 5.23 Spreadsheet operating systems (2023–2024)
- **Status:** Past (much of it since replaced by the web apps above).
- **What he did:** Before moving the business onto web apps, built and maintained interconnected Google Sheets that worked as operational software: live cross-workbook sync, automatic pipeline stages (to outreach → outreached → replied → opted in → seeded → affiliate), outreach logs with alerts, duplicate prevention and "previously engaged" exclusions, validation rules, formula-overwrite safeguards, Apps Script/Python/Zapier automations, and a daily backup of every client workbook. Ran company-wide workshops on how these systems worked.
- **Questions this answers:** Is he strong in Google Sheets / Apps Script? Has he built a pipeline or CRM before? Backups and data safety?

### 5.24 Data quality and reconciliation work
- **Status:** Ongoing practice.
- **Examples:** Found 361 malformed email records breaking an affiliate reconciliation; found about 20 missing affiliates in a list of 209; traced a mismatch between 1,219 and 1,240 reported opt-ins; caught records from one country's campaign being moved into another country's campaign; handled affiliate identities breaking when creators changed usernames.
- **Questions this answers:** Is he detail-oriented? Has he done data QA? Debugging data discrepancies?

### 5.25 Vendor evaluation and negotiation
- **What he did:** Took part in data-provider onboarding, trials and pricing discussions (for example Modash's API), assessed credit consumption and whether failed lookups cost credits, compared alternative data and email providers, and weighed building internal infrastructure against buying.
- **Questions this answers:** Has he negotiated with vendors? Done tool selection? Managed software costs?

### 5.26 Process documentation and automation planning
- **What he did:** Owns swim-lane documentation of the agency's delivery process, writes SOPs and walkthroughs for non-technical colleagues, interviews teams to find repetitive work, keeps an automation log and roadmap, and prioritises projects by expected impact, effort and the cost of waiting.

### 5.27 Personal tools
- **Daily news briefing:** a Python app that gathers world, business and regional news and emails a morning briefing, also posting to Slack.
- **Second-brain experiment (Explored):** a Supabase-based store connecting meeting transcripts and Slack for AI-assisted meeting preparation; not in full production.

---

## 6. Things he has explored but not shipped

Researched or prototyped only. The assistant must not present these as finished work:
- Running proprietary email infrastructure instead of third-party providers.
- Automated Google Workspace provisioning and browser-based infrastructure automation.
- Direct Meta API access for collecting campaign content.
- Open-source and video-native multimodal models for creator qualification.
- Automatically checking creator content against written briefs.
- Generating campaign briefs and weekly client updates from meeting transcripts.
- A full production version of the second-brain knowledge base.

---

## 7. Gaps and honest limits

- Not a certified Salesforce or HubSpot administrator; has worked with Salesforce through automation, not as its admin.
- Builds software AI-assisted; does not have a traditional computer-science engineering background or big-tech engineering experience.
- Machine-learning work is applied evaluation and qualification, not research or large-scale model training.
- Most of his work has been in influencer marketing, creator operations and B2B outbound; less in enterprise SaaS.
- Some results come from single pilots (the qualification model, Spine) and are labelled as such.

---

## 8. Things the assistant does not know

The file does not cover salary expectations, availability, notice period, willingness to relocate, visa status, references, or anything about Augmentum's clients, colleagues or finances. For these, the visitor should contact Aaron directly through the form on the site.
