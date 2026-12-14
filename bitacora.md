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
- Lista vacia: La cabeza y cola siempre seran iguales (null)
- Un solo nodo: La cabeza y la cola siempre seran iguales (dato)
- El siguiente de la cola: Siempre sera null

### Por que se guarda la cola
Sin cola, agregar al final exige que se recorra toda la lista O(n)
Con cola, se sabe siempre cual es, por lo cual solo se necesita ir directo a ella, agregar el nuevo nodo y cambiar el siguiente de la cola actual hacia el nuevo nodo O(1)

### Complejidad de cada metodo

| Metodo          | Tiempo | Espacio extra | Justificacion                                                                                           |
|-----------------|--------|---------------|---------------------------------------------------------------------------------------------------------|
| agregarAlFinal  | O(1)   | O(1)          | Se llega directamente al ultimo nodo (cola) y se hacen los pasos ya designados sin ciclos               |    
| agregarAlInicio | O(1)   | O(1)          | Se llega directamente al ultimo nodo (cola) y se hacen los pasos ya designados sin ciclos               |
| recorrer        | O(n)   | O(1)          | Tiene un solo while que visita cada nodo una vez y llama a callback, n nodos son n vueltas              |
| aArreglo        | O(n)   | O(n)          | Tiene un solo while que visita cada nodo una vez y va añadiendo el dato de cada nodo a el arreglo nuevo |
| estaVacia       | O(1)   | O(1)          | Se calcula si el tamanio es igual a 0 sin recorrer la lista con ningun ciclo                            |
| obtenerTamanio  | O(1)   | O(1)          | Se saca directamente el tamanio sin recorrer la lista con ningun ciclo                                  |

### Resultados de las pruebas
Caso1: contenido OK
Caso1: primero OK
Caso1: ultimo OK
Caso1: cantidad OK
Caso1: un solo nodo OK
Caso1: fin de cadena OK
Caso1: tamanio igual a nodos reales OK
-------------------------
Caso2: contenido OK
Caso2: primero OK
Caso2: ultimo OK
Caso2: cantidad OK
Caso2: un solo nodo OK
Caso2: fin de cadena OK
Caso2: tamanio igual a nodos reales OK
-------------------------
Caso3: contenido OK
Caso3: primero OK
Caso3: ultimo OK
Caso3: cantidad OK
Caso3: un solo nodo OK
Caso3: fin de cadena OK
Caso3: tamanio igual a nodos reales OK
-------------------------
Caso4: contenido OK
Caso4: primero OK
Caso4: ultimo OK
Caso4: cantidad OK
Caso4: un solo nodo OK
Caso4: fin de cadena OK
Caso4: tamanio igual a nodos reales OK
-------------------------
Caso5: contenido OK
Caso5: primero OK
Caso5: ultimo OK
Caso5: cantidad OK
Caso5: un solo nodo OK
Caso5: fin de cadena OK
Caso5: tamanio igual a nodos reales OK
-------------------------
Caso6: contenido OK
Caso6: primero OK
Caso6: ultimo OK
Caso6: cantidad OK
Caso6: un solo nodo OK
Caso6: fin de cadena OK
Caso6: tamanio igual a nodos reales OK
-------------------------
Lista vacia contenido OK
Lista vacia cabeza OK
Lista vacia cola OK
Lista vacia tamanio OK
Lista vacia esta vacia OK
Lista vacia tamanio igual a nodos reales OK

### Dificultades
Hubo bastante complicaciones con las pruebas de lista.js, mayormente por la confusion entre arreglo y lista, lo arregle simplemente dejando de intentar agregar todos los elementos (A,B,C,D) al mismo tiempo y en ves haciendolo por metodos de la listaEnlazada

Caso 1: ningun nodo, agregar al final "A"

ANTES
cabeza --> [ null | null ] <-- cola

DESPUES
cabeza --> [ A | null ] <-- cola

Cambia: cabeza pasa a ser A, tamanio (de 0 a 1)
No cambia: cola

Caso 2: ningun nodo, agregar al inicio "A"

ANTES
cabeza --> [ null | null ] <-- cola

DESPUES
cabeza --> [ A | null ] <-- cola

Cambia: cabeza pasa a ser A, tamanio (de 0 a 1)
No cambia: cola 

Caso 3: un nodo, agregar al final "B"

ANTES
cabeza --> [ A | null ] <-- cola

DESPUES
cabeza --> [ A | * ] --> [ B | null ] <-- cola

Cambia: A.siguiente (apunta a B), cola (ahora es B), tamanio (de 1 a 2)
No cambia: cabeza

Caso 4: un nodo, agregar al inicio "B"

ANTES
cabeza --> [ A | null ] <-- cola

DESPUES
cabeza --> [ B | * ] --> [ A | null ] <-- cola

Cambia: cabeza ahora es B, y el siguiente de cabeza ahora apunta hacia A, tamanio (de 1 a 2)
No cambia: cola

Caso 5: tres nodos, agregar al final "D"

ANTES
cabeza --> [ A | * ] --> [ B | * ] --> [ C | null ] <-- cola

DESPUES
cabeza --> [ A | * ] --> [ B | * ] --> [ C | * ] --> [ D | null ] <-- cola

Cambia: la cola pasa a ser el nuevo nodo D , nodo C pasa a apuntar al nuevo nodo ,tamanio (de 3 a 4)
No cambia: cabeza, nodo B

Caso 6: tres nodos, agregar al inicio "D"

ANTES
cabeza --> [ A | * ] --> [ B | * ] --> [ C | null ] <-- cola

DESPUES
cabeza --> [ D | * ] --> [ A | * ] --> [ B | * ] --> [ C | null ] <-- cola

Cambia: la cabeza pasa a ser el nuevo nodo D , el nuevo nodo apunta a la cabeza anterior ,tamanio (de 3 a 4)
No cambia: cola, nodo A, nodo B, nodo C

## Minireto 3 (Patitas): corregir un historial sin perder el resto

### Decisiones
- Que devuelve insertarDespuesDe cuando no encuentra la referencia: false
- Se devuelve el dato (no el nodo) en buscar y eliminar porque: 

### Dibujos
(Eliminar cabeza, medio y cola; quitar el unico nodo; insertar en medio.)

### Orden de las asignaciones al insertar en medio
Primero: ... Despues: ... Si se invirtiera: ... (que se perderia)

### Por que localizar el anterior a la cola exige recorrer
...

### Complejidad
| Metodo | Tiempo | Espacio extra | Justificacion |
|--------|--------|---------------|---------------|
| buscar | ... | ... | ... |
| insertarDespuesDe | ... | ... | ... |
| eliminar | ... | ... | ... |

### Resultados de las seis situaciones
(Salida de la terminal.)
Prueba de romper la clase: ...

### Dificultades
...