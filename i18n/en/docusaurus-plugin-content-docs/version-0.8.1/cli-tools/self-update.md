---
sidebar_position: 5
title: 'self-update'
description: 'Update the BASILISCO binary with Ed25519 + SHA-256 verification and anti-downgrade protection'
---

# self-update

`self-update` (or `selfupdate`) updates the BASILISCO binary from the CLI itself. In 0.8.1 it is considered **experimental**, but includes important security checks.

## Usage

```bash
basilisco self-update
```

Alias/variant:

```bash
basilisco selfupdate
```

## What it does (0.8.1 design)

The `self-update` flow is designed to:

1. detect a new available version;
2. download the corresponding artifact;
3. verify integrity with **SHA-256**;
4. verify signature with **Ed25519**;
5. apply the update only if checks pass;
6. reject downgrades (**anti-downgrade** protection).

## Security guarantees (what to know)

| Mechanism | What it protects |
|-----------|------------------|
| SHA-256 | Downloaded file integrity (detects corruption/tampering) |
| Ed25519 | Authenticity (artifact comes from expected source) |
| Anti-downgrade | Prevents going back to an older version than installed |

If any verification fails, the update should not be applied.

## Before updating

Recommendations:

```bash
# Check current version
basilisco --version

# Check environment (optional but useful)
basilisco doctor
```

If you're behind a corporate proxy/firewall, make sure the system can reach the download endpoints used by the toolchain.

## After updating

Verify the version changed and the binary responds:

```bash
basilisco --version
bsk --version
basilisco doctor
```

If you have multiple installs on `PATH` (for example one in `/usr/local/bin` and another in `~/.cargo/bin`), confirm which one is running:

```bash
which basilisco
which bsk
```

## When to use manual update instead

Use manual installation (download from Releases) if:

- `self-update` fails due to network/proxy;
- you need a reproducible install in a controlled script;
- you want to manually verify published checksums;
- you prefer system package updates (`.deb`, `.msi`, etc.).

### Manual alternatives (examples)

**Linux (.deb):**
```bash
# Download the .deb from the release, then install
sudo dpkg -i basilisco_0.8.1_amd64.deb
```

**Linux (.tar.gz):**
```bash
tar -xzf basilisco-0.8.1-linux-x86_64.tar.gz
sudo mv basilisco /usr/local/bin/
sudo mv bsk /usr/local/bin/
```

You can also reinstall with Cargo (if you use Rust):

```bash
cargo install basilisco
```

## Troubleshooting

| Symptom | Likely cause | What to do |
|---------|--------------|------------|
| `self-update` fails due to network | No connection, DNS, proxy, or firewall | Retry, check network/proxy, or use manual install |
| Update is rejected | SHA-256/Ed25519 verification failed or downgrade attempt | Do not force install; download manually from Releases |
| "Updated" but `--version` didn't change | You're running another binary on `PATH` | Check `which basilisco` / `Get-Command basilisco` |
| Permission denied replacing binary | Binary is in a protected path | Run with proper permissions or reinstall to a user path |

## Good practices

- Update first on a dev machine, not directly in production.
- Save `basilisco --version` output before and after.
- If you maintain critical projects, test `basilisco analizar` and `basilisco run` on a minimal case after updating.

## See also

- [Installation](../getting-started/installation.md)
- [basilisco doctor](./doctor.md)
- [Troubleshooting](../troubleshooting/)
