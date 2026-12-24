# 2.3 Lectura y cambio de permisos (`chmod`, modos simbólico y octal)

En Linux, cada archivo y carpeta tiene permisos estrictos que definen **quién** puede leer, modificar o ejecutar su contenido. Esto evita que programas o usuarios alteren archivos ajenos por accidente.

## Cómo leer los permisos (`ls -l`)
Al listar archivos en formato largo con `ls -l`, verás una cadena de **10 caracteres** al principio de cada línea (por ejemplo, `-rwxr-xr--`):

```bash
ls -l                        # Muestra permisos, dueño, grupo, tamaño y fecha de cada archivo
```

Esta cadena se divide en **4 bloques**:

* **1. Tipo de archivo (1er carácter):** `-` indica un archivo normal; `d` indica un directorio (carpeta); `l` indica un enlace simbólico.
* **2. Dueño / User (`u` - caracteres 2, 3, 4):** Permisos del propietario del archivo (ej. `rwx`).
* **3. Grupo (`g` - caracteres 5, 6, 7):** Permisos de los usuarios que pertenecen al grupo dueño del archivo (ej. `r-x`).
* **4. Otros (`o` - caracteres 8, 9, 10):** Permisos para el resto de usuarios del sistema (ej. `r--`).

### Significado de cada letra
* **`r` (Read / Lectura):** Ver el contenido del archivo o listar los archivos dentro de una carpeta.
* **`w` (Write / Escritura):** Modificar o borrar el archivo, o crear/eliminar archivos dentro de una carpeta.
* **`x` (Execute / Ejecución):** Correr el archivo como un programa o script, o poder entrar (`cd`) a una carpeta.
* **`-` (Guion):** Permiso desactivado.

---

## Cambiar permisos: Modo Simbólico (con letras)
El comando `chmod` (*Change Mode*) permite **agregar (`+`)**, **quitar (`-`)** o **asignar (`=`)** permisos puntuales usando letras, sin alterar los demás.

* **Sujetos:** `u` (usuario/dueño), `g` (grupo), `o` (otros), `a` (todos / *all*).
* **Permisos:** `r` (lectura), `w` (escritura), `x` (ejecución).

```bash
chmod u+x script.sh          # Agrega permiso de ejecución solo al dueño (ideal para scripts o .AppImage)
chmod go-w documento.txt     # Quita el permiso de escritura al grupo y a otros
chmod a+r notas.txt          # Da permiso de lectura a todos los usuarios
chmod u=rwx,go=rx app.sh     # Fija permisos exactos: todo para el dueño, lectura/ejecución para el resto
```

---

## Cambiar permisos: Modo Octal (con números)
El modo octal asigna **todos los permisos de golpe** mediante un código de **3 dígitos** (el primero para el **Dueño**, el segundo para el **Grupo** y el tercero para **Otros**).

Cada permiso tiene un valor numérico que se suma por bloque:
* **`r` = 4**
* **`w` = 2**
* **`x` = 1**
* **`-` = 0**

| Número | Combinación | Permisos resultantes | Uso común |
| :--- | :--- | :--- | :--- |
| **`7`** | `4 + 2 + 1` | `rwx` (Control total) | Dueño de scripts, programas y carpetas |
| **`6`** | `4 + 2 + 0` | `rw-` (Leer y escribir) | Dueño de documentos, imágenes y archivos de texto |
| **`5`** | `4 + 0 + 1` | `r-x` (Leer y ejecutar) | Grupo/otros en carpetas y programas compartidos |
| **`4`** | `4 + 0 + 0` | `r--` (Solo lectura) | Grupo/otros en documentos públicos |
| **`0`** | `0 + 0 + 0` | `---` (Sin acceso) | Archivos privados donde nadie más debe entrar |

```bash
chmod 755 script.sh          # rwxr-xr-x: Estándar para programas, scripts y carpetas
chmod 644 archivo.txt        # rw-r--r--: Estándar para archivos de texto, fotos y documentos
chmod 600 clave_privada.pem  # rw-------: Archivo estrictamente privado (solo tú puedes leerlo y editarlo)
```

---

## Buenas prácticas de seguridad con permisos
1. **Nunca uses `chmod 777` por desesperación:** Dar permiso de lectura, escritura y ejecución a *todo el mundo* es un fallo grave de seguridad; cualquier usuario o proceso podría modificar o inyectar código en ese archivo.
2. **Las carpetas necesitan permiso `x` para abrirse:** Si a una carpeta le pones permisos `644` (sin `x`), podrás ver su nombre con `ls`, pero recibirás `Permission denied` al intentar entrar con `cd`. Para carpetas usa **`755`** (o **`700`** si es privada).
3. **Usa `chmod u+x` para programas portables:** Si descargas una aplicación portable (como archivos `.AppImage` o binarios en `~/apps`) y no abre al darle doble clic, dale permiso de ejecución únicamente a tu usuario con `chmod u+x`.
