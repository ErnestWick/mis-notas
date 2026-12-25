# 6.1 Diagnóstico de red y descargas (`ip a`, `ping`, `curl`, `wget`)

Herramientas básicas para verificar conectividad, revisar direcciones IP y descargar recursos desde internet en la consola.

## Configuración IP y conectividad

```bash
# Mostrar interfaces de red (Ethernet, Wi-Fi) y direcciones IP asignadas
ip a

# Ver la tabla de enrutamiento (puerta de enlace / router)
ip route

# Comprobar conectividad hacia un servidor (limitar a 4 paquetes con -c 4)
ping -c 4 8.8.8.8
ping -c 4 google.com
```

## Descargas y peticiones HTTP (`curl` y `wget`)

```bash
# Descargar un archivo directamente desde una URL con wget
wget https://ejemplo.com

# Descargar un archivo guardándolo con su nombre original usando curl (-O)
curl -O https://ejemplo.com

# Consultar únicamente las cabeceras HTTP de una página (-I)
curl -I https://github.com
```
