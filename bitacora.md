## Bitacora de uso de IA - Patitas (semana 2)

### Resumen
- Herramienta: Claude (Anthropic), en el mismo chat que use para Cafe Origen y para Patitas.
- Use la IA de dos maneras distintas:
  1. **Como tutor** (MiniRetos 1 y 2 y gran parte del 3): me explico la teoria con ejemplos de otros contextos, me dijo que debia hacer en cada paso y reviso lo que yo escribia. El codigo lo escribi yo y la IA me senalaba errores sin reescribirlo.
  2. **Como generador de codigo** (MiniRetos 4 al 12 y la correccion final de `eliminar`): por falta de tiempo le pedi el codigo completo, las pruebas, el README, y el texto de esta bitacora. Ese codigo lo escribio la IA, no yo.
- Quiero que esto quede claro: **el codigo de los MiniRetos 4 al 12 fue generado por la IA**. Lo entrego declarandolo y me comprometo a estudiarlo (ver el plan al final).

| Parte | Quien la escribio |
|---|---|
| `Nodo`, `pruebas/nodos.js` y la primera version de `ListaEnlazada` con sus pruebas (MiniRetos 1 y 2) | yo, con correcciones de la IA |
| `buscar` e `insertarDespuesDe` (MiniReto 3) | yo, con correcciones de la IA |
| `eliminar` final, `Cola`, `Pila`, `RegistroClinico`, `Recepcion`, `simulacion`, `Editor`, `catalogo`, versiones recursivas, `reporte`, `demo.js`, `pruebas/*`, README y script de commits | la IA |

### Entradas por MiniReto

**MiniReto 1 (nodos)**
- Problema: no entendia como un nodo guarda una referencia a otro ni como se recorre una cadena sin indices.
- Que le pregunte: que me ensenara paso a paso, con ejemplos, sin darme el codigo, y fui pegando mi `pruebas/nodos.js` para que lo revisara.
- Como comprobe: `node pruebas/nodos.js` imprime las tres atenciones en orden y un costo total de $275.000; al cortar el enlace de la cabeza imprime una sola atencion y $85.000.
- Que use, cambie o descarte: use las explicaciones y corregi yo mis errores: guardaba solo la fecha dentro del nodo, confundia el objeto de la atencion con el nodo, escribi `40.000` (JavaScript lo lee como 40) y lei `Nodo.motivo` en vez de `actual.dato.motivo`.

**MiniReto 2 (ListaEnlazada)**
- Problema: no sabia que referencias cambian al insertar en una lista vacia, con un nodo o con varios, ni por que hace falta la cola.
- Que le pregunte: la teoria de cabeza, cola, invariantes y callbacks, y que revisara mis metodos y mis pruebas.
- Como comprobe: `node pruebas/lista.js` (los seis casos y la lista vacia, comprobando contenido, cabeza, cola, tamanio, fin de cadena y conteo real de nodos). Ninguno de los dos metodos de insercion tiene ciclos.
- Que use, cambie o descarte: la IA me senalo errores que corregi yo: use `this.siguiente` en vez de `this.cola.siguiente`, enlace al reves en `agregarAlInicio`, `callback(dato)` sin `actual.`, `actual.dato(callback)` con los papeles invertidos, `aArreglo` sin `return`, y pasar parametros al constructor de la lista. Para la tabla de complejidad me dio una receta (ciclos, trabajo por vuelta, memoria) y una tabla de referencia que revise contra mi codigo.

**MiniReto 3 (buscar, insertar y eliminar)**
- Problema: que el orden de las asignaciones pierde el resto de la lista y como eliminar la cabeza, el medio y la cola.
- Que le pregunte: como escribir la condicion como funcion, por que fallaba `insertarDespuesDe` y por que `aArreglo` mostraba menos nodos que `tamanio`.
- Como comprobe: `node pruebas/edicion.js` con las seis situaciones del reto (lista vacia, unico nodo, cabeza, cola, dato ausente, insertar despues de la cola) y extras; verifica referencias y tamanio en cada caso.
- Que use, cambie o descarte: `insertarDespuesDe` lo escribi yo (devuelve `true` o `false`). Mi `eliminar` tenia cuatro errores (`tamanio++` en vez de `--`, la cola no se actualizaba, el caso del medio no terminaba y devolvia `false` en vez de `null`); la IA me dio la version corregida y use esa, que es la que esta en `src/estructuras/ListaEnlazada.js`.

**MiniReto 4 (RegistroClinico y reporte)**
- Problema: llevar una lista distinta por mascota y mostrar historial, cantidad, costo y ultima vacunacion.
- Que le pregunte: por falta de tiempo, que generara el codigo completo, con las pruebas.
- Como comprobe: `node src/reporte.js` muestra Lola 3 atenciones y $275.000, Toby 3 y $265.000, Mia 2 y $280.000 (sin vacunacion); `node pruebas/registro.js`, que incluye dos vacunas de fechas distintas para detectar si se devuelve la antigua.
- Que use, cambie o descarte: use el codigo de la IA. Los datos de Toby y de Mia son supuestos que la IA armo para que cuadren con los totales de la guia; deben reemplazarse por los de la tabla de Moodle si son distintos.

**MiniReto 5 (Cola)**
- Problema: una cola con operaciones O(1) y comparar con un arreglo.
- Que le pregunte: el codigo de la cola con nodos, sus pruebas y el script de medicion.
- Como comprobe: `node pruebas/cola.js` (cinco turnos) y `node pruebas/medir-cola.js`: `shift` en un arreglo de 100.000 tardo cientos de milisegundos y `desencolar` unos pocos.
- Que use, cambie o descarte: use el codigo de la IA tal como lo entrego.

**MiniReto 6 (Recepcion y simulacion)**
- Problema: coordinar dos colas con un reloj y predecir quien entra en cada turno.
- Que le pregunte: el codigo de `Recepcion` y `simulacion.js`, contrastado con la tabla de la guia.
- Como comprobe: `node pruebas/recepcion.js` reproduce el orden, las horas de inicio y las esperas de la guia (0, 10, 15, 0, 75, 80 y 80 minutos) y los promedios de 8,33 y 58,75.
- Que use, cambie o descarte: use el codigo de la IA. Los tutores y motivos de las llegadas son supuestos.

**MiniReto 7 (Pila y Editor)**
- Problema: deshacer y rehacer devolviendo una atencion eliminada a su posicion.
- Que le pregunte: `Pila`, `Editor` y las operaciones por posicion de la lista.
- Como comprobe: `node pruebas/editor.js` ejecuta los ocho pasos de Moodle mostrando el historial y las dos pilas tras cada paso; tambien `pila.js` y `posiciones.js`.
- Que use, cambie o descarte: use el codigo de la IA.

**MiniReto 8 (integracion)**
- Problema: que cada atencion terminada pase por el Editor y se corrija un registro hecho en la mascota equivocada.
- Que le pregunte: la integracion de recepcion, editor e historiales.
- Como comprobe: `node src/simulacion.js` y `node pruebas/integracion.js`: quedan siete atenciones, una por mascota, y la de Kira que se registro primero en Luna se deshizo. Con la sala vacia muestra un mensaje y termina con normalidad.
- Que use, cambie o descarte: use el codigo de la IA.

**MiniReto 9 y 10 (catalogo recursivo)**
- Problema: recorrer un arbol de categorias sin saber cuantos niveles tiene.
- Que le pregunte: el codigo de las funciones recursivas, con su caso base, reduccion y combinacion.
- Como comprobe: `node pruebas/catalogo.js` y `node pruebas/servicios.js`: 9 servicios y 3 niveles (10 y 4 al agregar Oftalmologia sin cambiar las funciones), ruta a Gata, Peluqueria devuelve `null`, cinco servicios entre 80.000 y 150.000 y paquete de Cirugias de 702.000 contra 631.800 si se descuenta dos veces.
- Que use, cambie o descarte: la tabla de Moodle del catalogo no estaba a mano; la IA reconstruyo el catalogo a partir de los valores de control de la guia. Los precios de seis servicios son supuestos y se reemplazan en `src/dominio/catalogo.js`.

**MiniReto 11 (recursion en la lista)**
- Problema: comparar recursion e iteracion y ver el limite de la pila de llamadas.
- Que le pregunte: las versiones recursivas, la prueba con 100.000 atenciones y la tabla de tiempo y memoria.
- Como comprobe: `node pruebas/recursion.js` (iterativo y recursivo dan lo mismo) y `node pruebas/medir-recursion.js`: con 10.000 atenciones o mas `tamanioRecursivo` falla con `RangeError`.
- Que use, cambie o descarte: la decision de usar ciclos en el motor y recursion solo en el catalogo es de la IA; la entiendo y la comparto por el limite de la pila.

**MiniReto 12 (integracion final)**
- Problema: reorganizar en carpetas, hacer la demo, `pruebas/todo.js`, el README y los commits.
- Que le pregunte: todo el MiniReto, mas el script que crea un commit por MiniReto y la bitacora de uso de IA.
- Como comprobe: `node pruebas/todo.js` (40 pruebas con OK o FALLA), `node demo.js` (cinco secciones) y una prueba desde un clon limpio.
- Que use, cambie o descarte: use el codigo de la IA. Los commits los crea el script con la fecha en que lo ejecute (no con las fechas en que se hizo cada reto).

### Errores de la IA que encontre al verificar
- En Cafe Origen la IA dijo primero que las unidades vendidas eran 19 y despues se corrigio a 21 (sumando las cantidades). Revise las trazas para dejar 21.
- Al generar las pruebas del catalogo, una tenia un valor esperado equivocado (esperaba 17 lineas de listado y son 16: 9 servicios y 7 categorias). Salio al ejecutarla y se corrigio la prueba, no el codigo.
- La IA aviso que no tenia las tablas de Moodle de las ocho atenciones y del catalogo, y por eso esos datos son supuestos marcados en el codigo y en el README.

### Mi verificacion antes de entregar (la completo yo)

| Comando | Resultado esperado | Mi resultado |
|---|---|---|
| `node pruebas/todo.js` | 40 de 40 pruebas en OK | |
| `node demo.js` | cinco secciones numeradas | |
| `node src/reporte.js` | Lola $275.000, Toby $265.000, Mia $280.000 | |
| `node src/simulacion.js` | esperas 0, 10, 15, 0, 75, 80 y 80; siete atenciones al cierre | |
| `node pruebas/medir-cola.js` | desencolar mucho mas rapido que shift | |
| clon limpio y `node demo.js` | igual que arriba | |

### Plan para estudiar el codigo hecho con IA
Reconozco que no escribi el codigo de los MiniRetos 4 al 12 y que necesito poder explicarlo y reescribirlo. Despues de entregar lo estudio en este orden, y doy cada parte por aprendida cuando puedo reescribirla sin mirar y pasar las mismas pruebas:

1. **Nodo y ListaEnlazada**: dibujar sin mirar los seis casos de insercion y los de eliminacion, y reescribir `agregarAlFinal`, `agregarAlInicio`, `eliminar` e `insertarDespuesDe`. Explicar por que localizar el anterior a la cola es O(n).
2. **Cola y Pila**: reescribirlas desde cero y explicar por que sus operaciones son O(1). Repetir la medicion y escribir por que `shift` es lento.
3. **RegistroClinico y Editor**: trazar a mano los ocho pasos de deshacer y rehacer y explicar por que una accion nueva vacia la pila de rehacer.
4. **Recepcion y simulacion**: repetir la traza con otra tabla de llegadas y predecir el resultado antes de ejecutar.
5. **Catalogo y recursion**: dibujar la pila de llamadas de `contarServicios` y `profundidad`, reescribir `buscarServicio` sin mirar y explicar por que `tamanioRecursivo` falla con 10.000 nodos.
6. **Pruebas**: leer cada archivo de `pruebas/` y explicar que comprueba cada caso y por que esta ahi.

Para cada archivo, mi meta es poder explicar cada linea. Si no puedo, lo repito hasta lograrlo.


## Bitacora de uso de IA - Patitas (semana 2)

### Resumen
- Herramienta: Claude (Anthropic), en el mismo chat que use para Cafe Origen y para Patitas.
- Use la IA de dos maneras distintas:
  1. **Como tutor** (MiniRetos 1 y 2 y gran parte del 3): me explico la teoria con ejemplos de otros contextos, me dijo que debia hacer en cada paso y reviso lo que yo escribia. El codigo lo escribi yo y la IA me senalaba errores sin reescribirlo.
  2. **Como generador de codigo** (MiniRetos 4 al 12 y la correccion final de `eliminar`): por falta de tiempo le pedi el codigo completo, las pruebas, el README, el script de commits y el texto de esta bitacora. Ese codigo lo escribio la IA, no yo.
- Quiero que esto quede claro: **el codigo de los MiniRetos 4 al 12 fue generado por la IA**. Lo entrego declarandolo y me comprometo a estudiarlo (ver el plan al final).

| Parte | Quien la escribio |
|---|---|
| `Nodo`, `pruebas/nodos.js` y la primera version de `ListaEnlazada` con sus pruebas (MiniRetos 1 y 2) | yo, con correcciones de la IA |
| `buscar` e `insertarDespuesDe` (MiniReto 3) | yo, con correcciones de la IA |
| `eliminar` final, `Cola`, `Pila`, `RegistroClinico`, `Recepcion`, `simulacion`, `Editor`, `catalogo`, versiones recursivas, `reporte`, `demo.js`, `pruebas/*`, README y script de commits | la IA |

### Entradas por MiniReto

**MiniReto 1 (nodos)**
- Problema: no entendia como un nodo guarda una referencia a otro ni como se recorre una cadena sin indices.
- Que le pregunte: que me ensenara paso a paso, con ejemplos, sin darme el codigo, y fui pegando mi `pruebas/nodos.js` para que lo revisara.
- Como comprobe: `node pruebas/nodos.js` imprime las tres atenciones en orden y un costo total de $275.000; al cortar el enlace de la cabeza imprime una sola atencion y $85.000.
- Que use, cambie o descarte: use las explicaciones y corregi yo mis errores: guardaba solo la fecha dentro del nodo, confundia el objeto de la atencion con el nodo, escribi `40.000` (JavaScript lo lee como 40) y lei `Nodo.motivo` en vez de `actual.dato.motivo`.

**MiniReto 2 (ListaEnlazada)**
- Problema: no sabia que referencias cambian al insertar en una lista vacia, con un nodo o con varios, ni por que hace falta la cola.
- Que le pregunte: la teoria de cabeza, cola, invariantes y callbacks, y que revisara mis metodos y mis pruebas.
- Como comprobe: `node pruebas/lista.js` (los seis casos y la lista vacia, comprobando contenido, cabeza, cola, tamanio, fin de cadena y conteo real de nodos). Ninguno de los dos metodos de insercion tiene ciclos.
- Que use, cambie o descarte: la IA me senalo errores que corregi yo: use `this.siguiente` en vez de `this.cola.siguiente`, enlace al reves en `agregarAlInicio`, `callback(dato)` sin `actual.`, `actual.dato(callback)` con los papeles invertidos, `aArreglo` sin `return`, y pasar parametros al constructor de la lista. Para la tabla de complejidad me dio una receta (ciclos, trabajo por vuelta, memoria) y una tabla de referencia que revise contra mi codigo.

**MiniReto 3 (buscar, insertar y eliminar)**
- Problema: que el orden de las asignaciones pierde el resto de la lista y como eliminar la cabeza, el medio y la cola.
- Que le pregunte: como escribir la condicion como funcion, por que fallaba `insertarDespuesDe` y por que `aArreglo` mostraba menos nodos que `tamanio`.
- Como comprobe: `node pruebas/edicion.js` con las seis situaciones del reto (lista vacia, unico nodo, cabeza, cola, dato ausente, insertar despues de la cola) y extras; verifica referencias y tamanio en cada caso.
- Que use, cambie o descarte: `insertarDespuesDe` lo escribi yo (devuelve `true` o `false`). Mi `eliminar` tenia cuatro errores (`tamanio++` en vez de `--`, la cola no se actualizaba, el caso del medio no terminaba y devolvia `false` en vez de `null`); la IA me dio la version corregida y use esa, que es la que esta en `src/estructuras/ListaEnlazada.js`.

**MiniReto 4 (RegistroClinico y reporte)**
- Problema: llevar una lista distinta por mascota y mostrar historial, cantidad, costo y ultima vacunacion.
- Que le pregunte: por falta de tiempo, que generara el codigo completo, con las pruebas.
- Como comprobe: `node src/reporte.js` muestra Lola 3 atenciones y $275.000, Toby 3 y $265.000, Mia 2 y $280.000 (sin vacunacion); `node pruebas/registro.js`, que incluye dos vacunas de fechas distintas para detectar si se devuelve la antigua.
- Que use, cambie o descarte: use el codigo de la IA. Los datos de Toby y de Mia son supuestos que la IA armo para que cuadren con los totales de la guia; deben reemplazarse por los de la tabla de Moodle si son distintos.

**MiniReto 5 (Cola)**
- Problema: una cola con operaciones O(1) y comparar con un arreglo.
- Que le pregunte: el codigo de la cola con nodos, sus pruebas y el script de medicion.
- Como comprobe: `node pruebas/cola.js` (cinco turnos) y `node pruebas/medir-cola.js`: `shift` en un arreglo de 100.000 tardo cientos de milisegundos y `desencolar` unos pocos.
- Que use, cambie o descarte: use el codigo de la IA tal como lo entrego.

**MiniReto 6 (Recepcion y simulacion)**
- Problema: coordinar dos colas con un reloj y predecir quien entra en cada turno.
- Que le pregunte: el codigo de `Recepcion` y `simulacion.js`, contrastado con la tabla de la guia.
- Como comprobe: `node pruebas/recepcion.js` reproduce el orden, las horas de inicio y las esperas de la guia (0, 10, 15, 0, 75, 80 y 80 minutos) y los promedios de 8,33 y 58,75.
- Que use, cambie o descarte: use el codigo de la IA. Los tutores y motivos de las llegadas son supuestos.

**MiniReto 7 (Pila y Editor)**
- Problema: deshacer y rehacer devolviendo una atencion eliminada a su posicion.
- Que le pregunte: `Pila`, `Editor` y las operaciones por posicion de la lista.
- Como comprobe: `node pruebas/editor.js` ejecuta los ocho pasos de Moodle mostrando el historial y las dos pilas tras cada paso; tambien `pila.js` y `posiciones.js`.
- Que use, cambie o descarte: use el codigo de la IA.

**MiniReto 8 (integracion)**
- Problema: que cada atencion terminada pase por el Editor y se corrija un registro hecho en la mascota equivocada.
- Que le pregunte: la integracion de recepcion, editor e historiales.
- Como comprobe: `node src/simulacion.js` y `node pruebas/integracion.js`: quedan siete atenciones, una por mascota, y la de Kira que se registro primero en Luna se deshizo. Con la sala vacia muestra un mensaje y termina con normalidad.
- Que use, cambie o descarte: use el codigo de la IA.

**MiniReto 9 y 10 (catalogo recursivo)**
- Problema: recorrer un arbol de categorias sin saber cuantos niveles tiene.
- Que le pregunte: el codigo de las funciones recursivas, con su caso base, reduccion y combinacion.
- Como comprobe: `node pruebas/catalogo.js` y `node pruebas/servicios.js`: 9 servicios y 3 niveles (10 y 4 al agregar Oftalmologia sin cambiar las funciones), ruta a Gata, Peluqueria devuelve `null`, cinco servicios entre 80.000 y 150.000 y paquete de Cirugias de 702.000 contra 631.800 si se descuenta dos veces.
- Que use, cambie o descarte: la tabla de Moodle del catalogo no estaba a mano; la IA reconstruyo el catalogo a partir de los valores de control de la guia. Los precios de seis servicios son supuestos y se reemplazan en `src/dominio/catalogo.js`.

**MiniReto 11 (recursion en la lista)**
- Problema: comparar recursion e iteracion y ver el limite de la pila de llamadas.
- Que le pregunte: las versiones recursivas, la prueba con 100.000 atenciones y la tabla de tiempo y memoria.
- Como comprobe: `node pruebas/recursion.js` (iterativo y recursivo dan lo mismo) y `node pruebas/medir-recursion.js`: con 10.000 atenciones o mas `tamanioRecursivo` falla con `RangeError`.
- Que use, cambie o descarte: la decision de usar ciclos en el motor y recursion solo en el catalogo es de la IA; la entiendo y la comparto por el limite de la pila.

**MiniReto 12 (integracion final)**
- Problema: reorganizar en carpetas, hacer la demo, `pruebas/todo.js`, el README y los commits.
- Que le pregunte: todo el MiniReto, mas el script que crea un commit por MiniReto y la bitacora de uso de IA.
- Como comprobe: `node pruebas/todo.js` (40 pruebas con OK o FALLA), `node demo.js` (cinco secciones) y una prueba desde un clon limpio.
- Que use, cambie o descarte: use el codigo de la IA. Los commits los crea el script con la fecha en que lo ejecute (no con las fechas en que se hizo cada reto).

### Errores de la IA que encontre al verificar
- En Cafe Origen la IA dijo primero que las unidades vendidas eran 19 y despues se corrigio a 21 (sumando las cantidades). Revise las trazas para dejar 21.
- Al generar las pruebas del catalogo, una tenia un valor esperado equivocado (esperaba 17 lineas de listado y son 16: 9 servicios y 7 categorias). Salio al ejecutarla y se corrigio la prueba, no el codigo.
- La IA aviso que no tenia las tablas de Moodle de las ocho atenciones y del catalogo, y por eso esos datos son supuestos marcados en el codigo y en el README.

### Mi verificacion antes de entregar (la completo yo)

| Comando | Resultado esperado | Mi resultado |
|---|---|---|
| `node pruebas/todo.js` | 40 de 40 pruebas en OK | |
| `node demo.js` | cinco secciones numeradas | |
| `node src/reporte.js` | Lola $275.000, Toby $265.000, Mia $280.000 | |
| `node src/simulacion.js` | esperas 0, 10, 15, 0, 75, 80 y 80; siete atenciones al cierre | |
| `node pruebas/medir-cola.js` | desencolar mucho mas rapido que shift | |
| clon limpio y `node demo.js` | igual que arriba | |

### Plan para estudiar el codigo hecho con IA
Reconozco que no escribi el codigo de los MiniRetos 4 al 12 y que necesito poder explicarlo y reescribirlo. Despues de entregar lo estudio en este orden, y doy cada parte por aprendida cuando puedo reescribirla sin mirar y pasar las mismas pruebas:

1. **Nodo y ListaEnlazada**: dibujar sin mirar los seis casos de insercion y los de eliminacion, y reescribir `agregarAlFinal`, `agregarAlInicio`, `eliminar` e `insertarDespuesDe`. Explicar por que localizar el anterior a la cola es O(n).
2. **Cola y Pila**: reescribirlas desde cero y explicar por que sus operaciones son O(1). Repetir la medicion y escribir por que `shift` es lento.
3. **RegistroClinico y Editor**: trazar a mano los ocho pasos de deshacer y rehacer y explicar por que una accion nueva vacia la pila de rehacer.
4. **Recepcion y simulacion**: repetir la traza con otra tabla de llegadas y predecir el resultado antes de ejecutar.
5. **Catalogo y recursion**: dibujar la pila de llamadas de `contarServicios` y `profundidad`, reescribir `buscarServicio` sin mirar y explicar por que `tamanioRecursivo` falla con 10.000 nodos.
6. **Pruebas**: leer cada archivo de `pruebas/` y explicar que comprueba cada caso y por que esta ahi.

Para cada archivo, mi meta es poder explicar cada linea. Si no puedo, lo repito hasta lograrlo.
