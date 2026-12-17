---
title: "A Year of Building: From Internal Tools to a Connected Operating System"
description: "What I built at Augmentum Media in 2026, month by month: from replacing spreadsheets to a connected platform of AI and machine learning tools, and what I learnt along the way."
status: published
date: 2026-12-17
---
**A Year of Building: From Internal Tools to a Connected Operating System**

I've built quite a few things at Augmentum Media in 2026. Some out of curiosity, some out of frustration with existing processes, and others because the way we were doing things simply wouldn't scale.

One of the more interesting challenges of working at a growing agency is figuring out how to increase its capabilities without introducing a proportional increase in operational complexity.

Sometimes the answer is redesigning a process. Sometimes it's building software. Increasingly, I've found that it's about building the underlying data and technology infrastructure that makes the entire business more capable.

I went through my notes from the past 12 months and put together some of the more interesting things I worked on, along with a few things I learnt along the way.

**January — Rethinking how the agency operates**

I started the year working with Aditya to redesign how the agency operates, moving towards a pod structure that gives smaller teams ownership of a portfolio of clients.

I also redesigned our creator discovery process. Previously, requests were scattered across multiple email threads, making it difficult to manage deadlines, allocate resources and track progress.

Centralising everything into a single system gave us better visibility into what needed to be done, who was responsible for it and how much capacity we had available.

Not particularly complicated from a technical standpoint, but an important foundation for much of what I would build later in the year.

**February — Learning to build things people actually use**

I built a program that mapped campaigns and team capacity across pods, accounting for workload, seniority and existing client relationships.

I also built an AI-powered response system that extracted relevant information from creator communications and drafted context-aware responses for human approval.

It never shipped.

The system worked, but it was cumbersome to use. I learnt quite quickly that not everyone is as technical as I am and that making something easy to use is just as important as making it technically capable.

It's a lesson that has influenced pretty much everything I've built since.

**March — Making operations more measurable**

We rolled out the new pod structure across the agency.

I built an operational dashboard that gave us visibility into client profitability, revenue, churn and team capacity. It was a V1, and not a particularly great one, but it brought important business metrics together in one place.

I also automated bulk Shopify order creation for creator gifting, replacing a process that previously required manual order entry.

To do this properly, I had to understand the existing process inside out. Something I've come to appreciate is that understanding a business process is often more difficult than building the technology that automates it.

**April — Doing more with the data we already had**

I built a creator data enrichment pipeline that leveraged our existing database of over 110,000 creator profiles.

The underlying idea was relatively simple: before paying to acquire new data, we should establish whether we already have it.

This got me thinking more about how businesses accumulate valuable data through their day-to-day operations, often without fully realising what they're sitting on.

I also experimented with computer vision, analysing over 1,000 creator videos to identify face-to-camera content that could potentially be used for paid advertising.

This was one of my earlier experiments with using machine learning to solve a practical business problem.

**May — Management and data infrastructure**

I took over the creator discovery department with the objective of improving its speed, efficiency and automating a significant portion of its operations.

With no prior management experience, I found myself managing a team of eight people. The best way to learn is by diving into the deep end. Ha.

I also built the foundations of a scalable client reporting platform.

The system automatically extracted and normalised campaign data from Google Sheets into a centralised database, allowing us to build live dashboards and analyse creator performance by niche, content format and performance over time.

Another scrappy V1, but the underlying infrastructure opened up some interesting possibilities for how we could use campaign data.

**June — Building the Augmentum Discovery Platform**

I built the first version of what would become the Augmentum Discovery Platform (ADP) in roughly three days.

By this point, I'd spent enough time working with the discovery team to understand where many of the inefficiencies were coming from.

Rather than continuing to add more functionality to our existing spreadsheets, I started building a dedicated platform around how the department actually operated.

I also built a resource allocation system inspired by the production possibility frontier model in economics. (Thanks, Aditya.)

The objective was to understand how much work the team could realistically deliver with its existing resources and where additional capacity would be most valuable.

I particularly enjoyed applying a concept from an entirely different discipline to an operational problem.

**July — Moving beyond spreadsheets**

We officially launched ADP, replacing a collection of spreadsheets with a centralised platform for discovery requests, task allocation, creator vetting, data enrichment and exports.

One of the advantages of building our own software was that we could design it around the specific needs of the department rather than trying to fit our processes into the limitations of existing tools.

It also meant that every interaction with the platform could potentially generate structured data that we could use later.

I ran a company-wide workshop on using Claude effectively, covering the importance of context, specification and iteration when working with AI models.

**August — The economics of AI and internal technology**

I rebuilt part of our data enrichment infrastructure, reducing our Clay-related monthly costs by approximately 83%.

I've become increasingly interested in the economics of building internal technology. Sometimes a relatively small engineering investment can fundamentally change the cost structure of an existing process.

I also spent a good portion of the month figuring out how to improve the accuracy and economics of AI-powered creator vetting.

Getting an AI model to make a decision is relatively easy. Getting it to consistently make the right decision, at scale, at an economically viable cost, is a different problem altogether.

**September — Building Argus**

A third-party platform changed its file naming convention, causing inaccuracies in our content reporting across multiple client campaigns.

The obvious solution was to fix the existing automations. But the more interesting question was why something as trivial as a change in filenames could compromise an important part of our operations.

I built the first version of Argus over a weekend.

Rather than relying on filenames to identify content, Argus fingerprints the actual files, allowing it to recognise identical content even when the filenames are completely different.

It also centralises content processing, classification, quality control and reporting.

In its first eight weeks, Argus:

- Processed over 122,000 files.
- Automatically blocked over 20,000 exact duplicate files.
- Reduced estimated daily processing time by approximately 67%.
- Processed approximately 98% of files without recorded individual human intervention.

It reinforced something I've come to appreciate about software architecture: automating a fragile process doesn't necessarily make it less fragile.

Sometimes the underlying system needs to be reconsidered entirely.

I also built another web application to monitor campaign health, team capacity, client KPIs and performance against targets.

**October — Engineering for scale**

I reduced a process involved in setting up new clients from approximately a week to under five hours.

I also scaled our AI-powered creator vetting infrastructure to process 18,000 profiles in under a week and started standardising several delivery workflows across 23 client campaigns.

As the volume of work increases, seemingly small inefficiencies start becoming significant operational costs.

A task that takes five minutes isn't particularly interesting in isolation. But when it needs to be performed hundreds or thousands of times, the economics change considerably.

Much of my work around this period involved identifying those opportunities and building systems that could handle increasing volumes of work without requiring a proportional increase in human effort.

**November — Moving deeper into machine learning**

I built Campaign Intelligence, probably one of the most interesting things I worked on this year.

The idea was to build a machine learning system that learns what makes a creator suitable for a particular campaign, using their images, bios, captions and historical human vetting decisions.

Rather than relying entirely on instructions given to a large language model, I wanted to explore whether we could use our own labelled data to build campaign-specific predictive models.

In an early experiment, the baseline creator acceptance rate was 11%. Among the creators ranked in the top 25% by the model, the acceptance rate was 31%.

That's approximately 2.8 times the baseline acceptance rate.

There's still a considerable amount of work to be done here, but the implications are interesting. Every creator vetting decision made by a member of the team becomes a potential training example that could improve future predictions.

I also built a creator identity system that allows us to recognise the same creator across different applications.

This opens up some particularly interesting possibilities. Historical content, affiliate performance, campaign participation and revenue data can potentially be connected to give us a much richer understanding of individual creators.

On the operational side, I helped reduce the time it takes for new clients to see their first win from approximately three weeks to one.

**December — Connecting everything together**

I brought all the applications I'd built together into a single platform and started connecting the different systems in a way that allows us to automate increasingly complex parts of campaign delivery.

What's interesting to me is that most of these applications were originally built to solve fairly isolated problems.

One handled creator discovery. Another handled content processing. Another monitored campaign performance. Another learnt from historical vetting decisions.

Individually, they were useful. But connecting them creates possibilities that none of them could offer independently.

We're now in a position where the data generated by one part of the business can inform decisions in another.

A creator discovered today could eventually be evaluated using historical performance data, matched against campaign requirements and tracked throughout their relationship with the agency.

And the more the systems are used, the more valuable that data can become.

**A few things I've learnt**

Looking back at the year, I've developed a much deeper appreciation for a few things.

**Usability is just as important as technical capability.**

It doesn't matter how sophisticated a system is if the people it's built for find it difficult to use. Some of the most valuable improvements I've made involved simplifying interfaces rather than introducing new functionality.

**Understanding the business comes before building the technology.**

Spending time understanding how a process works, why it exists and where it breaks often reveals that the obvious technical solution isn't necessarily the right one.

**Businesses are often sitting on more valuable data than they realise.**

Every operational decision, transaction and interaction can potentially generate useful data. But there's a significant difference between having data and having the infrastructure to actually make use of it.

**Building internal technology is an economic decision.**

I'm not particularly interested in building things internally simply because we can. The interesting questions are whether doing so improves our capabilities, reduces costs, gives us greater control or creates an asset that becomes increasingly valuable over time.

**Architecture matters more as systems grow.**

Building an application that solves an immediate problem is one thing. Building something that remains reliable as usage increases, integrates with other systems and accommodates requirements you haven't anticipated is an entirely different challenge.

**Looking forward to 2027**

At the beginning of 2026, much of my work revolved around improving individual processes.

By December, much of it revolves around figuring out how to make an entire business more capable through interconnected software, data infrastructure and machine learning.

It's a direction I've found particularly interesting, partly because it sits at the intersection of several things I enjoy: business, economics, software engineering and artificial intelligence.

I've developed a much deeper appreciation for software architecture, machine learning, data engineering and the economics of building internal technology.

There's still a ridiculous amount to learn and build.

Looking forward to 2027.