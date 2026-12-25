---
sidebar_position: 2
title: 'Installation'
description: 'Install BASILISCO 0.8.1 on Linux, macOS, or Windows and verify it with `doctor`.'
---

# Chapter 2: Installation

> **Just want to try it?** Skip this chapter: the [Playground](/playground) runs real code with nothing installed. Come back here when you want BASILISCO on your machine.

> **Status:** Available: .deb/.tar.gz Linux (certified), CI builds macOS ARM64/Windows x64, cargo, source

## Objective

Install BASILISCO 0.8.1 on Linux, macOS, or Windows and verify it with `doctor`.

## Explanation

On Linux x86_64 there are `.deb` (certified) and `.tar.gz` packages. On macOS Apple Silicon and Windows x64 there are unsigned CI builds (202). With Rust 1.94+: `cargo install basilisco`. Planned methods (Homebrew, apt, winget, Scoop) are not available yet — do not use them for now.

## Example

Save this code in a `.bsk` file and run it with `basilisco run file.bsk`:

```bsk
# file: verificar.bsk
mostrar "instalado"
```

## Expected output

```
instalado
```

## Common mistakes

- On macOS/Windows the unsigned binary may be blocked by the system: allow it manually
- Using "coming soon" managers as if they existed

Next chapter: **First program** (use the navigation below).
