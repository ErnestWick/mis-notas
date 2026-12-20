# 2.1 Jerarquía de carpetas en Linux

A diferencia de Windows, donde los discos se dividen por letras (`C:\`, `D:\`), en Linux **todo parte de un único directorio raíz representado por una barra diagonal (`/`)**. Todos los discos, particiones y dispositivos USB se conectan ("montan") como carpetas dentro de esa misma estructura.

## Mapa general del sistema de archivos
Puedes explorar la raíz de tu sistema en cualquier momento ejecutando:

```bash
ls -la /
```

## Directorios principales que debes conocer

### `/` (Raíz o *Root*)
Es el nivel más alto y el origen de todo el sistema de archivos. Solo el administrador (`root`) tiene permisos para crear o borrar archivos directamente aquí.

### `/home` (Carpetas personales de los usuarios)
Aquí se guardan los archivos personales, configuraciones propias, descargas y aplicaciones portables de cada usuario del equipo (por ejemplo, `/home/ernesto` o `~`).

```bash
ls -la /home
```

### `/etc` (Archivos de configuración del sistema)
Contiene los archivos de texto que controlan cómo funcionan el sistema operativo y los programas instalados (redes, usuarios, repositorios, servicios).

```bash
ls /etc
cat /etc/os-release      # Muestra la versión exacta de tu distribución Linux
```

### `/var` (Archivos variables y registros)
Almacena datos que cambian constantemente mientras usas el equipo: registros de actividad (*logs*), cachés de paquetes, colas de impresión y bases de datos locales.

```bash
ls /var/log              # Carpeta donde se guardan los registros de eventos y errores
```

### `/bin` y `/usr/bin` (Programas y comandos esenciales)
Guardan los archivos ejecutables de los comandos que usas a diario en la terminal (`ls`, `cp`, `mkdir`, `cat`, `git`). En sistemas modernos como Ubuntu, `/bin` es un enlace directo hacia `/usr/bin`.

```bash
which ls                 # Muestra la ruta exacta donde vive el programa "ls"
```

### `/opt` (Software opcional o de terceros)
Se utiliza para instalar programas externos completos que no vienen en los repositorios oficiales de la distribución (como navegadores como Google Chrome, editores o herramientas empresariales).

### `/root` (Carpeta personal del superusuario)
Es el directorio personal exclusivo del administrador del sistema (`root`). No debe confundirse con la raíz `/`.

### `/tmp` (Archivos temporales)
Espacio abierto para que los programas y usuarios guarden archivos temporales. Su contenido se borra automáticamente cada vez que reinicias la computadora.

### `/media` y `/mnt` (Dispositivos externos y montajes)
* **`/media`**: Ubuntu monta aquí automáticamente las memorias USB o discos duros externos que conectas.
* **`/mnt`**: Se usa tradicionalmente para montar particiones o discos de forma manual.

### `/dev` (Dispositivos de hardware)
En Linux, **todo es un archivo**, incluido el hardware. Aquí aparecen representados tus discos duros (`nvme0n1`, `sda`), la memoria RAM, la webcam y las terminales.

```bash
ls /dev/nvme*            # Lista las unidades de estado sólido NVMe conectadas
```
