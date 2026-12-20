# 1.2 Gestión de archivos y directorios

Una vez que sabes moverte por las carpetas, el siguiente paso es crear, duplicar, mover y borrar elementos desde la terminal con seguridad y rapidez.

## Crear carpetas (`mkdir`)
Crea uno o varios directorios nuevos. Puedes crear rutas completas o estructuras de carpetas de un solo golpe:

```bash
mkdir proyectos
mkdir -p proyectos/linux/practicas
mkdir -p web/{html,css,js}
```

* `-p`: Crea las carpetas padre necesarias si aún no existen (evita errores si la ruta intermedia no está creada).
* `{a,b,c}`: Expansión de llaves; crea múltiples subcarpetas hermanas en un solo comando.

## Crear archivos vacíos o actualizar fechas (`touch`)
Genera uno o varios archivos nuevos al instante, ideal para hacer pruebas rápidas sin abrir un editor. Si el archivo ya existe, actualiza su fecha y hora de última modificación sin alterar su contenido:

```bash
touch notas.txt script.sh
touch dia_{1..5}.md       # Crea dia_1.md, dia_2.md, ..., dia_5.md
```

## Copiar archivos y carpetas (`cp`)
Duplica un elemento indicando primero el origen y después el destino:

```bash
cp notas.txt notas_copia.txt
cp -i notas.txt destino/
cp -r proyectos proyectos_respaldo
cp -a proyectos proyectos_backup_exacto
```

* `-r`: Copia de forma recursiva (obligatorio cuando vas a copiar carpetas con contenido dentro).
* `-i`: Modo interactivo; pide confirmación antes de sobrescribir un archivo si ya existe en el destino.
* `-a`: Modo archivo (*archive*); copia carpetas conservando intactos todos los permisos, propietarios y fechas originales (ideal para respaldos).

## Mover o renombrar (`mv`)
Este comando cumple dos funciones según el destino que le indiques (no necesita `-r` para mover carpetas):

```bash
mv notas.txt documentos/         # Mueve el archivo dentro de la carpeta documentos
mv script.sh instalador.sh       # Renombra el archivo en el mismo lugar
mv -i archivo.txt documentos/    # Pide confirmación antes de sobrescribir si ya existe
mv -n archivo.txt documentos/    # No sobrescribe nunca si el archivo ya existe en el destino
```

## Eliminar archivos y carpetas (`rm` y `rmdir`)
Borra elementos de forma **permanente** (desde la terminal no van a la papelera de reciclaje):

```bash
rmdir carpeta_vacia              # Borra una carpeta únicamente si está completamente vacía
rm notas_copia.txt               # Borra un archivo
rm -i archivo_importante.txt     # Pide confirmación antes de borrar
rm -r proyectos_respaldo         # Borra una carpeta y todo su contenido
```

* `-r`: Elimina de forma recursiva (carpetas y todo lo que tengan adentro).
* `-i`: Pide confirmación antes de cada borrado (muy recomendado cuando usas comodines como `rm -i *.txt`).
* `-f`: Fuerza el borrado sin pedir confirmación ni mostrar errores si el archivo no existe. *(⚠️ **Precaución:** Nunca ejecutes `rm -rf` sin revisar dos veces la ruta exacta).*
