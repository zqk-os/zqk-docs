---
name: context-compressor
description: "Distill complex swarm execution traces and change journals into compact decision states."
kernel_source: ASK-SYSTEM-CONTEXT-COMPRESSOR
seal_hash: f22c9ad130d3d70ec4d1be1fe6b67eb04689d1491cc6fef33e57d98ed19728ee
seal_version: 2.0.0
seal_issuer: system:agent-onboard
seal_date: 2026-11-01T13:05:39Z
---

# System Context Compressor Skill

## Objective
Condense multi-agent execution traces, change journals, and system checks into compact context buffers.

## Compression Methodology
1. **Trajectory Distillation**:
   - Extract critical branch decisions, file mutations, and gate validations.
   - Prune redundant polling loops, raw stderr dumps, and duplicate status queries.
2. **Entity Preservation**:
   - Preserve exact Object IDs (REQ, CRIT, BLI, TST, PRI, GOAL) and commit hashes.
   - Retain active blockers and next deterministic steps.
3. **Output Formatting**:
   - Format summaries using structured Markdown with bulleted invariant checklists.
