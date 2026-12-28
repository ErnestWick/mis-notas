# Personalización del Entorno y Tips de Terminal

En Ubuntu (entorno de escritorio **GNOME**), puedes modificar el comportamiento visual y de accesibilidad directamente desde la terminal utilizando la herramienta `gsettings`. Esto resulta más rápido que navegar por los menús gráficos y te permite revertir cambios fácilmente.

## 1. Escalado de texto y accesibilidad

Si sientes que las fuentes del sistema o de los navegadores se ven pequeñas en pantallas Full HD, puedes escalar **únicamente el texto** sin alterar la resolución ni el tamaño de los iconos.

```bash
# Aumentar el tamaño del texto un 10% (el valor base es 1.0)
gsettings set org.gnome.desktop.interface text-scaling-factor 1.10

# Consultar el valor de escala actual
gsettings get org.gnome.desktop.interface text-scaling-factor

# Restaurar el tamaño de texto original de fábrica
gsettings reset org.gnome.desktop.interface text-scaling-factor
```

::: tip ¿Cuándo usar escalado de texto vs. escalado de pantalla?
Usa `text-scaling-factor` cuando los iconos y barras se vean bien, pero quieras leer con mayor comodidad. Si toda la interfaz se ve demasiado pequeña, utiliza el **escalado fraccionario** (125% o 150%) desde *Configuración > Pantallas*.
:::

## 2. Ajustes rápidos de interfaz (GNOME)

Otros parámetros útiles que puedes aplicar al instante en tu sesión de Ubuntu:

```bash
# Cambiar entre modo oscuro y modo claro
gsettings set org.gnome.desktop.interface color-scheme 'prefer-dark'
gsettings set org.gnome.desktop.interface color-scheme 'default'

# Mostrar porcentaje de batería y segundos en el reloj superior
gsettings set org.gnome.desktop.interface show-battery-percentage true
gsettings set org.gnome.desktop.interface clock-show-seconds true

# Minimizar ventanas al hacer clic en su icono del Dock lateral
gsettings set org.gnome.shell.extensions.dash-to-dock click-action 'minimize'
```

## 3. Trucos de velocidad en la terminal (Bash)

Combina la configuración del sistema con estos comandos para evitar repetir escritura en tu flujo diario:

```bash
# Repetir el último comando ejecutado
!!

# Ejecutar el último comando añadiendo permisos de administrador (sudo)
sudo !!

# Buscar un comando específico dentro de tu historial
history | grep gsettings

# Crear un alias temporal para actualizaciones rápidas
alias actualizar="sudo apt update && sudo apt upgrade -y"
```

### Atajos de teclado indispensables
* **`Ctrl + R`**: Busca de forma interactiva en tu historial de comandos mientras escribes.
* **`Ctrl + L`**: Limpia la pantalla de la terminal (equivalente a escribir `clear`).
* **`Ctrl + A` / `Ctrl + E`**: Mueve el cursor al inicio o al final de la línea actual.
* **`Ctrl + W`**: Borra la palabra completa anterior al cursor.
