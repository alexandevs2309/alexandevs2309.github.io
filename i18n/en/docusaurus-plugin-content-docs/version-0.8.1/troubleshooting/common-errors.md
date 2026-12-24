---
sidebar_position: 2
title: 'Common errors'
description: 'Common BASILISCO 0.8.1 errors with symptoms, likely causes, and step-by-step fixes'
---

# Common errors

This page collects typical failures when installing, running, or configuring BASILISCO 0.8.1. Each case includes symptoms, likely cause, and a concrete fix.

## 1) "command not found: basilisco" (or `bsk`)

### Symptom
The terminal does not recognize `basilisco` or `bsk`.

### Likely causes
- The binary is not installed.
- The binary is installed, but its folder is not on `PATH`.
- You installed it in one terminal and did not open a new session.

### Fix
```bash
# Check if the binary exists in PATH
which basilisco
which bsk

# If you have it in a local folder, try running it directly
./basilisco --version
```

If you installed manually from `.tar.gz`, move the binaries to a PATH location:

```bash
sudo mv basilisco /usr/local/bin/
sudo mv bsk /usr/local/bin/
```

Then open a new terminal and verify:

```bash
basilisco --version
```

## 2) Unsupported extension (`.nx`) or invalid file

### Symptom
Running a file with `.nx` (or another unsupported extension) fails. Unsupported extension corresponds to **exit code 2**.

### Likely cause
You used an unsupported extension.

### Fix
Rename the file to `.bsk`:

```bash
mv program.nx program.bsk
basilisco run program.bsk
```

### Note about `.nexo`
`.nexo` is a **legacy** extension: accepted, but it emits a warning. Prefer migrating to `.bsk`.

## 3) Syntax or type error (exit code 1)

### Symptom
`basilisco run` or `basilisco analizar` fails with a syntax/type error.

### Likely causes
- Syntax error (missing braces, quotes, or parentheses).
- Undefined identifiers.
- Incompatible types in an operation or return.

### Fix
Start by analyzing without running:

```bash
basilisco analizar file.bsk
```

Fix the first reported error and analyze again. Then run:

```bash
basilisco run file.bsk
```

Typical example (unquoted text):

```bsk
# Wrong
mostrar Hola

# Correct
mostrar "Hola"
```

## 4) Confusion between `analizar` and `run`

### Symptom
It looks like "nothing happened" or you expected execution.

### Likely cause
You used `analizar`/`check`, which only validates.

### Fix
- Use `basilisco analizar` to validate.
- Use `basilisco run` to execute.

```bash
basilisco analizar hello.bsk
basilisco run hello.bsk
```

## 5) Problems with `basilisco.toml` or dependencies (exit code 3)

### Symptom
Commands like `instalar`, `build`, `add`, `remove`, or `update` fail with manifest/dependency errors.

### Likely causes
- Malformed `basilisco.toml`.
- TOML structure not supported by the subset parser.
- Inconsistent lockfile/dependency state.

### Fix
1. Inspect the manifest:
   ```bash
   cat basilisco.toml
   ```
2. Reduce to a known minimal manifest:
   ```toml
   [paquete]
   nombre = "mi_proyecto"
   version = "0.1.0"
   ```
3. Retry:
   ```bash
   basilisco instalar
   ```
4. If you were managing dependencies, use CLI commands (`add/remove/update`) and review changes in `basilisco.toml` and `basilisco.lock`.

## 6) `basilisco doctor` shows missing tools

### Symptom
`doctor` reports missing `rustc`, `cc`, `node`, or the wasm target.

### Likely cause
The tool is not installed (or not on `PATH`).

### Fix
- If you only run precompiled binaries for `.bsk`, you may **not** need `rustc`.
- If you compile from source or use `cargo install`, install Rust 1.94+.
- If your flow needs native compile/link, install `cc` (build tools).

```bash
basilisco doctor
rustc --version
cc --version
node --version
```

## 7) Editor cannot find `basilisco` or shows no diagnostics

### Symptom
VS Code (or another editor) does not format, analyze, or connect LSP.

### Likely causes
- The binary is not on the GUI/editor `PATH`.
- `basilisco.executable` points to the wrong path.
- LSP/DAP (experimental) failed to start.

### Fix
1. Check the binary in terminal:
   ```bash
   basilisco --version
   basilisco doctor
   ```
2. Set an explicit path in VS Code:
   ```json
   {
     "basilisco.executable": "/full/path/to/bsk"
   }
   ```
3. Test LSP manually:
   ```bash
   basilisco lsp
   ```
4. If you use `.nexo`, rename to `.bsk` to avoid confusion.

## 8) Program behaves differently depending on engine

### Symptom
Result/failure changes between VM and Tree-Walk.

### Likely cause
Engine/runtime path differences, or an edge case.

### Fix
Compare explicitly:

```bash
basilisco run --motor=vm file.bsk
basilisco run --motor=arbol file.bsk
```

Record:
- version (`basilisco --version`);
- exact command;
- result on each engine;
- minimal reproducible file.

This helps a lot when diagnosing/reporting.

## 9) "I don't know if it's my code or my installation"

### Quick sequence

```bash
basilisco --version
basilisco doctor
basilisco analizar file.bsk
basilisco run file.bsk
```

If `doctor` looks fine and `analizar` fails, the issue is likely in code/manifest/entry. If even `--version` fails, it's an installation/PATH issue.
