# Guiones de tutoriales — BASILISCO

Guiones listos para grabar (video o narración en vivo) derivados de la ruta
`/learn` de la web. Cada episodio: gancho → código en pantalla → explicación
en lenguaje llano → error típico en vivo → reto → cierre.

Reglas de producción (aplican a todos los episodios):

- **Sin jerga en los primeros 60 segundos**: nada de VM, MIR, LSP, ADR.
  Lo técnico va al final o enlazado, nunca como puerta de entrada.
- **Código siempre verificado** en 0.8.1 antes de grabar (salidas reales).
- **Muestra el error típico en vivo** y arréglalo: es lo que más enseña.
- Si algo es experimental, dilo en una frase (“esto es experimental, lo
  marcamos cuando aparezca”) y sigue: no convertir el tutorial en un aviso.
- Duración objetivo: 3–6 minutos por episodio.

Formato de los guiones: **Tiempo | En pantalla | Dices**.

---

## Serie completa (mapa de episodios)

| # | Episodio | Gancho (frase inicial) | Código verificado | Error típico a mostrar |
|---|----------|------------------------|-------------------|------------------------|
| 1 | Tu primer programa, sin instalar nada | «Vas a ejecutar tu primer programa en BASILISCO en menos de un minuto, sin instalar nada.» | `mostrar "Hola desde BASILISCO"` → `Hola desde BASILISCO` | Quitar las comillas → error léxico |
| 2 | Instálalo en tu máquina | «Ya lo probaste en el navegador; ahora ejecútalo en tu ordenador.» | `basilisco run hola.bsk` | Archivo `.nx` → error código 2 |
| 3 | Variables y tipos: el truco del `0.1 + 0.2` | «En casi todos los lenguajes da un número feo. En BASILISCO da `0.3`. Mira por qué.» | `mostrar 0.1 + 0.2` → `0.3`; `mostrar 0.1e0 + 0.2e0` → `0.30000000000000004` | `var r: real = 3.14` → E1004 (es `decimal`, no `real`) |
| 4 | Decisiones con `si` | «Que el programa decida según tus datos.» | Condicional mayor/menor de edad con `si`/`sino` | Condición no booleana (`si 1`) |
| 5 | Bucles con `mientras` | «Repetir sin escribir lo mismo diez veces.» | Contador con `mientras` (0, 1, 2) | Olvidar incrementar el contador (bucle infinito: mostrar con cuidado y cortar) |
| 6 | Funciones: tu código con nombre propio | «Empaqueta pasos y llámalos cuando quieras.» | `funcion saludar(nombre) { retornar "Hola, " + nombre }` | Llamar sin paréntesis o devolver sin `retornar` |
| 7 | Colecciones: listas | «Varias cosas en una sola variable.» | `[8, 6, 10, 8]`, índice `[0]`, `longitud(...)` | Índice fuera de rango |
| 8 | Módulos: reparte tu programa | «Un archivo por tema, y cada uno exporta lo suyo.» | `usar "lib/saludos.bsk" { saludar }` con `publico` | Importar algo no `publico` |
| 9 | Errores con `intentar`/`rescatar` (experimental) | «Que falle sin romperse: captura el error y decide.» | Dividir entre cero dentro de `intentar` | Olvidar cerrar el bloque |
| 10 | Avanzado: structs, genéricos y `coincidir` (experimental) | «Tipos con nombre propio y decisiones por forma.» | `tipo Opcion<T>` + `coincidir` (verificar contra 0.8.1 antes de grabar) | Caso sin cubrir en `coincidir` |
| 11 | Concurrencia: tareas y canales (experimental) | «Dos cosas a la vez, hablando por un canal.» | `crear_canal`, `iniciar_tarea`, `enviar`, `recibir`, `cerrar_canal` (+ next: `cancelar_tarea`, timeout en `recibir`, `esperar_todas_tareas`) | No cerrar el canal (el receptor espera para siempre) |
| 12 | Interoperabilidad: llama a C con FFI (experimental) | «Usa una librería C desde BASILISCO.» | `cargar_ffi`/`llamar_ffi`/`descargar_ffi` | Nombre de biblioteca incorrecto |

---

## Episodio 1 (piloto completo): Tu primer programa, sin instalar nada

**Duración objetivo:** ~4 minutos · **En pantalla:** home de la web → Playground

| Tiempo | En pantalla | Dices |
|--------|-------------|-------|
| 0:00 | Portada / código oculto | «Vas a ejecutar tu primer programa en BASILISCO en menos de un minuto, sin instalar nada y sin conocer nada antes. Solo necesitas el navegador.» |
| 0:15 | Abres `alexandevs2309.github.io` → botón **Pruébalo sin instalar** | «Entramos en la web oficial y pulsamos **Pruébalo sin instalar**. Esto es el Playground: un editor en el navegador que ejecuta programas BASILISCO de verdad.» |
| 0:40 | Playground cargando; si tarda, se ve «Despertando el servicio…» | «Si es la primera vez, puede tardar hasta un minuto: el servidor duerme cuando nadie lo usa y despierta con tu visita. Es normal, espera a que diga “Ejecución real disponible”.» |
| 1:00 | Escribes el código línea a línea | «Escribo una sola línea: `mostrar "Hola desde BASILISCO"`. `mostrar` significa “imprime esto”. Y el texto va entre comillas dobles, como en casi todos los lenguajes.» |
| 1:25 | Pulsas Ejecutar; aparece la salida | «Ejecuto… y ahí está: “Hola desde BASILISCO”. Acabas de ejecutar un programa real, compilado en un servidor, sin tocar tu ordenador.» |
| 1:50 | Cambias el texto y vuelves a ejecutar | «Tu turno: cambia el texto por tu nombre y ejecuta otra vez. ¿Ves? Ya estás programando: has cambiado el dato y el programa obedece.» |
| 2:20 | Borras las comillas → ejecutas → error | «Ahora el error típico a propósito: quito las comillas. Ejecuto… y falla. ¿Por qué? Porque sin comillas, `Hola` no es un texto: es el nombre de una variable que no existe. Las comillas le dicen al lenguaje “esto es texto literal”.» |
| 3:00 | Vuelves a poner las comillas → sale bien | «Las vuelvo a poner y funciona. Regla para llevarse: **texto, siempre entre comillas**.» |
| 3:30 | Muestras un segundo ejemplo precargado | «Y si quieres ver algo más serio, el Playground trae ejemplos guardados, como uno que calcula el promedio de unas notas y da `8`. Ábrelo y ejecútalo: es el mismo lenguaje, con funciones y bucles.» |
| 4:00 | Cierre: pantalla con el título del episodio 2 | «En el siguiente episodio lo instalamos en tu máquina y lo ejecutamos en local, con `basilisco run`. Enlace en la descripción. Nos vemos ahí.» |

**Notas de grabación (Ep. 1):**

- Si el servicio está dormido al grabar, el aviso “Despertando…” es parte del
  contenido: déjalo en pantalla y narra la espera (no cortes).
- No expliques VM, MIR, tipos ni estado del proyecto en este episodio.
  Si preguntan “¿y esto es estable?”, una frase: «La sintaxis básica que
  estamos usando es la parte estable del lenguaje; el resto lo iremos
  viendo episodio a episodio.»

---

## Episodio 3 (guión breve): Variables y tipos — el truco del `0.1 + 0.2`

| Tiempo | En pantalla | Dices |
|--------|-------------|-------|
| 0:00 | `mostrar 0.1 + 0.2` listo para ejecutar | «En casi todos los lenguajes esto da `0.30000000000000004`. En BASILISCO da `0.3`. Lo ejecutamos y vemos por qué — y cuándo NO da exacto.» |
| 0:20 | Ejecutas; salida `0.3` | «`0.3`, limpio. No es magia: `0.1` y `0.2` aquí son del tipo `decimal`, que guarda los números en base diez, como escribimos en papel. Para dinero y medidas, esto es lo que quieres.» |
| 1:10 | Escribes `mostrar 0.1e0 + 0.2e0`; ejecutas → `0.30000000000000004` | «Pero ojo: si escribo los números con exponente, `0.1e0`, ya no son `decimal`: son `real`, que es el punto flotante binario de toda la vida… y vuelve el número feo. Mismo programa, dos tipos.» |
| 2:10 | `var r: real = 3.14` → error E1004 | «Error típico: declaro `real` y le doy `3.14`… y me rechaza: “se esperaba real, se obtuvo decimal”. No es un capricho: son tipos distintos y no se convierten solos.» |
| 2:50 | `var r: real = 3.14e0` y `a_real("3.14")` funcionan | «La salida: un literal con exponente, o convertir con `a_real`. Y para `decimal`, `a_decimal`. Tres tipos numéricos: `entero`, `decimal` exacto y `real` rápido.» |
| 3:40 | Cierre | «Regla práctica: dinero y medidas → `decimal`. Magnitudes enormes o científicas → `real`. Enteros → `entero`. En el próximo episodio: que el programa decida con `si`.» |

---

## Episodio 2: Instálalo en tu máquina

**Duración objetivo:** ~4 minutos · **En pantalla:** terminal local

| Tiempo | En pantalla | Dices |
|--------|-------------|-------|
| 0:00 | Terminal vacía | «Ya ejecutaste tu primer programa en el navegador. Ahora lo mismo, pero en tu ordenador: instalar BASILISCO y correr un archivo tuyo.» |
| 0:20 | Pegues el comando de instalación (Linux/macOS) | «En Linux o macOS, este comando descarga el instalador oficial y lo ejecuta: `curl -fsSL https://alexandevs2309.github.io/get-basilisco.sh \| bash`. En Windows, el equivalente en PowerShell está en la misma página de descargas.» |
| 0:50 | `basilisco --version` → `BASILISCO 0.8.1` | «Verifico que quedó instalado: imprimo la versión. También puedes usar el alias corto `bsk`: misma herramienta, nombre más corto.» |
| 1:20 | Creas `hola.bsk` con el `mostrar` del episodio 1 | «Creo el archivo `hola.bsk` con la misma línea del episodio anterior. La extensión importa: `.bsk` es la canónica.» |
| 1:50 | `basilisco run hola.bsk` → sale el saludo | «Ejecuto con `run`… y sale mi saludo, ejecutado en local. Esto es todo: BASILISCO es un archivo de texto y un comando.» |
| 2:30 | Error en vivo: renombras a `hola.nx` y ejecutas | «El error típico: si uso la extensión `.nx`, falla con código 2. No está soportada. Vuelvo a `.bsk` y funciona. Además: `analizar` valida sin ejecutar, y `formatear` ordena tu código — tres comandos que usarás a diario.» |
| 3:40 | Cierre | «Ya tienes el entorno. En el próximo episodio, el truco que más sorprende: por qué `0.1 + 0.2` da `0.3` exacto.» |

**Notas (Ep. 2):** graba la instalación real en una máquina limpia si puedes.
En Windows muestra el comando de PowerShell (`irm ... | iex`) en una línea.

---

## Episodio 4: Decisiones con `si`

**Duración objetivo:** ~4 minutos · **Código verificado:** salida `mayor de edad`

| Tiempo | En pantalla | Dices |
|--------|-------------|-------|
| 0:00 | Código listo (sin ejecutar) | «Hasta ahora el programa hacía siempre lo mismo. Ahora va a decidir: si tienes 18 o más, dice una cosa; si no, otra.» |
| 0:20 | Escribes y ejecutas | «Escribo la edad, 20. La instrucción `si` pregunta: ¿`edad >= 18`? Como es verdadero, ejecuta el primer bloque: “mayor de edad”.» |
| 1:10 | Cambias `edad` a 15 y ejecutas | «Cambio la edad a 15… y ahora el `sino` toma el control: “menor de edad”. Un solo programa, dos caminos.» |
| 2:00 | Muestra la forma `sino si` con notas | «Con varias opciones encadeno `sino si`: excelente, bueno, o a mejorar. Cada condición se evalúa en orden hasta la primera verdadera.» |
| 2:50 | Error en vivo: `si 1 { ... }` | «El error típico: poner un número donde va una condición. `si` exige un verdadero/falso, no un número. Si escribes `si 1`, el analizador se queja — justo para esto sirve `basilisco analizar` antes de ejecutar.» |
| 3:40 | Cierre | «Con `si` tu programa ya reacciona a los datos. Siguiente episodio: repetir acciones sin copiar y pegar, con `mientras`.» |

Código del episodio (verificado):

```bsk
sea edad = 20
si edad >= 18 {
  mostrar "mayor de edad"
} sino {
  mostrar "menor de edad"
}
```

---

## Episodio 5: Bucles con `mientras`

**Duración objetivo:** ~4 minutos · **Código verificado:** salida `0`, `1`, `2`

| Tiempo | En pantalla | Dices |
|--------|-------------|-------|
| 0:00 | Código del contador listo | «Quiero mostrar 0, 1, 2… pero sin escribir `mostrar` tres veces. Para eso están los bucles.» |
| 0:25 | Ejecutas | «Creo un contador en cero. `mientras i < 3`, repito el bloque: muestro `i` y lo incremento en uno. Salida: cero, uno, dos. Cada vuelta, `i` cambió, hasta que ya no es menor que tres y el bucle termina.» |
| 1:40 | Explicas las dos piezas | «Dos piezas obligatorias en todo bucle: la condición que se repite… y que algo cambie dentro, o la condición nunca se vuelve falsa.» |
| 2:20 | Error en vivo (con cuidado): comentas el incremento y lo cortas a los 2 segundos | «Mira qué pasa si olvido incrementar: el programa se queda en cero para siempre. Esto es un bucle infinito — lo corto aquí porque en la vida real también tendrás que cortar el terminal.» |
| 3:10 | Restauras el incremento; mención breve | «Con el incremento, perfecto. Existe también `para cada` para recorrer listas, pero es experimental en 0.8.x: lo veremos con colecciones y lo marqué como tal.» |
| 3:50 | Cierre | «Ya decides y repites. Falta empaquetar: en el próximo episodio, funciones.» |

Código del episodio (verificado):

```bsk
sea i = 0
mientras i < 3 {
  mostrar i
  i = i + 1
}
```

---

## Episodio 6: Funciones

**Duración objetivo:** ~5 minutos · **Código verificado:** salida `Hola, mundo`

| Tiempo | En pantalla | Dices |
|--------|-------------|-------|
| 0:00 | La función `saludar` escrita, sin ejecutar | «Una función es un trozo de código con nombre propio: lo defines una vez y lo llamas cuando quieras, con datos distintos.» |
| 0:30 | Ejecutas y señalas cada parte | «`funcion saludar(nombre)`: define una función llamada `saludar` que recibe un dato, `nombre`. Dentro, `retornar` devuelve el saludo armado. Abajo llamo: `mostrar saludar("mundo")` — sale “Hola, mundo”.» |
| 1:40 | Llamas dos veces con nombres distintos | «La llamo otra vez con otro nombre y con otro: mismo código, datos distintos. Eso es reutilizar.» |
| 2:30 | Añades tipos a la firma (`nombre: texto -> texto`) | «Si quiero, le pongo tipos: el parámetro es `texto` y devuelve `texto`. El analizador ahora cazará errores como pasarle un número donde va texto. Tipar es ponerle un contrato a la función.» |
| 3:40 | Error típico: llamas sin paréntesis | «Error típico de principiante: escribir el nombre sin paréntesis. Una función se *llama* con paréntesis, aunque no reciba nada. Lo dejo escrito: sin paréntesis no hay llamada.» |
| 4:30 | Cierre | «Funciones = piezas con nombre. En el próximo episodio, guardar muchos datos en una sola variable: las listas.» |

Código del episodio (verificado):

```bsk
funcion saludar(nombre) {
  retornar "Hola, " + nombre
}
mostrar saludar("mundo")
```

---

## Episodio 7: Colecciones — listas

**Duración objetivo:** ~5 minutos · **Código verificado:** `notas[0]` → `8`, `longitud(notas)` → `4`

| Tiempo | En pantalla | Dices |
|--------|-------------|-------|
| 0:00 | Lista de notas en pantalla | «Guardar una nota es fácil. ¿Y guardar veinte? Para eso están las listas: una variable con muchos valores dentro.» |
| 0:30 | Creas la lista y accedes por índice | «Escribo `[8, 6, 10, 8]`. Cada elemento tiene una posición empezando en cero: `notas[0]` es el 8. Cero, no uno — es la convención de casi todos los lenguajes.» |
| 1:30 | `longitud(notas)` → `4` | «`longitud` me dice cuántos elementos hay: cuatro. Con eso ya puedo recorrer la lista entera con un bucle, como en el episodio anterior.» |
| 2:40 | Error típico: `notas[9]` | «¿Y si pido la posición 9? Error de índice fuera de rango. Por eso combino el bucle con `longitud`: pregunto primero cuántos hay.» |
| 3:30 | Recorrido completo con `mientras` (el promedio del episodio canónico) | «Juntando todo: recorro la lista sumando y cuento elementos. El promedio de estas notas es un ocho — el ejemplo completo está en la documentación si quieres el código entero.» |
| 4:30 | Cierre | «Listas para guardar, índices para acceder, `longitud` para no pasarte. Siguiente episodio: repartir tu programa en archivos con módulos.» |

---

## Episodio 8: Módulos — `usar` y `publico`

**Duración objetivo:** ~5 minutos · **En pantalla:** dos archivos en local (el Playground es de un solo archivo: este episodio se graba en terminal)

| Tiempo | En pantalla | Dices |
|--------|-------------|-------|
| 0:00 | Carpeta del proyecto con `lib/` | «Cuando tu programa crece, un solo archivo se vuelve un cajón desastre. La solución: un archivo por tema, que se “usa” desde el principal.» |
| 0:30 | Creas `lib/saludos.bsk` con `publico funcion saludar...` | «En `lib/saludos.bsk` defino el saludo y lo marco `publico`: eso significa “esto se puede usar desde fuera”. Lo que no marco público se queda privado dentro del archivo.» |
| 1:40 | En `hola.bsk`: `usar "lib/saludos.bsk" { saludar }` y llamas | «En mi programa principal importo solo lo que necesito, por nombre: `usar "lib/saludos.bsk" { saludar }`. Y llamo a `saludar` como siempre. Funciona.» |
| 2:50 | Alternativa con alias | «Hay otra forma: importar el módulo entero con un alias, `usar "lib/saludos.bsk" como saludos`, y llamar `saludos.saludar(...)`. Útil cuando son muchas cosas o para que se vea de dónde viene cada llamada.» |
| 3:50 | Error típico: importar una función no pública | «Y el error típico: intentar importar algo que no marqué `publico`. El sistema te lo va a rechazar — la privacidad aquí no es decoración, es la frontera del módulo.» |
| 4:40 | Cierre | «Archivos por tema, lo público explícito, y `usar` para conectar. En el próximo episodio: qué pasa cuando algo falla a mitad de camino.» |

---

## Episodio 9: Errores con `intentar`/`rescatar` (experimental)

**Duración objetivo:** ~4 minutos · **Código verificado:** captura y muestra `capturado`

| Tiempo | En pantalla | Dices |
|--------|-------------|-------|
| 0:00 | `mostrar 1 / 0` listo | «Dividir entre cero es el fallo clásico. Sin protección, el programa muere ahí. Hoy lo capturamos.» |
| 0:30 | Ejecutas sin protección → error | «Sin red: el programa se cae con el error. Bien para aprender, mal para un programa real.» |
| 1:20 | Envuelves en `intentar { ... } rescatar e { ... }` y ejecutas | «Ahora envuelvo lo peligroso en `intentar`, y capturo el error en `rescatar`: si algo falla dentro, salto ahí en vez de morir, y puedo mostrar un mensaje controlado. Acabo de capturar incluso la división entre cero.» |
| 2:30 | Añades `finalmente` para limpieza | «Y esto es experimental en 0.8.x, así que lo marco: existe además un bloque `finalmente`, pensado para limpieza que debe correr siempre. Lo muestro, pero no construyas tu programa asumiendo que nunca cambiará.» |
| 3:30 | Cierre | «Regla del episodio: lo riesgoso va dentro de `intentar`, y el programa decide qué hacer con el error. Siguientes episodios: lo avanzado.» |

**Nota de grabación (Ep. 9):** en algunos entornos verás un aviso en stderr
del tipo “motor VM falló… usando Tree-Walk” junto a la salida correcta.
Recorta esa línea en edición o explícala en una frase; no es un fallo del
ejemplo (la salida es la esperada).

Código del episodio (verificado):

```bsk
intentar {
  mostrar 1 / 0
} rescatar e {
  mostrar "capturado"
}
```

---

## Episodio 10: Avanzado — structs, genéricos y `coincidir` (experimental)

**Estado: guión pendiente de verificar fragmentos antes de grabar.**
La sintaxis de tipos (`tipo ...`) y `coincidir` es experimental en 0.8.x
con cobertura variable por motor: antes de grabar, ejecuta cada fragmento
en tu versión instalada (o en el Playground) y quédate solo con lo que
salga bien. Estructura sugerida:

1. Gancho: «Hasta ahora los datos eran sueltos. Hoy les damos forma propia.»
2. Un `tipo` simple con campos y acceso `punto.x` (verificar).
3. `coincidir` sobre un enum simple, cubriendo todos los casos.
4. Error típico: dejar un caso sin cubrir.
5. Cierre marcando claramente: experimental, cobertura variable.

---

## Episodio 11: Concurrencia — tareas y canales (experimental)

**Duración objetivo:** ~5 minutos · **Código verificado:** canal con buffer, salidas `10` y `20`

| Tiempo | En pantalla | Dices |
|--------|-------------|-------|
| 0:00 | Canal creado en pantalla | «A veces quieres que dos trozos de tu programa avancen a la vez y se pasen datos. Hoy: tareas que trabajan y un canal por el que se hablan.» |
| 0:30 | `crear_canal(2)`, dos `enviar`, dos `recibir` → `10`, `20` | «Primero lo simple: creo un canal con espacio para dos mensajes, envío el 10 y el 20, y los recibo en orden. Primero en entrar, primero en salir: una cola.» |
| 1:50 | Lanza una tarea que envía y cierra el canal | «Ahora una tarea en segundo plano produce los valores y cierra el canal al terminar. Cerrar el canal es la señal de “no hay más”. Este modelo es experimental en 0.8.x: lo marcamos y seguimos.» |
| 3:00 | Espera la tarea y muestra el resultado | «Y espero a la tarea para recoger su resultado y enterarme si falló. Canal para los datos, espera para el final: dos señales distintas.» |
| 3:50 | Limitaciones en una frase | «Lo que sigue sin haber, para que no lo busques: cancelación forzosa (marcar una tarea no la mata), timeout en `esperar_tarea`, ni forma de esperar varios canales a la vez. En desarrollo (next) sí hay cancelación cooperativa, timeout en `recibir` y join explícito; lo marco como experimental. Diseña protocolos simples y cierra siempre el canal.» |
| 4:30 | Cierre | «Productor, consumidor, cierre explícito. Último episodio de la serie: hablar con C.» |

Código del episodio (verificado):

```bsk
sea canal = crear_canal(2)
enviar(canal, 10)
enviar(canal, 20)
mostrar recibir(canal)
mostrar recibir(canal)
```

---

## Episodio 12: Interoperabilidad — llama a C con FFI (experimental)

**⚠️ Estado al escribir este guión: especificación corregida, grabación local.**
La spec (`10-especificacion/ffi-abi.md`, commit `6f4c177`) ya usa el ejemplo
verificado en las pruebas del prototipo (`prototipo/tests/ffi.rs`:
`llamar_ffi(lib, "area_circulo", [1.0], "real")`): biblioteca propia
`libffi_ejemplo.so` con `sumar`/`al_cuadrado`, handle `lib` y lista literal
`[64.0]`. Ojo: el backend desplegado del Playground (Render) todavía
rechaza las listas literales en `llamar_ffi` (es una versión anterior):
para grabar este episodio usa una terminal local con la librería compilada
como en la spec, o redespliega primero `bsk-exec` desde `main`. Estructura
sugerida:

1. Gancho: «¿Y si necesitas una función que ya existe en C?»
2. Carga la biblioteca, llama una función escalar, muestra el resultado.
3. Límites claras en una frase: es experimental, sin sandbox — el código
   C corre con los permisos de tu proceso.
4. Cierre de la serie: repaso de lo construido episodio a episodio.

