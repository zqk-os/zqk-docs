---
name: arch-design
description: "Package boundaries, 3-tier layering model, ADR governance, and quarantine enforcement."
kernel_source: ASK-COMMUNITY-ARCH-DESIGN
seal_hash: d198b570307c2ab29642b6be0f7903ca3a845a3c3a20407bb8b09f6eca7f69e1
seal_version: 2.0.0
seal_issuer: system:agent-onboard
seal_date: 2026-11-01T13:05:39Z
---

# System Architecture and Package Boundary Design

## Objective
Govern architectural evolution, maintain clean package boundaries, and prevent cyclic dependencies.

## Architectural Guidelines
1. **3-Tier Layering Model**:
   - Layer 1 (Microkernel): Pure graph, plane routing, IPC, scheduler (`pkg/kernel`).
   - Layer 2 (Standard Library): Core DNA governance schema (`pkg/dna`).
   - Layer 3 (Profiles/Apps): Domain specializations (`pkg/profiles`).
2. **Quarantine Enforcement**:
   - AST compilers, macros, and spec-driven generators must reside exclusively in `internal/codegen`.
   - Runtime packages must never import quarantined internal packages.
3. **Architectural Decision Records (ADRs)**:
   - Document significant architectural changes with permanent epistemic lineage.
