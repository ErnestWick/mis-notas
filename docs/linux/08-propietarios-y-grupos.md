# 2.4 Propietarios y grupos (`chown`, `groups`)

En Linux, además de los permisos (`rwx`), cada archivo y carpeta tiene asignado **un usuario dueño** y **un grupo dueño**. Esto permite compartir recursos de forma controlada entre varios usuarios o servicios del sistema.

## Consultar tu usuario y tus grupos
Antes de cambiar propietarios, conviene saber quién eres en la terminal y a qué grupos perteneces:

```bash
whoami                       # Muestra el nombre de tu usuario actual
groups                       # Lista todos los grupos a los que pertenece tu usuario
id                           # Muestra tu UID (ID de usuario), GID (ID de grupo) y todos tus grupos
```

* *(Nota: En Ubuntu, pertenecer al grupo `sudo` es lo que te da permiso para ejecutar comandos como administrador).*

## Identificar dueño y grupo en un archivo (`ls -l`)
Cuando ejecutas `ls -l`, las columnas **3 y 4** muestran exactamente quién es el dueño y qué grupo controla ese elemento:

```bash
ls -l archivo.txt
# Salida típica: -rw-r--r-- 1 jamesdoe jamesdoe 1024 dic 24 15:00 archivo.txt
#                                 │        │
#                                 │        └── 4ta columna: Grupo dueño
#                                 └─────────── 3ra columna: Usuario dueño
```

---

## Cambiar el propietario y el grupo (`chown`)
El comando `chown` (*Change Owner*) permite transferir la propiedad de un archivo o carpeta. Debido a que implica ceder o tomar control de recursos, **casi siempre requiere `sudo`**.

### Sintaxis básica
```bash
sudo chown nuevo_usuario archivo.txt                 # Cambia únicamente el usuario dueño
sudo chown nuevo_usuario:nuevo_grupo archivo.txt     # Cambia dueño y grupo al mismo tiempo
sudo chown :nuevo_grupo archivo.txt                  # Cambia únicamente el grupo (equivalente a chgrp)
```

### Aplicar cambios a carpetas completas (`-R`)
Si necesitas cambiar el dueño de una carpeta y de **todo lo que hay dentro** (subcarpetas y archivos), usa la opción recursiva `-R`:

```bash
sudo chown -R jamesdoe:jamesdoe ~/mi_proyecto       # Devuelve el control total de una carpeta a tu usuario
```

---

## Buenas prácticas y casos reales
1. **Recuperar archivos creados por error con `sudo`:** Si ejecutaste `sudo touch nota.txt` o `sudo npm install` dentro de tu carpeta `/home` y ahora te da error de permisos al editar o borrar, recupéralos con:
   ```bash
   sudo chown -R USER:USER ~/carpeta_afectada
   ```
   *(La variable `$USER` toma automáticamente el nombre de tu usuario actual).*
2. **Nunca uses `chown -R` en carpetas del sistema:** Jamás cambies el dueño de rutas como `/etc`, `/usr`, `/var` o `/` hacia tu usuario normal; romperías los servicios internos de Ubuntu que necesitan pertenecer a `root`.
3. **Usa `chgrp` si solo quieres compartir con un equipo:** Existe el comando `chgrp nuevo_grupo archivo.txt` dedicado exclusivamente a cambiar el grupo, aunque `chown :nuevo_grupo` hace exactamente lo mismo con un solo comando.
