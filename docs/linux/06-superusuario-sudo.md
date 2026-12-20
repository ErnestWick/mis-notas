# 2.2 El superusuario (`sudo`, `su` y buenas prácticas)

En Linux existe una separación estricta entre los usuarios normales y el administrador del sistema (**`root`**). Mientras que tu usuario (`jamesdoe`) solo puede modificar archivos dentro de su carpeta personal (`/home/jamesdoe`), el usuario `root` tiene control absoluto sobre todo el equipo.

## Ejecutar un comando como administrador (`sudo`)
El comando `sudo` (*Superuser Do*) te permite ejecutar **un único comando puntual** con privilegios de administrador sin abandonar tu sesión normal:

```bash
sudo apt update              # Actualiza la lista de paquetes del sistema
sudo apt install tree        # Instala un programa nuevo en el sistema
sudo nano /etc/hosts         # Edita un archivo crítico de configuración
```

* **Contraseña:** Al usar `sudo`, la terminal te pedirá **tu propia contraseña de usuario** (no verás asteriscos ni puntos mientras la escribes; es normal por seguridad).
* **Memoria temporal:** Una vez que ingresas tu contraseña, `sudo` la recuerda durante **15 minutos** (por defecto en Ubuntu) para no pedírtela en cada comando seguido.

### Trucos rápidos con `sudo`
```bash
sudo !!                      # Repite el último comando agregando sudo al principio
sudo -k                      # Cierra de inmediato la sesión temporal de sudo (por seguridad)
sudo -l                      # Muestra qué comandos tienes permiso de ejecutar con sudo
```

## Cambiar de usuario en la terminal (`su`)
El comando `su` (*Substitute User*) sirve para iniciar sesión como otro usuario dentro de la misma terminal:

```bash
su - otro_usuario            # Cambia al usuario indicado cargando su entorno
sudo -i                      # Abre una sesión interactiva completa como root (el símbolo cambia de \$ a #)
```

* Para salir de una sesión `root` o de otro usuario y volver a tu cuenta normal, escribe **`exit`** o presiona **`Ctrl + D`**.
* *(Nota: En Ubuntu, la cuenta `root` viene deshabilitada por defecto para iniciar sesión directa; por eso siempre se prefiere usar `sudo` o `sudo -i`).*

## Buenas prácticas de seguridad
Tener permisos de administrador implica que un error de escritura puede dañar el sistema operativo. Sigue estas reglas de oro:

1. **Nunca trabajes permanentemente como `root`:** Usa tu usuario normal para tareas diarias y antepón `sudo` únicamente cuando un comando te arroje `Permission denied` (Permiso denegado).
2. **No uses `sudo` dentro de tu carpeta personal (`/home`):** Si ejecutas `sudo touch archivo.txt` dentro de tus documentos, el dueño del archivo será `root` y luego no podrás editarlo ni borrarlo desde tu usuario normal sin volver a usar `sudo`.
3. **Lee dos veces antes de presionar `Enter` con `sudo rm`:** Como superusuario, el sistema no te protegerá ni te pedirá confirmación si intentas borrar carpetas críticas como `/etc`, `/bin` o `/`.
4. **Revisa scripts antes de ejecutarlos con `sudo`:** Nunca descargues un script de internet y lo ejecutes directamente con permisos de administrador sin leer antes qué comandos contiene.
