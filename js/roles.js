// Role picker on the Home tab ("What are you hiring for?").
// Each role is a lens over js/projects.js: `projects` lists project slugs in display order,
// `proof` holds the three numbers shown for that role. `prompt` becomes the contact form's
// placeholder when someone clicks the role's call to action, labelled by `cta`.
// Keep client names out of everything here.
window.ROLES = [
    {
        id: "gtm",
        label: "GTM engineering",
        cta: "Hiring for GTM engineering? Tell me about the role",
        pitch: "I build the machinery behind pipeline: sourcing, enrichment, qualification, sending and routing, as one system rather than a stack of tools.",
        proof: [
            { value: "770", label: "live mailboxes across 37 client workspaces" },
            { value: "63% → 71%", label: "data coverage after an enrichment refresh" },
            { value: "$0.003", label: "per personalised lead in my own outbound" }
        ],
        projects: ["email-enrichment-pipeline", "outbound-email-infrastructure", "reply-routing", "cold-email-engine"],
        prompt: "What does your pipeline look like today, and where does it break?"
    },
    {
        id: "ai",
        label: "AI automation",
        cta: "Hiring for AI automation? Tell me about the role",
        pitch: "I turn manual workflows into AI systems people actually use, with humans in the loop where the judgment matters and measurement from day one.",
        proof: [
            { value: "2.8×", label: "acceptance rate for AI-selected creators on its first brief" },
            { value: "37 → 0", label: "failed Shopify orders after an AI cleaning pass" },
            { value: "~300", label: "active rentals run with no human dispatcher" }
        ],
        projects: ["qualification-model", "salesforce-lead-capture", "matrixify-csv-cleaner", "ai-dispatch-system"],
        prompt: "Which workflow would you most like to stop doing by hand?"
    },
    {
        id: "systems",
        label: "Business systems & data",
        cta: "Hiring for business systems or data? Tell me about the role",
        pitch: "I build the internal apps and data layer a company runs on, so every team works from one source of truth instead of its own spreadsheet.",
        proof: [
            { value: "250k+", label: "campaign deliveries through one platform in 139 days" },
            { value: "4.5h → 1.5h", label: "daily content admin after rebuilding the pipeline" },
            { value: "0", label: "duplicates when replaying 1,083 reconciled conversions" }
        ],
        projects: ["creator-discovery-platform", "argus", "spine", "pantheon-platform"],
        prompt: "Which systems don't talk to each other yet?"
    },
    {
        id: "ops",
        label: "Ops & AI transformation",
        cta: "Hiring for operations or AI transformation? Tell me about the role",
        pitch: "I take over messy operations, measure them, redesign how the work flows and bring the team along, then automate what no longer needs a person.",
        proof: [
            { value: "7", label: "person team led across 20+ live campaigns" },
            { value: "70k+", label: "creator profiles processed a month" },
            { value: "6", label: "parallel AI agents shown to a non-technical team" }
        ],
        projects: ["discovery-team-leadership", "operations-metrics-dashboard", "capacity-tracking-system", "ai-adoption"],
        prompt: "Which part of the operation are you trying to fix or scale?"
    }
];
