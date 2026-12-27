# 5. Rendimiento, Memoria y Procesos

Cuando tu computadora se sienta lenta o un programa deje de responder, estas herramientas te permiten ver qué está consumiendo recursos y detener procesos bloqueados.

## 5.1 Revisar cuánta memoria RAM usas realmente (`free`)
El comando `free` muestra el uso de la memoria RAM y de la memoria de intercambio (*Swap*):

```bash
free -h
```

::: tip Cómo leer correctamente `free -h`
No te asustes si la columna **`free`** aparece muy baja. Linux aprovecha la RAM libre para acelerar programas en **`buff/cache`** y la libera al instante cuando la necesitas. El dato real de memoria disponible está en la columna **`available`**.
:::

## 5.2 Monitor de actividad en terminal (`htop`)
Es el equivalente al Administrador de Tareas de Windows dentro de la terminal, con colores y navegación interactiva:

```bash
# Instalar si no viene incluido
sudo apt install htop -y

# Ejecutar monitor
htop
```
* Presiona **`F6`** para ordenar por consumo de CPU (`PERCENT_CPU`) o memoria (`PERCENT_MEM`).
* Presiona **`F9`** para cerrar el proceso seleccionado.
* Presiona **`q`** o **`F10`** para salir.

## 5.3 Cerrar programas congelados (`kill`, `pkill`, `xkill`)

### Cerrar por nombre del programa (`pkill`)
```bash
# Cierre amable (permite guardar datos)
pkill firefox

# Cierre forzado inmediato (si está totalmente congelado)
pkill -9 firefox
```

### Cerrar haciendo clic en la ventana (`xkill`)
Si tienes una ventana gráfica congelada y no sabes cómo se llama el proceso:
```bash
xkill
```
El cursor cambiará a una **`X`** (o calavera). Haz clic sobre la ventana congelada y se cerrará al instante. *(Presiona clic derecho o `Esc` para cancelar).*

## 5.4 Ver qué programas retrasan el encendido (`systemd-analyze`)
Si notas que tu equipo tarda mucho en arrancar, revisa qué servicios consumen más segundos al iniciar:

```bash
# Tiempo total de arranque
systemd-analyze

# Lista de servicios ordenados del más lento al más rápido
systemd-analyze blame | head -n 15
```
