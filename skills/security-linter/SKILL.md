---
name: security-linter
description: "Hardcoded path/permission checking, credential leaks, and CPCP boundary validation."
kernel_source: ASK-SYSTEM-SECURITY-LINTER
seal_hash: f0d203b26348bd7e0e536f32ec5ce5e3d4dd053e2f3725c53cf11cfd0650e154
seal_version: 2.0.0
seal_issuer: system:agent-onboard
seal_date: 2026-11-01T13:05:39Z
---

# System Security Linter Skill

## Objective
Detect and prevent security vulnerabilities, credential leaks, and boundary violations across the repository.

## Audit Checklist
1. **Permissions & Sockets**:
   - Verify UNIX domain sockets use 0600 permissions.
   - Detect unsafe temporary file creation outside managed scratch roots.
2. **Boundary Contracts**:
   - Verify Model Context Protocol (MCP) handlers enforce fail-closed authorization.
   - Validate CPCP boundary contracts for non-deterministic agents interacting with deterministic storage.
3. **Path Sanitization**:
   - Guard against directory traversal in file path inputs.
