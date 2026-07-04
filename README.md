# SustaiNet

SustaiNet is a GitHub-ready MVP web app for the Schneider Go Green 2026 challenge. It demonstrates a low-cost retrofit intelligence layer for subsidised solar irrigation pumps in Vidarbha, Maharashtra.

The app uses mock current and power sensing data to detect pump downtime, underperformance, dry-run risk, and motor-fault risk. It presents the same information through a district dashboard, agency service queue, farmer SMS advisory preview, and impact calculator.

SustaiNet is not a solar pump controller. It is a vendor-neutral retrofit intelligence layer for public solar-pump fleets.

## Rubric Alignment

- Affordable: the business model uses pilot setup and per-pump SaaS pricing, documented in the Business Model section.
- Sustainable: the retrofit kit is designed for field repair and redeployment, documented in the Hardware and Circularity section.
- Innovative: the dashboard and SMS pages show how current and power signals become service priority and farmer advisories.
- Local: the concept is anchored in Vidarbha smallholder farmers and includes a local technician workforce model in `src/lib/localWorkforce.ts`.

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run lint
npm test
npm run build
```

## Concept Note

Subsidised solar irrigation pumps improve access to clean irrigation, but agencies and O&M contractors often lack pump-level visibility. A pump can be offline, underperforming, running dry, or developing motor faults before anyone has a structured way to respond.

SustaiNet adds a retrofit intelligence layer:

- Low-cost current and power sensing at the pump.
- Fault rules that classify likely operating problems.
- SMS advisories for farmers in simple English and Hindi-style plain language.
- A district dashboard for service prioritisation.
- Impact estimates for recovered irrigation hours, avoided farmer loss, diesel displacement, and CO2 reduction.

The specific community is Vidarbha smallholder farmers who depend on reliable irrigation windows but do not control public fleet maintenance systems. The specific buyer is the institution accountable for fleet uptime: a State Nodal Agency, DISCOM, pump O&M contractor, or FPO cluster.

The prototype is intentionally dashboard-plus-SMS. For a competition MVP, that is enough to prove the core wedge: raw electrical telemetry can become dispatch decisions for agencies and simple next steps for farmers without replacing existing pump controllers.

## Submission Proof Checklist

1. Specific community: Vidarbha smallholder solar-pump farmers who depend on narrow irrigation windows.
2. Energy reliability gap: pump downtime, underperformance, delayed maintenance, dry-run risk, and water-use stress.
3. Buyer: State Nodal Agency, DISCOM, pump O&M contractor, or FPO cluster.
4. Not a controller: SustaiNet sits above existing pump controllers and OEM systems as a retrofit intelligence layer.
5. Prototype sufficiency: the dashboard proves agency prioritisation; SMS proves farmer actionability.
6. Business model: pilot setup, per-pump SaaS, retrofit kit margin, and O&M analytics.
7. Impact: recovered irrigation hours, avoided farmer income loss, avoided diesel, and avoided CO2.
8. First 60-second risk: a judge may assume this is generic IoT monitoring unless the public-fleet buyer and non-controller positioning are stated immediately.

## Architecture

```text
Pump sensor mock data
  -> src/lib/pumpSimulator.ts
  -> src/lib/faultRules.ts
  -> src/lib/mockData.ts
  -> Next.js app routes and components
```

Key files:

- `src/lib/pumpSimulator.ts`: deterministic generation of 20 realistic pump readings.
- `src/lib/faultRules.ts`: offline, underperforming, dry-run risk, and motor-fault classification.
- `src/lib/impactModel.ts`: impact calculation functions.
- `src/lib/localWorkforce.ts`: mock local technician assignments across Vidarbha talukas.
- `src/app/dashboard/page.tsx`: district dashboard.
- `src/app/agency/page.tsx`: agency service queue.
- `src/app/farmer/page.tsx`: SMS preview page.
- `src/app/impact/page.tsx`: impact calculator page.

## Assumptions

- Expected solar hours are represented by irradiance at or above 420 W/m2.
- Near-zero power during solar hours indicates likely downtime.
- Underperformance is flagged when output is materially below expected power for irradiance.
- Dry-run risk is inferred from low current and low-load patterns.
- Motor-fault risk is inferred from high current and unstable output.
- Impact figures are conservative demo estimates, not audited measurement results.

## Demo Script

Problem -> Community -> Demo -> Impact -> Business model -> Schneider fit

1. Problem: subsidised solar pumps are deployed, but uptime and service gaps remain invisible until farmers complain.
2. Community: Vidarbha smallholders lose irrigation windows when pumps are offline, underperforming, dry-running, or waiting for maintenance.
3. Demo: open the homepage, district dashboard, agency queue, farmer SMS page, and impact page.
4. Impact: connect service cases to recovered irrigation hours, avoided income loss, diesel avoided, and CO2 avoided.
5. Business model: agencies and O&M contractors pay per monitored pump for uptime proof, lower avoidable site visits, and better subsidy accountability.
6. Schneider fit: SustaiNet strengthens public solar-pump reliability without locking agencies into one pump OEM.

## Local Workforce

Retrofit rollout depends on local installation and service capacity, not only software. The MVP includes a mock workforce of named technicians across Vidarbha talukas. In a field rollout, technicians would be trained to install the retrofit sensing kit, verify current and power readings, respond to service-priority cases, and redeploy kits when pumps are replaced or decommissioned.

## Hardware and Circularity

The retrofit kit is assumed to use standard, field-serviceable components rather than sealed proprietary modules. The kit is designed to be uninstalled and redeployed to a different pump if one pump is decommissioned. The impact page includes a simple "kits redeployed" counter as a demo circularity assumption, not an audited field figure.

## Schneider Fit

SustaiNet is a complementary telemetry layer for public solar-pump fleets. A future implementation could integrate with Schneider's automation and monitoring ecosystem, including EcoStruxure-style platforms, so agencies can combine field retrofit data with broader energy management workflows. This repository does not claim an existing partnership, endorsement, or integration.

## Business Model

Primary buyers:

- State Nodal Agencies managing solar pump programmes.
- DISCOM or energy departments tracking decentralised assets.
- Pump O&M contractors with uptime-linked service agreements.
- FPO clusters operating shared irrigation assets.

Commercial model:

- Retrofit kit margin for sensor/controller installation.
- Annual software subscription per monitored pump.
- District dashboard subscription for agencies and contractors.
- Optional performance-linked O&M analytics for large programmes.

Indicative pricing:

- Pilot: Rs 75,000-150,000 per district cluster for setup, training, and dashboard configuration.
- SaaS: Rs 40-80 per pump per month depending on fleet size and communication mode.
- Hardware: low-cost retrofit sensing kit priced separately through implementation partners.

Why now:

- Solar pump subsidies are scaling faster than service visibility.
- Public buyers need proof of uptime, water access, and emissions impact.
- Mixed-vendor fleets make OEM-only dashboards insufficient.

Why SustaiNet over OEM dashboards:

- Vendor-neutral across pump brands and subsidy batches.
- Focused on public fleet service priority, not controller replacement.
- Combines agency dispatch, farmer SMS, and impact reporting in one simple workflow.
