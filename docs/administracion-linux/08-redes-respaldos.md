# 8. Redes, Internet y Respaldos

Comandos esenciales para revisar tu conexión a internet, descargar archivos desde la terminal y respaldar tus carpetas importantes en un disco externo.

## 8.1 Ver tu dirección IP local, IP pública y Wi-Fi

```bash
# Ver tus interfaces de red e IP local de forma limpia
ip -br a

# Ver tu dirección IP pública (salida a internet)
curl -s ifconfig.me && echo ""

# Escanear redes Wi-Fi cercanas desde la terminal
nmcli device wifi list
```

## 8.2 Probar conexión y descargar archivos (`ping`, `curl`, `wget`)

```bash
# Probar si hay salida a internet (envía 4 paquetes y se detiene)
ping -c 4 google.com

# Descargar un archivo desde una URL
wget https://ejemplo.com

# Continuar una descarga pesada que se interrumpió a la mitad (-c)
wget -c https://ejemplo.com
```

## 8.3 Copias de seguridad rápidas con `rsync`
`rsync` es la mejor herramienta de Linux para respaldar carpetas: **solo copia los archivos nuevos o modificados**, ahorrando muchísimo tiempo frente a copiar y pegar todo de nuevo.

```bash
# Sincronizar tu carpeta Documentos hacia un disco externo
rsync -avh --progress ~/Documentos/ /media/\$USER/MI_DISCO/Respaldo_Documentos/
```
* `-a`: Conserva fechas, permisos y subcarpetas intactas.
* `-v`: Muestra qué archivos se están copiando.
* `-h`: Muestra tamaños legibles (MB/GB).
* `--progress`: Muestra el porcentaje de avance de cada archivo.

::: warning Cuidado con la barra diagonal final (`/`)
En `~/Documentos/`, poner la barra al final copia **el contenido** de la carpeta. Si la omites (`~/Documentos`), copiará la carpeta completa dentro del destino. Ante la duda, agrega `--dry-run` para simular la copia sin tocar ningún archivo.
:::
