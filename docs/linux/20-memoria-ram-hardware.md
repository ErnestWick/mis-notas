# 5.3 Memoria RAM y hardware del sistema (`free -h`, `lscpu`, `uname -a`)

Para consultar el uso de memoria y las especificaciones técnicas del equipo desde la terminal.

## `free` (Uso de memoria RAM y Swap)

```bash
# Mostrar memoria total, usada, libre y disponible en formato legible
free -h
```

> **Nota:** En Linux, la columna **`available`** indica la memoria real disponible para iniciar nuevas aplicaciones sin necesidad de usar memoria de intercambio (*Swap*), ya que Linux aprovecha la RAM libre como caché de disco (`buff/cache`).

## `lscpu` (Información del procesador)

```bash
# Ver arquitectura, modelo de CPU, número de núcleos e hilos
lscpu
```

## `uname` y detalles del sistema operativo

```bash
# Ver versión del kernel de Linux, nombre del host y arquitectura
uname -a

# Ver la versión exacta de Ubuntu instalada
lsb_release -a
```
