// Projects data - the single source of truth for the Projects tab (index.html)
// and the per-project detail pages (project.html?p=<slug>).
// To log new progress on a project, append { date: "...", note: "..." } to its `updates` array.
// `constraint` is the one-word bottleneck the project removed; `outcome` is the plain-language result
// shown on the Projects list. `featured: true` puts a project in the top block.
// `page` sends the Projects list to a standalone case study instead of project.html.
window.PROJECTS = [
            {
                slug: "creator-discovery-platform",
                name: "How I Built a Creator Discovery Platform That Processed 250,000+ Campaign Deliveries in 139 Days",
                year: "2026",
                page: "creator-discovery-platform.html",
                constraint: "Capacity",
                outcome: "Replaced fragmented spreadsheets with one shared system that processed 250,000+ campaign deliveries in 139 days.",
                featured: true,
                tagline: "An AI-orchestrated platform where a team discovers, vets and delivers influencer creators — and the system decides who works on what.",
                detail: "A full-stack operations platform (Next.js + Supabase Postgres) that merged two systems into one app on one database: an AI 'apportioner' that assigns campaign work — an LLM proposes who should take what, deterministic capacity math clamps the suggestion, and a human one-click approves — and the spreadsheet-style surface where the team finds and peer-vets Instagram creators. Every action is a timestamped event, so each member's real speed, trust and niche fit are derived live from the work itself and feed the next assignment decision. Three roles (admin, discovery member, campaign manager) share one pool where the unit of state is the (client, creator) pair, making cross-discoverer dedup structural rather than procedural.",
                highlights: [
                    "LLM-assisted work assignment: AI suggests the split, capacity math enforces the limits, a human approves — with Claude preferred and an OpenAI fallback",
                    "Event-sourced trust and speed: peer vetting, QA sweeps and appeal rechecks all feed shrinkage-based trust scores that gate who can ship work",
                    "Proactive capacity outlook: a 4-week demand-vs-supply projection with early-warning signals and a scheduling-vs-staffing verdict",
                    "Demand forecasting that prices discovery asks from measured opt-in and vetting-survival rates instead of flat assumptions",
                    "~169k-creator day-zero import across 18 clients; 160+ migrations, row-level security on every table, all writes through audited RPCs",
                    "Deployed on Vercel with functions co-located to the London database, so every server query is a same-region hop"
                ],
                tags: ["Next.js", "Supabase", "Claude API", "Postgres", "AI Orchestration"],
                link: { label: "Read the case study", url: "creator-discovery-platform.html" },
                updates: [
                    { date: "July 2026", note: "Shipped the proactive layer — the 4-week capacity outlook now issues a scheduling-vs-staffing verdict with per-week fix-it levers — plus trust scoring v2: terrain-aware, per-niche rates with no threshold cliffs." }
                ]
            },
            {
                slug: "argus",
                name: "When 18+ Campaigns Lost Trust in Their Content Numbers, I Rebuilt the System",
                year: "2026",
                page: "argus.html",
                constraint: "Time",
                outcome: "Cut one person's daily content work from about 4.5 hours to 1.5, with about 98% of files needing no per-file human action.",
                featured: true,
                tagline: "A platform that collects, checks, files and delivers creator content for 26 brands.",
                detail: "Argus replaced Google Drive, Sheets formulas and most Make logic with one system that identifies files by their contents, tracks creators in an indexed database and sends only genuinely uncertain files to a person.",
                tags: ["TypeScript", "PostgreSQL", "Cloudflare R2", "Make", "Apify"],
                link: { label: "Read the case study", url: "argus.html" },
                updates: []
            },
            {
                slug: "pantheon-platform",
                name: "Pantheon Platform",
                year: "2026",
                constraint: "Revenue",
                outcome: "Outbound run as experiments, so campaigns get killed or scaled on reply data, not gut feel.",
                tagline: "A full-stack data platform that tracks outbound campaign performance across every channel.",
                detail: "A marketing data warehouse and API built on a bronze/gold architecture: raw webhook and scrape data lands in append-only tables, idempotent normalizers reshape it into a clean model, and a read API serves it. It treats outbound as experiments — ICP by Offer by Message by Channel, measured on reply rate — so campaigns can be killed or scaled on evidence rather than gut feel.",
                highlights: [
                    "FastAPI + SQLAlchemy + Postgres (Supabase), deployed on Render",
                    "Bronze/gold pattern: append-only raw layer to idempotent normalizers to clean tables",
                    "Live webhook ingestion, normalized every 5 minutes via cron",
                    "Windowed dedup + sentiment-merge logic to absorb duplicate reply events",
                    "Unifies cold email, LinkedIn and 620 Upwork proposals into one funnel"
                ],
                tags: ["Python", "FastAPI", "Supabase", "Data Pipeline"],
                link: { label: "View", url: "" },
                updates: [
                    { date: "May 2026", note: "Added a manual-outbound pull so replies I send from the inbox are captured in the funnel alongside automated sends — closing the last visibility gap in the reply data." }
                ]
            },
            {
                slug: "salesforce-lead-capture",
                name: "Salesforce Lead Capture Extension",
                year: "2026",
                constraint: "Time",
                outcome: "Built in 30 minutes against a two-week deadline, then turned into a paid product.",
                tagline: "A Chrome extension that reads CRM screens with AI and files the data automatically.",
                detail: "A Chrome extension that captures a CRM record on screen, sends the screenshot to Claude vision (via a forced tool-call for schema-guaranteed JSON), and writes the result to Google Sheets through a webhook. First built in about 30 minutes for one client, then evolved into a paid product for another — a queue runner that chains through a list of records on its own: opening each, auto-assigning it, capturing ~15 fields across lazy-loaded sections, and logging a contact note, with human-like throttling between actions.",
                highlights: [
                    "Claude vision + forced tool-call for clean, structured extraction",
                    "Queue runner chains through records unattended: open, capture, assign, next",
                    "MV3 service worker with a chrome.alarms throttle that survives worker death",
                    "Multi-screenshot capture triggers lazy-loaded Salesforce sections",
                    "First build shipped in ~30 min; later productized for a paying client"
                ],
                tags: ["Chrome Extension", "Claude Vision", "Automation"],
                link: { label: "View", url: "" },
                updates: [
                    { date: "June 2026", note: "v2.6 shipped — the queue runner now logs a contact-attempt note on every record it captures, on top of assigning and extracting." }
                ]
            },
            {
                slug: "outbound-email-infrastructure",
                name: "Multi-Client Outbound Email Infrastructure",
                year: "2025–2026",
                status: "In production",
                constraint: "Scale",
                outcome: "770 live mailboxes across 390 domains and 37 client workspaces, kept warm and sending.",
                tagline: "The sending layer behind outbound for dozens of client accounts: domains, mailboxes, authentication, warm-up and allocation.",
                detail: "I own the infrastructure that every outbound campaign runs on: buying and configuring domains, provisioning Google Workspace mailboxes, setting up SPF, DKIM and DMARC, connecting everything to the sending platform, and managing warm-up, limits and per-campaign allocation. It grows by roughly 100 mailboxes a month as four to five new clients onboard. The work is mostly about what happens when something breaks: diagnosing authentication failures, recovering disabled warm-ups, catching domain renewals before they lapse, and finding where a campaign's throughput is actually capped.",
                highlights: [
                    "770 active mailboxes, 390 domains, 37 client workspaces; ~1,250 mailboxes provisioned over time",
                    "DNS authentication (SPF, DKIM, DMARC), warm-up schedules, sending limits and windows",
                    "Tag-based mailbox allocation so campaigns can be re-pointed without touching every account",
                    "Auto-renewal safeguards after an expired domain took a campaign offline",
                    "Diagnosed a campaign projected to take ten days to reach 248 recipients and fixed the throughput bottleneck",
                    "Wrote the provisioning SOP and designed an AI-assisted version with human approval checkpoints"
                ],
                tags: ["Google Workspace", "DNS", "Instantly", "Deliverability"],
                link: { label: "View", url: "" },
                updates: []
            },
            {
                slug: "reply-routing",
                name: "Outbound Reply Routing",
                year: "2026",
                status: "In production",
                constraint: "Routing",
                outcome: "Replies from outbound land on the right record with the right next step, without a person reading each one.",
                tagline: "Connects outbound replies back to prospect and campaign records, and routes them by context.",
                detail: "Outbound replies used to arrive in an inbox and get interpreted and copied across by hand. This integration takes each reply from the sending platform and Gmail, captures the campaign and thread identifiers, matches the sender's email to their social profile, tells a brand-new opt-in apart from a returning contact, and routes it accordingly. When a reply contains a shipping address, it extracts it and passes it to fulfilment. It is the same shape of problem as inbound lead routing and CRM sync in B2B.",
                highlights: [
                    "Instantly + Gmail integration capturing campaign, thread and message IDs",
                    "Matches reply emails to existing prospect records across systems",
                    "Separates new opt-ins from reactivations so each gets the right next step",
                    "AI extraction of shipping details from free-text replies into fulfilment"
                ],
                tags: ["Instantly", "Gmail API", "Integrations", "AI Extraction"],
                link: { label: "View", url: "" },
                updates: []
            },
            {
                slug: "spine",
                name: "Spine: One Identity Layer Across Four Apps",
                year: "2026",
                status: "Production pilot",
                constraint: "Integrity",
                outcome: "Four internal apps now agree on who a creator is, with 1,083 affiliate conversions reconciled and no duplicates on replay.",
                tagline: "A shared identity layer so separate internal apps stop creating conflicting records of the same person.",
                detail: "Discovery, vetting, content reporting and affiliate data each kept their own records of the same creators, so the same person could exist four times and attribution broke whenever someone changed their username. Spine separates a platform account (an Instagram handle, a TikTok handle) from the person behind it, and only links accounts to a person when there is evidence of ownership. Every app checks Spine before creating a record, reuses what already exists, and keeps confirmed and unconfirmed links apart so two different people are never merged by accident.",
                highlights: [
                    "Account-versus-person model with evidence-backed linking rules",
                    "Look-up-before-create across all four apps, so records are reused rather than duplicated",
                    "Safeguards against wrongly merging different people; confirmed and unconfirmed links kept separate",
                    "Client-scoped affiliate associations so one client's data never leaks into another's",
                    "Controlled rollout on live records: 24 accounts auto-linked, 41 content pieces and 1,083 conversions reconciled",
                    "Replay-tested for idempotency: re-running ingestion produced no duplicates"
                ],
                tags: ["PostgreSQL", "Identity Resolution", "Data Modelling", "Integration Testing"],
                link: { label: "View", url: "" },
                updates: []
            },
            {
                slug: "qualification-model",
                name: "A Model That Learns What a Campaign Manager Will Accept",
                year: "2026",
                status: "Early results",
                constraint: "Quality",
                outcome: "On its first brief, the model's top picks were accepted 31% of the time against an 11% baseline (2.8×).",
                tagline: "A qualification model trained on past human vetting decisions, so sourcing effort goes to creators who will actually be approved.",
                detail: "Most sourced creators were rejected at the final review, which meant most vetting time was wasted. The model uses the history of human accept and reject decisions, plus a few hand-picked seed profiles per campaign, to score new candidates. It runs in shadow mode first, scoring without affecting anything in production, under universal safety rules and campaign-specific restrictions. I defined the success metric up front: the campaign manager's acceptance rate. On the first campaign tested, the model's top quarter of candidates was accepted at 31% against an 11% baseline. That is one brief so far, not a general result, and the next step is to repeat it across campaigns and tie qualification to downstream campaign results.",
                highlights: [
                    "Success metric defined before building: campaign-manager acceptance rate",
                    "Training signal assembled from historical vetting decisions across apps and spreadsheets",
                    "Shadow-mode scoring and staged rollout before any automated decision reaches production",
                    "First brief: 11% → 31% acceptance for the model's top 25% (2.8×, +20 points)",
                    "Evaluating open-source vision models and video-native analysis beyond frame sampling"
                ],
                tags: ["Machine Learning", "Human-in-the-Loop", "Evaluation", "Multimodal AI"],
                link: { label: "View", url: "" },
                updates: []
            },
            {
                slug: "discovery-team-leadership",
                name: "Taking Over and Redesigning a Discovery Department",
                year: "2026",
                status: "Ongoing",
                constraint: "Throughput",
                outcome: "Took over a 7-person team serving 20+ campaigns and rebuilt how work is planned, assigned and measured.",
                tagline: "Leading the team that sources and vets creators for every campaign, with a mandate to automate most of it.",
                detail: "I inherited a distributed team of seven doing creator discovery and vetting across 18+ concurrent client campaigns, roughly 70,000 profiles a month. I started with structured handover interviews and a full process audit, documented knowledge that only lived in people's heads, and mapped the operation end to end, from campaign brief to qualified creator delivered. From there I set up central work tracking with clear task ownership, assigned work by campaign complexity and individual strength, extended planning from two-week cycles to multi-month visibility, and standardised daily progress reporting. The same map decides what gets automated and what stays with human judgment. The Creator Discovery Platform is the system that came out of it.",
                highlights: [
                    "7-person distributed team, 18+ concurrent campaigns, ~70,000 profiles a month",
                    "Handover interviews, process audit and documentation of undocumented knowledge",
                    "Central tracking with task-level ownership and per-person workload views",
                    "Forward planning beyond two-week cycles, so multi-month demand is visible early",
                    "Separated work suited to automation from work that needs judgment, with human oversight built in",
                    "One-to-ones, skills-gap assessment and training"
                ],
                tags: ["Leadership", "Process Design", "Resource Planning", "Operations"],
                link: { label: "Read the platform case study", url: "creator-discovery-platform.html" },
                updates: []
            },
            {
                slug: "ai-adoption",
                name: "Getting a Non-Technical Team Building With AI",
                year: "2026",
                status: "Ongoing",
                constraint: "Adoption",
                outcome: "Colleagues outside engineering now run and improve their own Claude Code workflows.",
                tagline: "Training teams to move from ad-hoc prompting to structured, reusable AI workflows.",
                detail: "I introduced Claude Code to colleagues who don't write code and taught them to set up structured workspaces: project context files, persistent instructions, and reusable skills that ask clarifying questions before running. For the marketing team's account-based outreach, I turned their research and outreach instructions into reusable workflows and showed six parallel agents researching six target brands and building a personalised landing page for each at the same time. I also ran company-wide workshops on the systems the business runs on, so people could fix recurring problems without escalating them.",
                highlights: [
                    "Structured AI workspaces: context files, persistent instructions, reusable skills",
                    "Six parallel agents researching six brands and building six personalised landing pages at once",
                    "Account-based outreach workflow handed over for the team to run and improve on its own",
                    "Company-wide workshops on spreadsheet systems and time-tracking",
                    "Model selection and cost reviews for organisation-wide AI use"
                ],
                tags: ["Claude Code", "Training", "Change Management", "ABM"],
                link: { label: "View", url: "" },
                updates: []
            },
            {
                slug: "operations-metrics-dashboard",
                name: "Operations Metrics Dashboard",
                year: "2026",
                constraint: "Visibility",
                outcome: "Capacity, revenue, margin and churn on one live screen for leadership.",
                tagline: "A live dashboard tracking capacity, revenue, margin and churn across the business.",
                detail: "A live HTML operations dashboard fed by a multi-table database. It surfaces the numbers leadership actually steers by — capacity, revenue, profitability and churn — and was architected so the same data plumbing scales to every client rather than being rebuilt each time.",
                highlights: [
                    "Revenue per client and per team member, plus total revenue and LTV",
                    "Capacity / utilization colour-coded green at capacity",
                    "Gross margin computed from time-tracking hours via CloudCoach",
                    "Churn-event tracking to separate true churn from project endings",
                    "Multi-table backend designed to scale to all clients"
                ],
                tags: ["HTML", "Dashboard", "Data"],
                link: { label: "View", url: "" },
                updates: []
            },
            {
                slug: "email-enrichment-pipeline",
                name: "Email Enrichment Pipeline",
                year: "2026",
                constraint: "Cost",
                outcome: "Checks owned and free sources before paying, to cut reliance on a ~$2,000/month enrichment tool.",
                tagline: "A self-feeding profiles database that finds contact emails through a scraping waterfall.",
                detail: "A profiles database fed passively by scraping, with a cost-ordered enrichment waterfall that only escalates to paid sources when the cheaper ones come up empty. Built to cut reliance on expensive third-party email databases while growing an owned data asset over time.",
                highlights: [
                    "Four-step waterfall: scrape → site-from-link scrape → secondary scraper → paid DB last",
                    "Replaced paid email-database subscriptions",
                    "Follower-data coverage raised from 63.3% to 71.4% after a provider refresh",
                    "Sized for 30–40k email lookups a month",
                    "Profiles database grows passively from every run",
                    "Reached ~90% complete and in active use"
                ],
                tags: ["Python", "Web Scraping", "Database"],
                link: { label: "View", url: "" },
                updates: []
            },
            {
                slug: "matrixify-csv-cleaner",
                name: "Matrixify CSV Cleaner",
                year: "2026",
                constraint: "Errors",
                outcome: "Took a Shopify import with 37 failed orders down to zero errors.",
                tagline: "A Claude skill that pre-cleans bulk Shopify order files so imports stop failing.",
                detail: "A custom Claude skill that fixes the validation errors which silently break Shopify bulk-order imports, then logs every order it processes so duplicate shipments get caught before they go out. It turned a fragile, error-prone upload into a repeatable one.",
                highlights: [
                    "Auto-fixes missing cities, country codes and malformed addresses",
                    "Logs every order name to flag duplicate shipments",
                    "Cleared a real 91-done / 37-failed / 12-warning batch to zero errors",
                    "Rolled out across multiple Shopify clients"
                ],
                tags: ["Claude Skill", "Shopify", "Data Cleaning"],
                link: { label: "View", url: "" },
                updates: []
            },
            {
                slug: "content-tracking-system",
                name: "Content Tracking System",
                year: "2026",
                constraint: "Admin",
                outcome: "Creator content filed to the right folder overnight, with nobody sorting it.",
                tagline: "Automated ingest that files creator content to the right place, untouched by humans.",
                detail: "An end-to-end ingest pipeline that takes raw content files dropped from several platforms and gets them to the right folder automatically — identifying the creator, reconciling inconsistent handle formats, and matching against a master list with no manual sorting.",
                highlights: [
                    "Extracts and normalizes the creator handle from each filename",
                    "Matches against a master list and routes to the correct folder",
                    "Consolidates content from several platforms into one place",
                    "Runs unattended on a scheduled overnight automation"
                ],
                tags: ["Automation", "Google Sheets"],
                link: { label: "View", url: "" },
                updates: []
            },
            {
                slug: "capacity-tracking-system",
                name: "Capacity Tracking System",
                year: "2026",
                constraint: "Capacity",
                outcome: "A weekly read on who is over or under capacity, so only unexplained gaps need a person.",
                tagline: "A weekly variance engine comparing projected vs. actual hours across teams.",
                detail: "A Claude Code-built workflow that pulls time-tracking data and turns it into a weekly read on who is over or under capacity, with a triage step that hides the variances already accounted for so review time goes only to the ones that need a human.",
                highlights: [
                    "Computes projected-vs-actual hours per person and per campaign",
                    "Flags over- and under-capacity every week",
                    "'Explained vs. not-yet-explained' triage to focus attention",
                    "Cut weekly review time toward a 5-hour target",
                    "Runs across multiple team pods"
                ],
                tags: ["Claude Code", "Operations"],
                link: { label: "View", url: "" },
                updates: []
            },
            {
                slug: "instagram-scraper",
                name: "Instagram Scraper",
                year: "2026",
                constraint: "Speed",
                outcome: "Replaced a third-party scraper that took over an hour for 4,000 records.",
                tagline: "A custom Python scraper that pushes results straight to a database.",
                detail: "A purpose-built Python scraper that replaced a slow, unreliable third-party tool. Instead of batching results that took an hour-plus to assemble, it writes straight to a database — faster, more dependable, and fully under my control.",
                highlights: [
                    "Replaced scraping that projected 60+ minutes for 4,000 records",
                    "Writes results directly to a database",
                    "More reliable than the third-party tool it replaced",
                    "Feeds the broader enrichment pipeline"
                ],
                tags: ["Python", "Web Scraping"],
                link: { label: "View", url: "" },
                updates: []
            },
            {
                slug: "client-reporting-deck-generator",
                name: "Client Reporting Deck Generator",
                year: "2026",
                constraint: "Time",
                outcome: "On-brand client report decks from one command instead of manual formatting.",
                tagline: "A Claude skill that produces on-brand client reporting decks.",
                detail: "A Claude skill that assembles branded client reporting decks from source data, collapsing a manual design-and-formatting task into a single command and keeping every deck consistent with the house style.",
                highlights: [
                    "Generates branded decks from source data",
                    "Turns a manual design task into one command",
                    "Keeps reporting consistent across clients",
                    "Built as a reusable, installable Claude skill"
                ],
                tags: ["Claude Skill", "Reporting"],
                link: { label: "View", url: "" },
                updates: []
            },
            {
                slug: "daily-news-briefing",
                name: "Daily News Briefing",
                year: "2026",
                constraint: "Focus",
                outcome: "World, business and regional news in one email every morning.",
                tagline: "A morning digest that pulls world, business and regional news to my inbox.",
                detail: "A Python app that gathers the day's world, business and regional news, formats it into a clean briefing, and delivers it where it gets read — my inbox each morning and a team Slack channel on a schedule.",
                highlights: [
                    "Aggregates world, business and regional health/news",
                    "Emails a clean briefing every morning",
                    "Auto-posts to a team Slack channel on a schedule"
                ],
                tags: ["Python", "Automation"],
                link: { label: "View", url: "" },
                updates: []
            },
            {
                slug: "cold-email-engine",
                name: "Cold Email Engine",
                year: "2026",
                constraint: "Revenue",
                outcome: "Personalised cold outreach for my own consultancy at about $0.003 per lead.",
                tagline: "A 7-stage pipeline that scrapes, verifies and AI-personalizes cold outreach at scale.",
                detail: "An end-to-end outbound pipeline for my own consultancy. It scrapes leads to a niche spec, verifies deliverability, casualizes names, and writes a one-sentence personalized icebreaker for each prospect with Claude — then uploads only the leads worth sending to, pushes campaigns to the sending tool as drafts, and seeds them into the platform database so every reply links back automatically.",
                highlights: [
                    "Scrape, verify, casualize, personalize, upload, seed, measure",
                    "Claude Haiku casualizes names; Sonnet writes compliment-frame icebreakers",
                    "Skips low-signal leads rather than sending a generic opener",
                    "Recovers usable leads from 'I have left the firm' auto-replies",
                    "~$0.003 per lead; campaigns auto-link back to the data platform"
                ],
                tags: ["Python", "Claude API", "Web Scraping"],
                link: { label: "View", url: "" },
                updates: [
                    { date: "May 2026", note: "Added forwarding-contact extraction — recovers fresh leads from 'X has left the firm' auto-replies at zero scraping cost." }
                ]
            },
            {
                slug: "ai-dispatch-system",
                name: "AI Dispatch System",
                year: "2026",
                constraint: "Headcount",
                outcome: "A dumpster-rental business with ~300 active rentals and no human dispatcher.",
                tagline: "End-to-end ops automation for a field-services company, from inbound call to payment.",
                detail: "A full operations system for a roll-off dumpster-rental company running ~300 active rentals with no human dispatcher in the loop. A voice-AI receptionist books jobs around the clock, GPS geofencing advances each job through the pipeline, a route optimizer plans and texts drivers their daily runs, and tiered invoicing fires automatically off job completion.",
                highlights: [
                    "Retell voice-AI receptionist books delivery / turn / pickup jobs 24/7",
                    "Samsara GPS geofencing as the single source of truth for field events",
                    "Daily route optimizer (Google Maps) texts each driver their run",
                    "Automated tiered invoicing + payment reminders via Make.com + GHL",
                    "Built to ~95%; paused when the client cancelled on external blockers"
                ],
                tags: ["Voice AI", "Make.com", "GHL", "Automation"],
                link: { label: "View", url: "" },
                updates: []
            }
        ];
