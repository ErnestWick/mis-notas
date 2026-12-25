# 6.2 Conexión remota segura (`ssh` básico)

`SSH` (*Secure Shell*) permite administrar servidores o equipos remotos de forma cifrada a través de la terminal.

## Conexión básica con usuario y contraseña

```bash
# Sintaxis: ssh usuario@direccion_ip_o_dominio
ssh ernesto@192.168.1.50

# Conectarse usando un puerto personalizado (-p)
ssh -p 2222 ernesto@192.168.1.50
```

## Autenticación con llaves SSH (sin contraseña)
Es el método más seguro y recomendado para servidores y servicios como GitHub:

```bash
# 1. Generar un par de llaves Ed25519 en tu equipo local
ssh-keygen -t ed25519 -C "tu_correo@ejemplo.com"

# 2. Copiar tu llave pública al servidor remoto
ssh-copy-id ernesto@192.168.1.50
```

## Transferencia segura de archivos (`scp`)

```bash
# Copiar un archivo local hacia el servidor remoto
scp reporte.pdf ernesto@192.168.1.50:/home/ernesto/

# Descargar un archivo desde el servidor remoto hacia tu carpeta actual (.)
scp ernesto@192.168.1.50:/var/log/syslog .
```
