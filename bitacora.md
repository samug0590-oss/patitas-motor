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