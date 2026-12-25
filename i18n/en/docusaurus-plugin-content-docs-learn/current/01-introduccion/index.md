---
sidebar_position: 1
title: 'Introduction'
description: 'Your first BASILISCO program: write one line, run it, and see the output'
---

# Chapter 1: Introduction

## Objective

Write your first program and see it working — right here or in the [Playground](/playground), with nothing installed.

## Do it yourself

Paste this into the Playground (or save it as `hola.bsk` and run it with `basilisco run hola.bsk`):

```bsk
mostrar "Hola desde BASILISCO"
```

Expected output:

```text
Hola desde BASILISCO
```

## What did you just do?

- `mostrar` prints a value to the console.
- `"Hola desde BASILISCO"` is a **text**: it goes between double quotes.
- A BASILISCO program is simply a `.bsk` file with instructions like this, one after another.

That's all for now: you already wrote and ran a real program.

## And the rest of the language (in one line)

BASILISCO is an open-source language written in Spanish, in active development (0.8.1): there is a stable, well-tested part (the v0.4 profile) and experimental parts that we will flag when they appear. You do not need to know how it works inside to program; if you are curious, see [Project status](/status).

## Common mistakes

- Forgetting the quotes: `mostrar Hola` fails because bare `Hola` is a name, not text.
- "Experimental" does not mean "nonexistent": it means variable coverage; we will warn you in each chapter where it applies.

Next chapter: **Installation** — you can skip it and continue with [First program](/learn/primer-programa/) in the Playground; come back here when you want to install the tool on your machine.
