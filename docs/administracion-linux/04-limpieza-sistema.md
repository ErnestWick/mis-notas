# 4. Limpieza y Mantenimiento del Sistema

Con el tiempo, las actualizaciones, los registros del sistema y las cachés van ocupando gigabytes innecesarios. Así puedes liberar espacio de forma segura sin romper nada.

## 4.1 Limpiar paquetes antiguos y caché de `apt`

```bash
# 1. Eliminar dependencias huérfanas que ya ningún programa necesita
sudo apt autoremove --purge -y

# 2. Borrar los archivos instaladores (.deb) guardados en caché
sudo apt clean
```

## 4.2 Reducir el tamaño de los registros del sistema (`journalctl`)
Linux guarda registros (*logs*) de todo lo que ocurre en el sistema, los cuales pueden crecer varios gigabytes con los meses:

```bash
# Ver cuánto espacio ocupan los logs actualmente
journalctl --disk-usage

# Conservar únicamente los registros de los últimos 7 días
sudo journalctl --vacuum-time=7d
```

## 4.3 Limpiar versiones viejas de Snap y cachés de usuario

### Eliminar revisiones desactivadas de Snap
Snap conserva por defecto versiones anteriores de cada aplicación por si necesitas revertir una actualización. Puedes eliminar las que están marcadas como `disabled`:

```bash
# Ver todas las versiones instaladas (incluyendo las desactivadas)
snap list --all
```
*(Para borrar una revisión antigua específica: `sudo snap remove nombre-app --revision=NUMERO`)*

### Limpiar miniaturas y caché temporal de usuario
```bash
# Ver cuánto pesa tu carpeta de caché personal
du -sh ~/.cache

# Borrar miniaturas antiguas de imágenes y videos (se regeneran solas al abrir carpetas)
rm -rf ~/.cache/thumbnails/*
```

## 4.4 Encontrar archivos gigantes olvidados
Si quieres localizar archivos de más de **500 MB** dentro de tu carpeta personal (como videos, ISOs o respaldos viejos):

```bash
find ~ -type f -size +500M -exec ls -lh {} + 2>/dev/null
```
