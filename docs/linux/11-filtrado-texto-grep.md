# 3.2 Filtrado de texto dentro de archivos (`grep`, expresiones básicas)

`grep` inspecciona archivos línea por línea para extraer aquellas que coinciden con un texto o patrón.

## Opciones principales de `grep`

```bash
# Buscar una palabra exacta en un archivo
grep "error" sistema.log

# Ignorar mayúsculas/minúsculas (-i) y mostrar el número de línea (-n)
grep -in "warning" sistema.log

# Buscar de forma recursiva (-r) dentro de todos los archivos de una carpeta
grep -rn "TODO" ~/proyectos/

# Invertir búsqueda (-v): muestra líneas que NO contienen el patrón
grep -v "DEBUG" sistema.log
```

## Expresiones regulares básicas
Permiten crear patrones flexibles:

* `^` : Inicio de línea.
* `$` : Fin de línea.
* `.` : Cualquier carácter individual.
* `*` : Cero o más repeticiones del carácter anterior.

```bash
# Líneas que empiezan con "Error"
grep "^Error" registro.txt

# Líneas que terminan en ".conf" (se usa \ para escapar el punto literal)
grep "\.conf\$" listado.txt

# Líneas que no están vacías
grep "." archivo.txt
```
