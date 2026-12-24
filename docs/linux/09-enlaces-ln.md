# 2.5 Enlaces simbólicos y duros (`ln -s`, accesos directos)

En Linux, los enlaces permiten acceder a un archivo o carpeta desde **otra ubicación** sin tener que duplicar el archivo ni gastar espacio extra en el disco duro. Existen dos tipos: **enlaces simbólicos** (los más usados) y **enlaces duros**.

## 1. Enlaces simbólicos o blandos (`ln -s`)
Un enlace simbólico (*symlink*) funciona exactamente igual que un **acceso directo** en Windows. Es un archivo ligero que simplemente "apunta" a la ruta donde vive el archivo o carpeta original.

```bash
ln -s /ruta/al/archivo_original /ruta/del/enlace    # Sintaxis general
ln -s ~/Applications/XerahS.AppImage ~/Desktop/XerahS # Crea un acceso directo en el Escritorio
ln -s /var/www/html/mi_proyecto ~/proyecto_web      # Crea un acceso directo a una carpeta completa
```

### Características clave de los enlaces simbólicos
* **Apuntan a archivos o carpetas:** Funcionan tanto para archivos individuales como para directorios completos e incluso entre diferentes particiones o discos.
* **Cómo identificarlos (`ls -l`):** Empiezan con la letra **`l`** y muestran una flecha `->` indicando a dónde apuntan:
  ```bash
  ls -l ~/Desktop/XerahS
  # Salida: lrwxrwxrwx 1 ernesto ernesto 35 dic 24 15:30 XerahS -> /home/ernesto/Applications/XerahS.AppImage
  ```
* **Qué pasa si borras el original:** El enlace queda **roto** (la terminal suele mostrarlo en rojo parpadeante) porque apunta a un destino que ya no existe.
* **Qué pasa si borras el enlace:** El archivo original **no sufre ningún daño**; solo eliminas el acceso directo.

---

## 2. Enlaces duros (`ln`)
Un enlace duro (*hard link*) no apunta a la ruta del archivo, sino directamente a los **datos físicos en el disco duro** (al mismo *inodo*). Es como tener dos nombres distintos para exactamente el mismo archivo.

```bash
ln archivo_original.txt copia_vinculada.txt         # Crea un enlace duro (sin la bandera -s)
```

### Características clave de los enlaces duros
* **Sincronización automática:** Si editas `archivo_original.txt`, los cambios aparecen al instante en `copia_vinculada.txt` porque ambos son el mismo archivo en el disco.
* **Resistentes al borrado:** Si borras `archivo_original.txt`, el archivo **sigue existiendo** y funcionando a través de `copia_vinculada.txt`. Los datos solo se borran del disco cuando eliminas *todos* los enlaces duros que apuntan a ellos.
* **Limitaciones:** Solo funcionan con **archivos** (no con carpetas) y ambos deben estar dentro de la **misma partición** del disco.

---

## Comparativa rápida

| Característica | Enlace Simbólico (`ln -s`) | Enlace Duro (`ln`) |
| :--- | :--- | :--- |
| **¿Qué es?** | Un acceso directo a una ruta | Otro nombre para los mismos datos en disco |
| **¿Funciona con carpetas?** | Sí | No |
| **¿Cruza particiones/discos?** | Sí | No |
| **Si borras el original...** | El enlace se rompe | El enlace sigue funcionando con los datos intactos |
| **Frecuencia de uso** | **Muy alta (99% de los casos)** | Baja (copias de seguridad y sistemas) |

---

## Buenas prácticas al crear enlaces
1. **Usa siempre rutas absolutas con `ln -s`:** Escribe la ruta completa desde `/` o `~` (por ejemplo, `ln -s ~/apps/programa ~/Desktop/programa`). Si usas rutas relativas y luego mueves el enlace de carpeta, se romperá.
2. **No agregues `/` al final al borrar un enlace a una carpeta:** Si creaste un enlace simbólico a una carpeta y quieres borrarlo, ejecuta `rm nombre_enlace` (sin barra diagonal al final). Usar `rm -rf nombre_enlace/` podría borrar el contenido de la carpeta original.
3. **Actualiza enlaces fácilmente con `-sf`:** Si necesitas que un enlace apunte a una nueva versión de un programa (por ejemplo, al actualizar un `.AppImage`), usa `-sf` (*symbolic + force*) para sobrescribirlo sin tener que borrarlo antes:
   ```bash
   ln -sf ~/Applications/Programa-v2.AppImage ~/Desktop/Programa
   ```
