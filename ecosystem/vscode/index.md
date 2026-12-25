---
title: 'Extensión de VS Code'
description: 'Extensión oficial de BASILISCO en VS Code Marketplace: sintaxis, diagnósticos, LSP, DAP y formateo'
---

# Extensión de VS Code

> **Estado verificado:** Publicada en VS Code Marketplace (**v0.4.0**). La versión del repo (`editors/vscode-basilisco/`) también es 0.4.0.

La extensión oficial de BASILISCO para VS Code **sí está disponible** en Marketplace.

## Instalar

- **Marketplace:** [alexandevs.basilisco](https://marketplace.visualstudio.com/items?itemName=alexandevs.basilisco)
- **ID:** `alexandevs.basilisco`
- **Publicador:** `alexandevs`
- **Versión publicada:** `0.4.0`

```bash
code --install-extension alexandevs.basilisco
```

## Qué incluye

| Función | Estado |
|---------|--------|
| Resaltado de sintaxis (TextMate) | ✅ |
| Diagnósticos (LSP) | ✅ |
| Autocompletado / hover / ir a definición | ✅ |
| Referencias y símbolos | ✅ |
| Formateo | ✅ |
| Depuración (DAP) | ✅ |
| Snippets / plegado / CodeLens | ✅ |

## Requisito

Necesitas el binario `basilisco` o `bsk` instalado y disponible en PATH (o configurado en `basilisco.executable`).

```bash
basilisco --version
```

## Configuración

```json
{
  "basilisco.executable": "bsk"
}
```

`basilisco.path` existe como alias deprecado.
