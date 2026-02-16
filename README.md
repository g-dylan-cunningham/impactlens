# ImpactLens

ImpactLens is an experimental change impact analysis engine for distributed microservice systems.

The purpose of this project is to explore how a proposed code or configuration change might propagate across a system — using only static repository signals. The system does not require runtime execution, tracing, or deployed infrastructure. Instead, it builds deterministic structural knowledge from a corpus and produces structured, evidence-backed impact reports.

This project exists as a learning vehicle for:
- Static analysis of distributed systems
- Dependency graph construction
- Deterministic indexing pipelines
- Schema-enforced output contracts
- AI-assisted reasoning layered on top of verifiable structure

---

## Current Status

Early development (Week 1–2).

Implemented so far:

- A formal JSON Schema defining the `impact-report` contract
- Runtime validation of report objects using Ajv
- A Node-based CLI entry point for executing analysis
- A version-pinned corpus integration (Google Online Boutique microservices demo)
- A reproducible execution pipeline:
  
change input → report construction → schema validation → JSON output


Planned next:

- Deterministic service detection
- Dependency graph extraction
- Change-to-service mapping
- Evidence-backed impact reasoning
- Confidence scoring
- Evaluation harness

---

## Repository Structure
impactlens/
corpus/
online-boutique/ # Git submodule (GoogleCloudPlatform/microservices-demo)
src/
schemas/
index/
examples/


The `online-boutique` repository is included as a Git submodule and serves as the analysis corpus.

The corpus is treated as read-only static data. All structural knowledge is derived deterministically.

---

## Setup

Clone the repository:

git clone https://github.com/g-dylan-cunningham/impactlens.git
cd impactlens

Initialize the corpus submodule:
git submodule update --init --recursive

Install dependencies:
npm install


### Running Analysis

Execute the CLI against a change input:

npm run analyze -- examples/change-01.json


The output is a structured JSON impact report validated against:

schemas/impact-report.schema.json


### All outputs must conform to the defined schema.
Build Index (Week 2+)

When implemented:

npm run build:index


### This will generate:
index/services.json   # detected services
index/deps.json       # inferred dependency edges
index/docs.json       # extracted documentation metadata

The indexing layer is fully deterministic and forms the structural foundation for later reasoning.

## Design Principles
Deterministic indexing before AI reasoning

Strict schema enforcement for output stability

Evidence-backed claims

Version-pinned corpus for reproducibility

Clear separation between ingestion, indexing, and reasoning

Explainable heuristics over opaque magic

Long-Term Vision

ImpactLens aims to model how real-world distributed systems evolve when changes occur. Rather than attempting perfect runtime simulation, it focuses on building structured, explainable impact reports from static signals — mirroring the way engineers reason about risk during code review.

## The project is intentionally layered:
Structural indexing (services, dependencies, docs)

Change classification

Deterministic impact inference

AI-assisted reasoning grounded in evidence

Evaluation and confidence calibration

## License
MIT