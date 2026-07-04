# Technical Architecture

SustaiNet is not a solar pump controller. It is a vendor-neutral retrofit intelligence layer for public solar-pump fleets.

## MVP Data Flow

```text
Current and power readings
  -> expected solar-hour rules
  -> fault classification
  -> service priority score
  -> agency dashboard and farmer SMS preview
  -> impact estimate
```

## Production Direction

- Sensor: clamp current sensor plus voltage/power metering.
- Edge: low-cost controller batches readings.
- Transport: SMS, LoRaWAN, or cellular depending on cluster economics.
- Backend: time-series store, rules engine, alert service, dashboard API.
- Frontend: district operations UI, farmer advisory workflow, and programme analytics.

## MVP Scope

This repository uses deterministic mock data only. There is no external API, database, device integration, or authentication layer.

The MVP deliberately stops at dashboard, SMS preview, and impact modelling. That is the minimum proof needed before a field pilot: classify faults, prioritise maintenance, inform farmers, and quantify why the buyer should pay.
