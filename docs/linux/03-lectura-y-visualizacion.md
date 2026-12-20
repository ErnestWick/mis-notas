# 1.3 Lectura y visualización rápida de archivos

Antes de abrir un editor de texto pesado, la terminal ofrece comandos muy rápidos para inspeccionar el contenido de archivos de configuración, código o registros del sistema (*logs*) sin riesgo de modificarlos por accidente.

## Ver todo el contenido (`cat`)
Imprime el texto completo del archivo directamente en la terminal. Es ideal para archivos cortos, pero saturará tu pantalla si el archivo tiene cientos de líneas:

```bash
cat notas.txt
cat -n notas.txt       # Muestra el contenido con el número de cada línea
cat archivo1.txt archivo2.txt   # Muestra ambos archivos seguidos
```

* `-n`: Numera todas las líneas de salida (muy útil para ubicar errores en archivos de configuración).

## Leer archivos largos paso a paso (`less`)
Abre el archivo en una vista interactiva y paginada sin cargar todo el texto de golpe en la pantalla, ideal para revisar registros largos del sistema:

```bash
less /var/log/syslog
```

### Atajos dentro de `less`
* **Flechas Arriba / Abajo** o **Espacio**: Desplazarse línea por línea o página por página.
* `/palabra`: Busca una palabra específica dentro del archivo (presiona `n` para saltar a la siguiente coincidencia).
* `g` / `G`: Salta directo al inicio (`g`) o al final (`G`) del documento.
* `q`: Sale del visor y regresa a la terminal.

## Ver las primeras líneas (`head`)
Muestra únicamente el inicio de un archivo (por defecto imprime las **primeras 10 líneas**):

```bash
head notas.txt
head -n 5 notas.txt    # Muestra únicamente las primeras 5 líneas
head -n 20 /etc/passwd # Muestra los primeros 20 registros
```

## Ver las últimas líneas (`tail`)
Muestra únicamente el final de un archivo (por defecto imprime las **últimas 10 líneas**). Es uno de los comandos más usados para revisar errores recientes:

```bash
tail notas.txt
tail -n 5 notas.txt    # Muestra únicamente las últimas 5 líneas
tail -f /var/log/syslog # Monitorea el archivo en tiempo real mientras recibe nuevos datos
```

* `-f` (*follow*): Mantiene el archivo abierto y muestra las líneas nuevas en vivo conforme se escriben (presiona `Ctrl + C` para detenerlo).

## Contar líneas, palabras y caracteres (`wc`)
Como complemento rápido de lectura, `wc` (*word count*) te da estadísticas exactas de un archivo sin tener que abrirlo:

```bash
wc -l notas.txt        # Cuenta cuántas líneas tiene el archivo
wc -w notas.txt        # Cuenta cuántas palabras contiene
```
