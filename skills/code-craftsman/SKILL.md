---
name: code-craftsman
description: "TDD workflow, idiomatic Go implementation, resource hygiene, and clean PR preparation."
kernel_source: ASK-COMMUNITY-CODE-CRAFTSMAN
seal_hash: a76ec89520f7242aacf7ee608862ac2df9fd6c3dc7f5ae3f5906a02e8565634c
seal_version: 2.0.0
seal_issuer: system:agent-onboard
seal_date: 2026-12-04T18:47:12Z
---

# Software Engineering and Code Craftsmanship

## Objective
Execute implementation tasks with high structural rigor, complete test coverage, and strict resource hygiene.

## Workflow Protocol
1. **Pre-Implementation Verification**:
   - Run existing test suites (`go test -v ./...`) before writing new code.
   - Inspect active policies (`zqk object list policy`).
2. **Test-Driven Development (TDD)**:
   - Write unit tests demonstrating the desired behavior or defect reproduction before writing production code.
   - Verify tests fail as expected, then write minimal code to achieve a green state.
3. **Resource & Go Hygiene (Enforced by `zqk-vet` & Pre-Commit)**:
   - Ensure all acquired files, sockets, and channels are explicitly closed using `defer`; use `pkg/paths` short unix socket helpers so macOS 104-byte `sun_path` limits are respected.
   - Use `pkg/utils/fileutil` instead of raw `os.*` file operations, `goroutinelabels.NewGoroutine(...).StartSimple(...)` instead of naked `go func()`, and `testkit.ManagedCommand` in tests instead of unmanaged `exec.CommandContext`.
   - Avoid capacity arithmetic in `make()` (`alloc_size_overflow`), keep files `gofmt`-clean, and work in isolated worktrees (`zqk plan branch` / `git worktree add`) rather than switching branches in the primary tree under live daemons.
4. **Code Quality Gates & Native Primitives**:
   - Run `golangci-lint run ./...` and `zqk system validate-command-specs` whenever CLI specs or builders change (`parity: true`, `new_drift_count: 0`).
   - Register and bind tests natively via `zqk test discover`, `zqk test bind`, and `zqk test run --all` instead of unbound scripts.
   - Use native `zqk eval validate|run|matrix`, `zqk gate stage|review|approve|reject`, and `zqk new object-spec` before writing custom Python/shell harnesses.
   - Local LLM seats running `zqk agent execute` automatically spawn MCP with the `full` write-tool profile and honor LLM timeout precedence.
   - Stage changes on plan-scoped integration branches.
