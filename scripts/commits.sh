#!/usr/bin/env bash
# Crea un commit por MiniReto (3 a 12) a partir de los archivos de esta entrega.
# Antes de cada commit ejecuta las pruebas de esa etapa: si alguna falla, se detiene.
#
# Uso (desde la raiz de tu repositorio patitas-motor, con los archivos ya copiados):
#   bash scripts/commits.sh
#
# Nota honesta: los archivos se te entregan terminados. El script devuelve cada archivo a la
# version que le corresponde en cada etapa (por ejemplo ListaEnlazada sin recursion hasta el
# reto 11), pero las fechas de los commits son las del momento en que lo ejecutas.
set -e

if [ ! -d .git ]; then
    echo "Ejecuta este script dentro de tu repositorio (la carpeta que tiene .git)."
    exit 1
fi

TMP=$(mktemp -d)
QUITAR_MARCAS='/\/\/ (>>>|<<<) MR[0-9]+/d'

cp src/estructuras/ListaEnlazada.js "$TMP/lista_final.js"
cp src/simulacion.js "$TMP/sim_final.js"
cp src/dominio/catalogo.js "$TMP/catalogo_final.js"

# Versiones de cada etapa: se quitan los bloques de los retos que aun no existen.
sed -E '/>>> MR7/,/<<< MR7/d;/>>> MR11/,/<<< MR11/d' "$TMP/lista_final.js" | sed -E "$QUITAR_MARCAS" > "$TMP/lista_mr3.js"
sed -E '/>>> MR11/,/<<< MR11/d' "$TMP/lista_final.js" | sed -E "$QUITAR_MARCAS" > "$TMP/lista_mr7.js"
sed -E "$QUITAR_MARCAS" "$TMP/lista_final.js" > "$TMP/lista_mr11.js"
sed -E '/>>> MR8/,/<<< MR8/d' "$TMP/sim_final.js" | sed -E "$QUITAR_MARCAS" > "$TMP/sim_mr6.js"
sed -E "$QUITAR_MARCAS" "$TMP/sim_final.js" > "$TMP/sim_mr8.js"
sed -E '/>>> MR10/,/<<< MR10/d' "$TMP/catalogo_final.js" | sed -E "$QUITAR_MARCAS" > "$TMP/catalogo_mr9.js"
sed -E "$QUITAR_MARCAS" "$TMP/catalogo_final.js" > "$TMP/catalogo_mr10.js"

probar() {
    for t in "$@"; do
        if ! node "pruebas/$t.js" > /dev/null; then
            echo "FALLO pruebas/$t.js: revisa antes de seguir (ejecutalo para ver el detalle)."
            exit 1
        fi
    done
}

confirmar() {
    mensaje="$1"
    shift
    git add "$@"
    git commit -q -m "$mensaje"
    echo "OK  $mensaje"
}

# MiniReto 3
git rm -q --ignore-unmatch src/Nodo.js src/ListaEnlazada.js
cp "$TMP/lista_mr3.js" src/estructuras/ListaEnlazada.js
probar lista edicion
confirmar "MiniReto 3: buscar, insertarDespuesDe y eliminar; las estructuras pasan a src/estructuras/" \
    src/estructuras/Nodo.js src/estructuras/ListaEnlazada.js pruebas/ayuda.js pruebas/nodos.js pruebas/lista.js pruebas/edicion.js

# MiniReto 4
probar registro
confirmar "MiniReto 4: RegistroClinico con una lista por mascota y reporte clinico" \
    src/formato.js src/dominio/atenciones.js src/dominio/RegistroClinico.js src/reporte.js pruebas/registro.js
git tag -f v0.1 > /dev/null

# MiniReto 5
confirmar "MiniReto 5: Cola FIFO con nodos y medicion contra un arreglo" \
    src/estructuras/Cola.js pruebas/cola.js pruebas/medir-cola.js

# MiniReto 6
cp "$TMP/sim_mr6.js" src/simulacion.js
probar cola recepcion
confirmar "MiniReto 6: Recepcion con dos colas y simulacion con reloj" \
    src/dominio/Recepcion.js src/simulacion.js pruebas/recepcion.js

# MiniReto 7
cp "$TMP/lista_mr7.js" src/estructuras/ListaEnlazada.js
probar pila editor posiciones lista edicion
confirmar "MiniReto 7: Pila y Editor con deshacer y rehacer" \
    src/estructuras/Pila.js src/dominio/Editor.js src/estructuras/ListaEnlazada.js pruebas/pila.js pruebas/editor.js pruebas/posiciones.js

# MiniReto 8
cp "$TMP/sim_mr8.js" src/simulacion.js
probar integracion recepcion
confirmar "MiniReto 8: la simulacion registra las atenciones a traves del Editor" \
    src/simulacion.js pruebas/integracion.js
git tag -f v0.2 > /dev/null

# MiniReto 9
cp "$TMP/catalogo_mr9.js" src/dominio/catalogo.js
probar catalogo
confirmar "MiniReto 9: catalogo recursivo: contar, listar y profundidad" \
    src/dominio/catalogo.js pruebas/catalogo.js

# MiniReto 10
cp "$TMP/catalogo_mr10.js" src/dominio/catalogo.js
probar catalogo servicios
confirmar "MiniReto 10: buscar servicio, ruta, paquete con descuento y rango de precios" \
    src/dominio/catalogo.js pruebas/servicios.js

# MiniReto 11
cp "$TMP/lista_mr11.js" src/estructuras/ListaEnlazada.js
probar recursion lista edicion posiciones
confirmar "MiniReto 11: recursion en la lista enlazada (tamanio, costo, busqueda y al reves)" \
    src/estructuras/ListaEnlazada.js pruebas/recursion.js pruebas/medir-recursion.js

# MiniReto 12
probar todo
node demo.js > /dev/null
# La bitacora de uso de IA se agrega al final de tu bitacora.md (revisala antes de entregar).
if [ -f bitacora_agregar.md ]; then
    [ -f bitacora.md ] && printf '\n\n' >> bitacora.md
    cat bitacora_agregar.md >> bitacora.md
    rm bitacora_agregar.md
fi
git add -A
git commit -q -m "Patitas v1.0 - MiniReto 12: demo.js, pruebas/todo.js, README del producto y bitacora de uso de IA"
git tag -f v1.0 > /dev/null
echo "OK  Patitas v1.0 - MiniReto 12"

rm -rf "$TMP"
echo ""
echo "Listo. Revisa con:  git log --oneline"
echo "Sube todo con:      git push && git push --tags --force"
