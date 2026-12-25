# 6.4 Tareas programadas (`crontab`)

`cron` es el servicio de Linux encargado de ejecutar comandos o scripts automáticamente en fechas y horas programadas.

## Administrar tu tabla de tareas

```bash
# Editar tus tareas programadas (la primera vez pedirá elegir editor; elige nano)
crontab -e

# Listar las tareas programadas actualmente
crontab -l
```

## Sintaxis de `crontab`
Cada línea sigue esta estructura de 5 campos de tiempo seguidos del comando:

```text
* * * * * /ruta/completa/al/script.sh
│ │ │ │ │
│ │ │ │ └── Día de la semana (0 - 7, donde 0 y 7 son Domingo)
│ │ │ └──── Mes (1 - 12)
│ │ └────── Día del mes (1 - 31)
│ └──────── Hora (0 - 23)
└────────── Minuto (0 - 59)
```

## Ejemplos prácticos

```bash
# Ejecutar un script todos los días a las 02:30 AM
30 2 * * * /home/ernesto/scripts/respaldo.sh

# Ejecutar una tarea cada lunes a las 08:00 AM
0 8 * * 1 /home/ernesto/scripts/limpieza.sh

# Ejecutar un comando cada 15 minutos
*/15 * * * * /home/ernesto/scripts/monitoreo.sh >> /home/ernesto/monitoreo.log 2>&1
```
