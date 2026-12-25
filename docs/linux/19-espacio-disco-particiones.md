# 5.2 Espacio en disco y particiones (`df -h`, `du -sh`, `lsblk`)

Comandos esenciales para auditar cuánto almacenamiento tienes libre, qué carpetas ocupan más espacio y cómo están organizados tus discos.

## `df` (Espacio libre en sistemas de archivos montados)

```bash
# Ver espacio usado y disponible en formato legible (-h: GB, MB)
df -h

# Filtrar sistemas virtuales temporales (snap/squashfs y tmpfs) para ver solo discos reales
df -h -x squashfs -x tmpfs
```

## `du` (Peso de carpetas y archivos específicos)

```bash
# Ver el tamaño total resumido (-s) de la carpeta actual
du -sh .

# Ver el peso de cada subcarpeta de primer nivel ordenado de mayor a menor
du -xhd 1 /home | sort -hr
```

## `lsblk` (Estructura de discos y particiones)

```bash
# Listar discos físicos, particiones, tamaños y puntos de montaje en forma de árbol
lsblk

# Incluir el tipo de sistema de archivos (ext4, ntfs, vfat) y UUID
lsblk -f
```
