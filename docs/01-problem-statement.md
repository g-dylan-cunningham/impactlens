## Problem
In a microservices codebase, the impact of a single change is often non-obvious because behavior is distributed across services, configs, and deployment artifacts. Reviewers and authors must reason about transitive dependencies and failure modes with incomplete or outdated documentation. This tool aims to produce a structured “impact report” for a proposed change, backed by evidence from the repository.

## User
An engineer authoring or reviewing a change who wants faster, more reliable answers to:
- What services are directly affected?
- What services may be affected transitively?
- What are the most likely risk areas and validation steps?

## Inputs
A “change event” describing intended modifications. v1 supports a list of changed files plus optional metadata.
Later versions may ingest git diffs and PR metadata, but the reasoning engine consumes a normalized change event.

## Outputs
A machine-readable impact report containing:
- Directly impacted services
- Transitively impacted services (via dependency graph)
- Evidence citations (files/paths/snippets) for each claim
- Risk flags with severity
- Recommended validation steps (tests/checks)
- Confidence score and limitations

## Non-goals
- Perfect correctness or completeness
- Runtime tracing or distributed tracing integration
- Deploying or running the target system (Docker/K8s)
- Modifying the corpus codebase

## Constraints
- Repository corpus only (static analysis of files)
- Deterministic indexing and dependency inference as the baseline
- Any LLM-generated content must be grounded with citations or marked low confidence
