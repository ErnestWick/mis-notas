# 3.1 Búsqueda de archivos y comandos (`find`, `which`, `whereis`)

Para localizar archivos dentro del sistema o identificar la ruta exacta donde reside un programa ejecutable.

## `find` (Búsqueda de archivos y directorios)
Recorre una ruta en tiempo real aplicando filtros por nombre, tipo, tamaño o permisos.

```bash
# Buscar por nombre exacto en el directorio actual
find . -name "notas.md"

# Buscar ignorando mayúsculas y minúsculas (-iname)
find /home -iname "*ubuntu*"

# Filtrar por tipo: solo archivos (-type f) o solo directorios (-type d)
find ~/laboratorio -type f -name "*.txt"

# Buscar archivos mayores a 10 MB
find /var/log -type f -size +10M
```

## `which` (Ruta del ejecutable activo)
Muestra la ubicación exacta del comando que se ejecutará al escribirlo en la terminal (busca dentro de la variable `$PATH`).

```bash
which python3
which bash
```

## `whereis` (Binarios, código fuente y manuales)
Localiza el archivo binario, las fuentes y las páginas de manual (`man`) asociadas a un comando.

```bash
whereis grep
whereis ls
```
