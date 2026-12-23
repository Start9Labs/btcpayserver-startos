# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Every cross-service address is a resolver in `startos/utils.ts`, with the host-id and port constants imported from the dependency packages, never written as literals.** Add a new one there rather than calling `sdk.host.getBridgeAddress` inline, and chain `.const()` in `main` / `.once()` in an action.
