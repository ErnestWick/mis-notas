# 1. Primeros Pasos y Orientación en el Sistema

Antes de instalar programas o limpiar el disco, conviene entender dónde guarda Linux cada cosa y cómo mantener tu sistema al día desde la terminal.

## 1.1 Estructura de carpetas en Linux
En Linux **no existen letras de unidad (`C:\`, `D:\`)**. Todo parte de una carpeta principal llamada **raíz (`/`)**:

| Carpeta | ¿Para qué sirve? | Equivalente en Windows |
| :--- | :--- | :--- |
| **`/`** | La raíz de todo el sistema. Todo cuelga de aquí. | `C:\` |
| **`/home/tu_usuario`** | **Tu carpeta personal.** Documentos, Descargas, Imágenes y tus configuraciones. | `C:\Users\TuUsuario` |
| **`/etc`** | Archivos de configuración global del sistema. | Configuraciones del sistema |
| **`/usr`** | Programas y recursos instalados para todos los usuarios. | `C:\Program Files` |
| **`/var`** | Registros (*logs*) y archivos que cambian constantemente. | `C:\ProgramData` |
| **`/media` y `/mnt`** | Lugar donde se montan memorias USB, discos externos o particiones de Windows. | Unidades `D:\`, `E:\` |

::: tip Regla de oro
En el uso diario trabajarás dentro de **`/home/tu_usuario`** (abreviado como **`~`**). Fuera de esa carpeta necesitarás permisos de administrador (`sudo`).
:::

## 1.2 Ver información de tu equipo y sistema
Cuando necesites revisar qué versión exacta de Linux o kernel tienes instalada:

```bash
# Ver sistema operativo, arquitectura y versión de kernel
hostnamectl

# Ver solo la versión de la distribución (ej. Ubuntu 24.04)
lsb_release -a

# Ver versión exacta del Kernel
uname -r
```

## 1.3 Actualizar el sistema de forma segura
En Ubuntu/Debian, actualizar desde la terminal toma dos pasos: actualizar la lista de paquetes (`update`) e instalar las mejoras (`upgrade`):

```bash
sudo apt update && sudo apt upgrade -y
```

* `sudo`: Ejecuta como administrador (no verás asteriscos al escribir tu contraseña).
* `&&`: Ejecuta el segundo comando solo si el primero terminó sin errores.
* `-y`: Confirma automáticamente con "Sí".

## 1.4 Consultar ayuda rápida sin leer manuales eternos

```bash
# Resumen rápido de opciones de cualquier comando
df --help

# Manual completo (presiona 'q' para salir)
man ls

# Ejemplos prácticos directos al grano (requiere: sudo apt install tldr)
tldr tar
```
