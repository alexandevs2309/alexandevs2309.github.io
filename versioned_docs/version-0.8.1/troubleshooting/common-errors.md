---
sidebar_position: 2
title: 'Errores frecuentes'
description: 'Errores comunes en BASILISCO 0.8.1 con síntomas, causas probables y soluciones paso a paso'
---

# Errores frecuentes

Esta página reúne fallos típicos al instalar, ejecutar o configurar BASILISCO 0.8.1. Cada caso incluye síntomas, causa probable y una solución concreta.

## 1) "command not found: basilisco" (o `bsk`)

### Síntoma
La terminal no reconoce `basilisco` o `bsk`.

### Causas probables
- El binario no está instalado.
- El binario está instalado, pero la carpeta no está en `PATH`.
- Instalaste en una terminal y no abriste una nueva sesión.

### Solución
```bash
# Verifica si el binario existe en PATH
which basilisco
which bsk

# Si ya lo tienes en una carpeta local, prueba ejecutarlo directo
./basilisco --version
```

Si lo instalaste manualmente desde `.tar.gz`, mueve los binarios a una ruta en `PATH`:

```bash
sudo mv basilisco /usr/local/bin/
sudo mv bsk /usr/local/bin/
```

Luego abre una terminal nueva y verifica:

```bash
basilisco --version
```

## 2) Extensión no soportada (`.nx`) o archivo inválido

### Síntoma
Al ejecutar un archivo con extensión `.nx` (u otra no soportada), el comando falla. El caso de extensión no soportada corresponde a **código de salida 2**.

### Causa probable
Usaste una extensión no soportada.

### Solución
Renombra el archivo a `.bsk`:

```bash
mv programa.nx programa.bsk
basilisco run programa.bsk
```

### Nota sobre `.nexo`
`.nexo` es una extensión **legada**: se acepta, pero emite advertencia. Conviene migrar a `.bsk`.

## 3) Error de sintaxis o de tipos (código 1)

### Síntoma
`basilisco run` o `basilisco analizar` falla con un error de sintaxis/tipos.

### Causas probables
- Error de sintaxis (por ejemplo, faltan llaves, comillas o paréntesis).
- Uso de identificadores no definidos.
- Tipos incompatibles en una operación o retorno.

### Solución
Empieza por analizar sin ejecutar:

```bash
basilisco analizar archivo.bsk
```

Corrige el primer error reportado y vuelve a analizar. Luego ejecuta:

```bash
basilisco run archivo.bsk
```

Ejemplo típico (texto sin comillas):

```bsk
# Incorrecto
mostrar Hola

# Correcto
mostrar "Hola"
```

## 4) Confusión entre `analizar` y `run`

### Síntoma
Parece que "no pasó nada" o esperabas ejecución cuando no la hubo.

### Causa probable
Usaste `analizar`/`check`, que solo valida.

### Solución
- Usa `basilisco analizar` para validar.
- Usa `basilisco run` para ejecutar.

```bash
basilisco analizar hola.bsk
basilisco run hola.bsk
```

## 5) Problemas con `basilisco.toml` o dependencias (código 3)

### Síntoma
Fallan comandos como `instalar`, `build`, `add`, `remove` o `update` con errores relacionados al manifiesto o dependencias.

### Causas probables
- `basilisco.toml` mal formado.
- Se usó una estructura TOML no soportada por el parser de subconjunto.
- El lockfile o el estado de dependencias está inconsistente.

### Solución
1. Revisa el manifiesto:
   ```bash
   cat basilisco.toml
   ```
2. Simplifica a un manifiesto mínimo conocido:
   ```toml
   [paquete]
   nombre = "mi_proyecto"
   version = "0.1.0"
   ```
3. Reintenta el comando:
   ```bash
   basilisco instalar
   ```
4. Si estabas gestionando dependencias, usa los comandos del CLI (`add/remove/update`) y revisa los cambios en `basilisco.toml` y `basilisco.lock`.

## 6) `basilisco doctor` muestra herramientas faltantes

### Síntoma
`doctor` reporta que falta `rustc`, `cc`, `node` o el target wasm.

### Causa probable
No tienes instalada esa herramienta en el sistema (o no está en `PATH`).

### Solución
- Si solo usas binarios precompilados para correr `.bsk`, puede que **no** necesites `rustc`.
- Si vas a compilar desde fuente o usar `cargo install`, instala Rust 1.94+.
- Si el flujo requiere compilación/enlace nativa, instala `cc` (build tools).

```bash
basilisco doctor
rustc --version
cc --version
node --version
```

## 7) El editor no encuentra `basilisco` o no muestra diagnósticos

### Síntoma
VS Code (u otro editor) no formatea, no analiza o no conecta el LSP.

### Causas probables
- El binario no está en `PATH` del entorno gráfico/editor.
- `basilisco.executable` apunta a una ruta incorrecta.
- El LSP/DAP (experimental) falló al iniciar.

### Solución
1. Comprueba el binario en terminal:
   ```bash
   basilisco --version
   basilisco doctor
   ```
2. Configura ruta explícita en VS Code:
   ```json
   {
     "basilisco.executable": "/ruta/completa/a/bsk"
   }
   ```
3. Prueba el LSP manualmente:
   ```bash
   basilisco lsp
   ```
4. Si usas `.nexo`, renombra a `.bsk` para evitar confusiones.

## 8) El programa se comporta distinto según el motor

### Síntoma
El resultado o el fallo cambia entre VM y Tree-Walk.

### Causa probable
Diferencias de comportamiento entre motores/rutas de ejecución, o un caso límite.

### Solución
Compara explícitamente:

```bash
basilisco run --motor=vm archivo.bsk
basilisco run --motor=arbol archivo.bsk
```

Registra:
- versión (`basilisco --version`);
- comando exacto;
- resultado en cada motor;
- archivo mínimo reproducible.

Esto ayuda mucho al diagnosticar y reportar el problema.

## 9) "No sé si el problema es mi código o mi instalación"

### Solución rápida (secuencia corta)

```bash
basilisco --version
basilisco doctor
basilisco analizar archivo.bsk
basilisco run archivo.bsk
```

Si `doctor` se ve bien y `analizar` falla, el problema probablemente está en el código o en el manifiesto/entrada. Si incluso `--version` falla, el problema es de instalación/PATH.
