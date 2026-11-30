## Minireto 1 (Patitas): la consulta cero

### Decisiones de tipos
- fecha, motivo, veterinario: texto, porque asi es como se debe de implementar para que sea leible y reutilizable en el codigo
- costo: numero sin puntos, para que javascript lo puede detectar como numero y no como otro tipo de dato que pueda dar error
- siguiente: inicia en null, porque asi el codigo entiende que cuando no se le asigne nada nuevo a siguiente ahi se detiene, si usaramos undefined siempre habria un nodo siguiente, por lo cual nunca se detendria

### Diagrama de la cadena
cabeza
  |
  v
+--------------------------+     +--------------------+     +--------------------------+
| dato: atencionVacunacion |     | dato: atencionPeso |     | dato: atencionNodoDental |
| siguiente: ------------------> | siguiente: ------------> | siguiente: null          |
+--------------------------+     +--------------------+     +--------------------------+

### Recorrido normal
Salida: vacunacion 02/02 Dra. Rios $85.000
        control de peso 15/03 Dr. Gomez $40.000
        limpieza dental 20/05 Dra. Rios $150.000
Costo total: $275.000

### Enlace perdido
Cambio realizado: nodos.js linea 13,  -> nodoVacunacion.siguiente = null
Salida del recorrido: vacunacion 02/02 Dra. Rios $85.000
Costo total ahora: $85.000
Que ocurre y por que:
- Ahora el while solo lee el primer nodo, el de atencionVacunacion, esto porque al asignar el siguiente del mismo a null el ciclo lee que ya no hay nada mas que recorrer, asi que termina ahi y devuelve solo lo que encontro, siendo el primer nodo y nada mas
- Que pasa con los nodos que quedaron sin conexion: Siguen guardados en la memoria, pero en ningun momento se usan, aunque en un proyecto real estos valores se perderian para siempre por el recolector de basura
- Relacion con lo que dijo la directora medica: Asi como en el ejemplo de la directora medica, al momento que se pierda una hoja, se pierde todo lo demas, en codigo seria que el siguiente se cambio a null y todo lo que iba despues se perdio

## Minireto 2 (Patitas): el historial clinico como lista enlazada

### Dibujos previos (antes de programar)
(1)Caso: Lista vacia
Antes:
cabeza
  |
  v
 Null
Tamanio = 0

 Depues:
 cabeza
  |
  v
+------------------------+     +-----------------------+
| dato: agregadoAlInicio |     | dato: agregadoAlFinal |
| siguiente: ----------------> | siguiente: null       |
+------------------------+     +-----------------------+
Tamanio = 2

(2)Caso: Un nodo
Antes:
cabeza
  |
  v
+-----------------+
| dato: nodo1     |
| siguiente: null |
+-----------------+
Tamanio = 1

Despues:
cabeza
  |
  v
+-----------------------+     +-------------+     +-----------------------+
| dato: agragadoAlFinal |     | dato: nodo1 |     | dato: agregadoAlFinal |
| siguiente: ---------------> | siguiente: -----> | siguiente: null       |
+-----------------------+     +--------------+    +-----------------------+
Tamanio = 3

(3)Caso: Varios nodos
Antes:
cabeza
  |
  v
+-------------+     +-------------+     +-----------------+
| dato: nodo1 |     | dato: nodo2 |     | dato: nodo3     |
| siguiente: -----> | siguiente: -----> | siguiente: null |
+-------------+     +-------------+     +-----------------+
Tamanio = 3

Despues:
cabeza
  |
  v
+------------------------+       +-------------+     +-------------+     +-------------+     +-----------------------+
| dato: agregadoAlInicio |       | dato: nodo1 |     | dato: nodo2 |     | dato: nodo3 |     | dato: agregadoAlFinal |
| siguiente: ------------------> | siguiente: -----> | siguiente: -----> | siguiente: -----> | siguiente: null       |
+------------------------+       +-------------+     +-------------+     +-------------+     +-----------------------+
Tamanio = 5

### Reglas que siempre se cumplen (invariantes)
- Lista vacia: ...
- Un solo nodo: ...
- El siguiente de la cola: ...
- tamanio: ...

### Por que se guarda la cola
Sin cola, agregar al final exige ... (explicar el recorrido y su costo).
Con cola, ... (explicar por que es directo).

### Complejidad de cada metodo

| Metodo | Tiempo | Espacio extra | Justificacion |
|--------|--------|---------------|---------------|
| agregarAlFinal | ... | ... | ... |
| agregarAlInicio | ... | ... | ... |
| recorrer | ... | ... | ... |
| aArreglo | ... | ... | ... |
| estaVacia | ... | ... | ... |
| obtenerTamanio | ... | ... | ... |

### Resultados de las pruebas
(Copia la salida de node pruebas/lista.js: los seis casos y las pruebas extra.)

### Dificultades
(Que error tuviste y como lo resolviste.)