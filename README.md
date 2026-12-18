# Patitas Motor v1.0

Motor de historiales clinicos de la clinica veterinaria Patitas. Guarda las atenciones de cada
mascota en una lista enlazada propia, simula la recepcion de un sabado con dos colas, permite
deshacer y rehacer correcciones con dos pilas y recorre un catalogo de servicios con recursion.
Todas las estructuras estan construidas desde cero (sin usar arreglos como contenedor principal).

## Como ejecutarlo

Requisito: Node.js (version LTS). Comprobacion: `node --version`. No hay que instalar nada.

```
node demo.js              # demostracion con las cinco secciones numeradas
node pruebas/todo.js      # pruebas de todas las estructuras (OK o FALLA)
node pruebas/nodos.js     # MiniReto 1: nodos enlazados a mano
node pruebas/lista.js     # MiniReto 2: los seis casos de insercion
node src/reporte.js       # MiniReto 4: historial, costo y ultima vacunacion por mascota
node src/simulacion.js    # MiniReto 6 y 8: simulacion de la recepcion y registro con correccion
```

Otras pruebas por MiniReto: `edicion.js` (3), `registro.js` (4), `cola.js` y `medir-cola.js` (5),
`recepcion.js` (6), `pila.js`, `editor.js` y `posiciones.js` (7), `integracion.js` (8),
`catalogo.js` (9), `servicios.js` (10), `recursion.js` y `medir-recursion.js` (11).
Todas se ejecutan con `node pruebas/<nombre>.js`.

## Estructura del proyecto

```
patitas-motor/
|-- demo.js                      demostracion final (cinco secciones)
|-- README.md                    este documento
|-- bitacora.md                  bitacora de uso de IA
|-- src/
|   |-- estructuras/             estructuras de datos genericas
|   |   |-- Nodo.js              dato + referencia al siguiente
|   |   |-- ListaEnlazada.js     cabeza, cola y tamanio
|   |   |-- Cola.js              FIFO
|   |   `-- Pila.js              LIFO
|   |-- dominio/                 logica de la clinica
|   |   |-- RegistroClinico.js   un Map: mascota -> su ListaEnlazada
|   |   |-- atenciones.js        las ocho atenciones de la muestra
|   |   |-- Recepcion.js         dos colas (urgencias y consultas)
|   |   |-- Editor.js            deshacer y rehacer con dos pilas
|   |   `-- catalogo.js          catalogo jerarquico y funciones recursivas
|   |-- formato.js               formato de pesos
|   |-- reporte.js               reporte clinico por mascota
|   `-- simulacion.js            simulacion de la recepcion con reloj
`-- pruebas/                     una prueba por MiniReto y todo.js
```

## Aviso sobre los datos

Los totales de la guia se respetan (Lola 275.000, Toby 265.000, Mia 280.000, esperas de la
simulacion, catalogo con 9 servicios y paquete de Cirugias de 702.000), pero estas partes se
reconstruyeron a partir de esos valores de control porque la tabla de Moodle no estaba a mano:
las atenciones de Toby y de Mia (`src/dominio/atenciones.js`), los tutores y motivos de las
llegadas (`src/simulacion.js`) y los precios de seis servicios del catalogo (`src/dominio/catalogo.js`).
Si Moodle trae otros valores, se reemplazan en esos tres archivos sin tocar las funciones.

## Diagramas

### MiniReto 1: tres nodos enlazados a mano

```
cabeza
  |
  v
[ Vacunacion | * ] --> [ Control de peso | * ] --> [ Limpieza dental | null ]
```

Si se corta el enlace que sale de la cabeza (`siguiente = null`), el recorrido imprime solo la
vacunacion y el costo total baja de 275.000 a 85.000. Los otros dos nodos siguen existiendo en
memoria, pero ya no son alcanzables desde la cabeza: el `while` solo sabe avanzar siguiendo
`siguiente`. Es lo que describia la directora medica: si se saca una hoja de la carpeta, no se
sabe que paso despues.

### MiniReto 2: que referencias cambian al insertar (los seis casos)

| Caso | Antes | Operacion | Cambian | No cambian |
|---|---|---|---|---|
| 1 | vacia | al final "A" | `cabeza` y `cola` pasan al nodo nuevo, `tamanio` 0 a 1 | |
| 2 | vacia | al inicio "A" | igual que el caso 1 | |
| 3 | `[A]` | al final "B" | `A.siguiente` apunta a B, `cola` pasa a B, `tamanio` | `cabeza` |
| 4 | `[A]` | al inicio "B" | `B.siguiente` apunta a A, `cabeza` pasa a B, `tamanio` | `cola` |
| 5 | `[A,B,C]` | al final "D" | `C.siguiente` apunta a D, `cola` pasa a D, `tamanio` | `cabeza` y el resto |
| 6 | `[A,B,C]` | al inicio "D" | `D.siguiente` apunta a A, `cabeza` pasa a D, `tamanio` | `cola` y el resto |

```
Caso 3, un nodo y agregar "B" al final

ANTES     cabeza --> [A|null] <-- cola
DESPUES   cabeza --> [A|*] --> [B|null] <-- cola
```

Orden de las asignaciones: al final, primero se enlaza la cola vieja con el nodo nuevo y despues
se mueve la cola; al inicio, primero el nodo nuevo apunta a la cabeza vieja y despues se mueve la
cabeza. Si se invierte el orden se pierde la referencia al resto de la lista.

### MiniReto 3: eliminar e insertar en medio

```
Eliminar la cabeza en [A,B,C]
ANTES     cabeza --> [A] --> [B] --> [C|null] <-- cola
DESPUES   cabeza --> [B] --> [C|null] <-- cola              cambia: cabeza

Eliminar un nodo del medio (B)
DESPUES   cabeza --> [A] --------> [C|null] <-- cola       cambia: A.siguiente salta a C

Eliminar la cola (C)
DESPUES   cabeza --> [A] --> [B|null] <-- cola              cambian: cola = B y B.siguiente = null

Quitar el unico nodo
DESPUES   cabeza = null, cola = null, tamanio = 0

Insertar X despues de A en [A,C]
1) X.siguiente = C        (primero se conserva el resto)
2) A.siguiente = X        (despues se cambia el enlace del anterior)
```

Por que localizar el anterior a la cola exige recorrer: en una lista simplemente enlazada cada
nodo solo guarda la flecha hacia adelante y la lista no guarda el penultimo nodo. Desde la cola
no se puede mirar hacia atras, asi que hay que partir de la cabeza y avanzar hasta el nodo cuyo
`siguiente` es la cola: n - 1 pasos, O(n). Quitar la cabeza, en cambio, es O(1). Una lista
doblemente enlazada resolveria el problema guardando tambien el anterior.

### MiniReto 5: la cola (FIFO)

```
encolar Lola, Toby, Mia      frente --> [Lola] --> [Toby] --> [Mia] <-- final
desencolar una vez (sale Lola)  frente --> [Toby] --> [Mia] <-- final
```

### MiniReto 7: las dos pilas del Editor (ocho pasos de Moodle)

| Paso | Accion | Historial | Pila de deshacer (tope primero) | Pila de rehacer |
|---|---|---|---|---|
| 1 | agregar A | [A] | agregar A | vacia |
| 2 | agregar B | [A, B] | agregar B, agregar A | vacia |
| 3 | eliminar A | [B] | eliminar A, agregar B, agregar A | vacia |
| 4 | deshacer | [A, B] | agregar B, agregar A | eliminar A |
| 5 | deshacer | [A] | agregar A | agregar B, eliminar A |
| 6 | rehacer | [A, B] | agregar B, agregar A | eliminar A |
| 7 | agregar C | [A, B, C] | agregar C, agregar B, agregar A | vacia (una accion nueva la vacia) |
| 8 | rehacer | [A, B, C] | igual | vacia (no hay nada que rehacer, no falla) |

Cada accion guarda que cambio, en que mascota y en que posicion, para que una atencion
eliminada del medio vuelva exactamente a su lugar.

### MiniReto 9: pila de llamadas de `contarServicios(Cirugias)`

```
contarServicios(Cirugias)                          propios: 0
|-- contarServicios(Esterilizacion)                propios: 2 (Gata, Perra)      -> 2
|-- contarServicios(Limpieza dental)               propios: 1 (Con anestesia)    -> 1
`-- 0 + 2 + 1 = 3

Pila en el punto mas profundo:
   contarServicios(Esterilizacion)    <- tope (ya no tiene hijas: caso base)
   contarServicios(Cirugias)
```

| Funcion | Caso base (cuando parar) | Reduccion (que recibe otra llamada) | Combinacion |
|---|---|---|---|
| `contarServicios` | categoria sin hijas | cada categoria hija | servicios propios + suma de las hijas |
| `listarCatalogo` | categoria sin hijas | cada hija, con un nivel mas de sangria | imprime la categoria, sus servicios y luego sus hijas |
| `profundidad` | sin hijas: 1 nivel | cada hija | 1 + la mayor profundidad de las hijas |
| `buscarServicio` | no hay mas ramas: null | cada hija | si una rama lo encuentra, se propaga de inmediato |
| `rutaDeServicio` | el servicio esta en esta categoria | cada hija | la categoria antepone su nombre al camino de su hija |
| `precioPaquete` | categoria sin servicios ni hijas: 0 | cada hija | suma de la rama y un unico 10 % de descuento al final |
| `serviciosEnRango` | categoria sin hijas | cada hija | servicios propios dentro de ambos limites + los de las hijas |

Valores del catalogo: 9 servicios y 3 niveles. Con Oftalmologia debajo de Especializada: 10
servicios y 4 niveles, sin cambiar las funciones. Ruta a Gata: Patitas > Cirugias > Esterilizacion >
Gata. Peluqueria devuelve null. Entre 80.000 y 150.000 hay cinco servicios.

Paquete de Cirugias: 280.000 + 350.000 + 150.000 = 780.000; con un solo 10 % queda **702.000**. Si se
descuenta en cada nivel (en las hijas y otra vez en Cirugias) queda **631.800**, que es incorrecto.

## Casos borde cubiertos

| Estructura | Casos borde probados |
|---|---|
| ListaEnlazada | vacia, un solo nodo, eliminar en vacia, quitar el unico nodo, dato ausente, insertar despues de la cola, reutilizar la lista tras vaciarla |
| Cola | desencolar vacia devuelve null, verFrente no saca el turno, al sacar el ultimo frente y final quedan en null |
| Pila | desapilar y verTope en vacia devuelven null |
| RegistroClinico | atencion de costo 0 cuenta como atencion, mascota sin vacunacion ("sin registro"), mascota desconocida, dos vacunas de fechas distintas (gana la mas reciente aunque no sea la ultima de la lista) |
| Recepcion y simulacion | sala vacia, tipo desconocido (error), sin llegadas, hueco entre llegadas, llegada exacta en el instante en que se libera el consultorio |
| Editor | deshacer y rehacer con la pila vacia, eliminar algo inexistente, accion nueva que vacia la pila de rehacer, eliminacion intermedia que vuelve a su posicion |
| Catalogo | categoria vacia, servicio inexistente, rango sin coincidencias, rango con ambos limites incluidos |

## Operaciones y complejidades

n es la cantidad de nodos de la estructura.

| Estructura | Operacion | Tiempo | Espacio extra |
|---|---|---|---|
| ListaEnlazada | agregarAlFinal, agregarAlInicio | O(1) | O(1) |
| ListaEnlazada | estaVacia, obtenerTamanio | O(1) | O(1) |
| ListaEnlazada | recorrer | O(n) | O(1) |
| ListaEnlazada | aArreglo | O(n) | O(n) |
| ListaEnlazada | buscar, insertarDespuesDe, eliminar | O(n) peor caso (O(1) si es la cabeza) | O(1) |
| ListaEnlazada | insertarEn, eliminarEn, indiceDe | O(n) (O(1) en los extremos al insertar) | O(1) |
| ListaEnlazada | tamanioRecursivo, costoTotalRecursivo, buscarRecursivo, imprimirAlReves | O(n) | O(n) (pila de llamadas) |
| Cola | encolar, desencolar, verFrente, estaVacia, tamanio | O(1) | O(1) |
| Pila | apilar, desapilar, verTope, estaVacia, tamanio | O(1) | O(1) |
| RegistroClinico | registrarAtencion | O(1) | O(1) |
| RegistroClinico | costoTotal, ultimaVacunacion | O(k), k = atenciones de la mascota | O(1) |
| Recepcion | registrarLlegada, llamarSiguiente | O(1) | O(1) |
| simulacion | simular | O(n log n) por ordenar las llegadas, despues O(n) | O(n) |
| Editor | agregar, deshacer, rehacer | O(1) (las posiciones intermedias cuestan O(k)) | O(1) por accion |
| Catalogo | contarServicios, profundidad, listarCatalogo, buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango | O(m), m = categorias y servicios | O(h), h = profundidad del arbol |

## Lista con cabeza y cola contra arreglo de JavaScript

| Operacion | Lista con cabeza y cola | Arreglo de JavaScript | Por que |
|---|---|---|---|
| Agregar al final | O(1) | O(1) amortizado | la lista llega directo a la cola; el arreglo a veces debe crecer y copiarse, pero el promedio es constante |
| Agregar al inicio | O(1) | O(n) | la lista solo mueve la cabeza; `unshift` desplaza todos los elementos |
| Acceder al elemento k | O(k), hasta O(n) | O(1) por indice | la lista debe seguir k enlaces; el arreglo calcula la posicion |
| Buscar por condicion | O(n) en el peor caso | O(n) en el peor caso | ambos pueden revisar todos los elementos |
| Quitar la primera atencion | O(1) al mover la cabeza | O(n) con `shift` | `shift` reacomoda el resto del arreglo |

## Estructuras, principio y uso

| Estructura | Principio | Uso en Patitas | Complejidad de sus operaciones |
|---|---|---|---|
| ListaEnlazada | secuencial | historial clinico de cada mascota | extremos O(1), buscar y eliminar O(n) |
| Cola | FIFO (primero en entrar, primero en salir) | fila de espera de la recepcion | encolar y desencolar O(1) |
| Pila | LIFO (lo ultimo que entra es lo primero que sale) | deshacer y rehacer del Editor | apilar y desapilar O(1) |
| Map | clave a valor | RegistroClinico: mascota a su historial | acceso por clave O(1) en promedio |
| Arbol de categorias | recursivo | catalogo de servicios | O(m) para recorrerlo entero |

## Mediciones

Tiempos de `node pruebas/medir-cola.js` con 100.000 turnos (Node v22; los tuyos cambian segun el
equipo, por eso se ejecuta de nuevo y se reemplazan estos valores por los propios):

| Estructura | Operacion | Tiempo (ms) |
|---|---|---|
| Cola con nodos | encolar x 100.000 | 21,66 |
| Cola con nodos | desencolar x 100.000 | 3,9 |
| Arreglo (push y shift) | push x 100.000 | 2,71 |
| Arreglo (push y shift) | shift x 100.000 | 733,35 |

Lectura: `push` y `encolar` son del mismo orden. Sacar del frente es donde cambia la historia:
desencolar tarda unos 4 ms y `shift` unos 733 ms, casi 190 veces mas, porque cada `shift` mueve el
resto del arreglo. Es la razon de usar nodos para una cola.

Tiempos de `node pruebas/medir-recursion.js` (obtener el tamanio de una lista):

| n | Tamanio guardado | Contar con ciclo | `tamanioRecursivo` |
|---|---|---|---|
| 1.000 | 1000 en 0,054 ms | 1000 en 0,058 ms | 1000 en 0,085 ms |
| 5.000 | 5000 en 0,01 ms | 5000 en 0,217 ms | 5000 en 0,246 ms |
| 10.000 | 10000 en 0,009 ms | 10000 en 0,194 ms | RangeError |
| 100.000 | 100000 en 0,009 ms | 100000 en 0,647 ms | RangeError |

Con 10.000 atenciones o mas, la version recursiva agota la pila de llamadas (`RangeError:
Maximum call stack size exceeded`), porque cada nodo abre una llamada pendiente. El tamanio
guardado es O(1) y el ciclo es O(n) con memoria constante.

Decision: el motor usa el tamanio guardado y los recorridos con ciclo, que no dependen del limite de
la pila. La recursion se queda para el catalogo, donde la profundidad es pequena (4 niveles) y la
estructura es un arbol, que es justo donde la recursion es mas natural que un ciclo.

## Simulacion de la recepcion (sabado por la manana)

Un consultorio, atenciones de 20 minutos, las urgencias pasan primero y dentro de cada tipo se
respeta el orden de llegada. Resultado de `node src/simulacion.js`:

| Orden | Mascota | Tipo | Llegada | Inicio | Espera |
|---|---|---|---|---|---|
| 1 | Toby | General | 08:00 | 08:00 | 0 min |
| 2 | Luna | Urgencia | 08:10 | 08:20 | 10 min |
| 3 | Kira | Urgencia | 08:25 | 08:40 | 15 min |
| 4 | Rocky | Urgencia | 09:00 | 09:00 | 0 min |
| 5 | Max | General | 08:05 | 09:20 | 75 min |
| 6 | Simon | General | 08:20 | 09:40 | 80 min |
| 7 | Nala | General | 08:40 | 10:00 | 80 min |

Urgencias: (10 + 15 + 0) / 3 = 8,33 minutos (uno de tres sin espera). Consultas generales:
(0 + 75 + 80 + 80) / 4 = 58,75 minutos (uno de cuatro sin espera). A las 08:20 el consultorio se
libera, ya esperan Max y Simon (general) y Luna (urgencia): entra Luna, con una espera de
08:20 - 08:10 = 10 minutos. Rocky llega a las 09:00, justo cuando se libera el consultorio, y se
incorpora antes de elegir al siguiente.

Registro de las atenciones: cada atencion terminada pasa por el `Editor`. La de Kira se registra
primero en Luna por error, se deshace ese cambio y se registra en Kira. Al cierre quedan las siete
atenciones en los historiales que corresponden.

## Resultado del registro clinico (MiniReto 4)

| Mascota | Atenciones | Costo total | Ultima vacunacion |
|---|---|---|---|
| Lola | 3 | 275.000 COP | 02/02 - Vacunacion anual |
| Toby | 3 | 265.000 COP | 05/04 - Vacunacion anual |
| Mia | 2 | 280.000 COP | sin registro |

El contador de atenciones y la suma de dinero responden preguntas distintas: el control
posquirurgico de Mia cuesta 0 y aun asi cuenta como atencion.

## Que aporto cada MiniReto y por que esa estructura

| MiniReto | Aporte | Estructura y razon |
|---|---|---|
| 1 | clase `Nodo`, tres nodos enlazados a mano y recorrido con `while` | el nodo es la pieza minima de todo lo demas |
| 2 | `ListaEnlazada` con cabeza, cola y tamanio | la cola permite agregar al final en O(1) |
| 3 | buscar, insertar en medio y eliminar | enlazar antes de desconectar evita perder el resto del historial |
| 4 | `RegistroClinico` y reporte | un Map da acceso rapido por mascota y cada valor es una lista propia |
| 5 | `Cola` | FIFO con frente y final en O(1); un arreglo con `shift` seria O(n) |
| 6 | `Recepcion` y simulacion | dos colas y un reloj; las urgencias se revisan primero |
| 7 | `Pila` y `Editor` | LIFO: lo ultimo que se hizo es lo primero que se deshace |
| 8 | integracion de recepcion, editor e historiales | el `Editor` corrige un registro sin perder el historial |
| 9 | contar, listar y profundidad del catalogo | un arbol de categorias se recorre mejor con recursion |
| 10 | buscar servicio, ruta, paquete y rango | la rama que encuentra el resultado lo propaga; el descuento se aplica una sola vez |
| 11 | versiones recursivas en la lista | la recursion tiene un limite de pila: se compara con el ciclo y se elige el ciclo para el motor |
| 12 | `demo.js`, `pruebas/todo.js` y reorganizacion en carpetas | integra todo y deja pruebas con OK o FALLA |

## Uso de IA

La bitacora de uso de IA esta en `bitacora.md`: indica que partes escribi yo con ayuda de Claude,
cuales genero la IA, como las comprobe y mi plan para estudiar todo el codigo.
