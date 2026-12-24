---
sidebar_position: 3
title: 'Performance'
description: 'How to measure performance in BASILISCO 0.8.1 honestly: methodology, engine comparison, and limitations'
---

# Performance

This page explains how to evaluate performance in BASILISCO 0.8.1 without assuming unpublished results. The goal is a practical method to measure on your machine and compare changes with confidence.

## Important status (0.8.1)

- **No official benchmarks are published** for this documentation.
- VM/MIR is the default path and has a **basic optimizer**.
- Backends/features marked experimental **do not guarantee parity** of behavior or performance.
- Results depend heavily on hardware, OS, exact version, and system load.

## What to measure (and what not)

### Do measure
- Execution time of the same program with the same input.
- Difference between engines (`vm` vs `arbol`) in your environment.
- Impact of code changes (before/after).
- Analysis time (`analizar`) on larger projects.

### Avoid claiming
- "BASILISCO is faster than X" without reproducible benchmarks.
- One machine's results as universal.
- Improvements based on a single run.

## Minimum recommended methodology

### 1) Fix version and environment

```bash
basilisco --version
basilisco doctor
```

Record:
- exact version (e.g. `BASILISCO 0.8.1`);
- OS and architecture;
- CPU/RAM (at least roughly);
- whether the system was under load.

### 2) Use the same program and same input

Keep a reproducible test case (`.bsk`) and do not
change it during measurement.

### 3) Warm up and repeat

Run several times. The first run can be noisier due to system caches or process state.

Simple example with `time` (Linux/macOS):

```bash
time basilisco run --motor=vm prog.bsk
time basilisco run --motor=vm prog.bsk
time basilisco run --motor=vm prog.bsk
```

If you have `hyperfine`, better:

```bash
hyperfine 'basilisco run --motor=vm prog.bsk'
```

> `hyperfine` is not bundled with BASILISCO; it's an optional external tool.

## Compare engines (VM vs Tree-Walk)

BASILISCO can run with VM or Tree-Walk (`arbol`). Comparing them is useful for diagnosing regressions or behavior differences.

```bash
# VM/MIR (default)
time basilisco run --motor=vm prog.bsk

# Tree-Walk (alternative)
time basilisco run --motor=arbol prog.bsk
```

### How to interpret

- If **VM** and **arbol** differ a lot, record both (don't assume one "must" equal the other).
- If there is functional difference (different result), prioritize correctness before optimization.
- Use `--motor=arbol` as a contrast reference, not a performance promise.

## Measure analysis (not only execution)

On larger projects, validation time also matters:

```bash
time basilisco analizar prog.bsk
```

This separates:
- analysis/validation cost;
- execution/runtime cost.

## Checklist for a useful measurement

- [ ] Same BASILISCO version
- [ ] Same `.bsk` file and same input data
- [ ] Same engine (`--motor=vm` or `--motor=arbol`)
- [ ] Multiple runs (not just one)
- [ ] Similar machine conditions
- [ ] Results recorded with date and exact command

## Recording template (recommended)

```text
Date:
Version: BASILISCO 0.8.1
OS/Arch:
CPU/RAM:
Command:
Engine: vm / arbol
Time (run 1):
Time (run 2):
Time (run 3):
Notes:
```

## Warning signs (when it's not pure performance)

| Signal | What to check |
|--------|---------------|
| Different result between engines | Functional correctness first (`analizar`, minimal repro) |
| Time spikes only sometimes | System load, I/O, background processes |
| Slow command startup | PATH/antivirus (platform-dependent) or real startup cost; measure several times |
| Fails before execution | May be syntax/manifest error (not performance) |

## Summary

For 0.8.1, the right stance is: **measure locally, repeat, compare engines, and document context**. Without published benchmarks, the valid evidence is what you can reproduce in your environment.
