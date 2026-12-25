# 5.1 Gestión de procesos en ejecución (`ps`, `top`, `htop`, `kill`, `&`)

Cada programa o comando en ejecución en Linux es un **proceso** identificado por un número único llamado **PID** (*Process ID*).

## Inspección de procesos

```bash
# Listar procesos de la sesión actual
ps

# Ver todos los procesos activos del sistema con detalle de usuario, CPU y RAM
ps aux

# Filtrar un proceso específico con grep
ps aux | grep firefox
```

## Monitores interactivos en tiempo real

```bash
# Monitor clásico incluido en todo sistema Linux (salir con 'q')
top

# Monitor visual mejorado con colores y soporte de ratón (requiere instalación)
htop
```

## Ejecución en segundo plano (`&`) y control de trabajos

```bash
# Lanzar un comando directamente en segundo plano agregando & al final
sleep 60 &

# Ver procesos ejecutándose en segundo plano en la terminal actual
jobs

# Traer el proceso en segundo plano de vuelta al primer plano
fg
```

## Finalizar procesos (`kill`, `pkill`)

```bash
# Terminar un proceso de forma ordenada enviando su PID (señal SIGTERM)
kill 1234

# Forzar el cierre inmediato de un proceso bloqueado (señal SIGKILL / -9)
kill -9 1234

# Cerrar procesos por su nombre exacto
pkill firefox
```
