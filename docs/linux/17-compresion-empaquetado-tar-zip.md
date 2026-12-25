# 4.4 Compresión y empaquetado (`tar`, `gzip`, `zip`, `unzip`)

En Linux se diferencia entre **empaquetar** (unir varios archivos en uno solo con `tar`) y **comprimir** (reducir su tamaño con `gzip` o `zip`).

## `tar` + `gzip` (`.tar.gz` o `.tgz`)
Es el estándar en Linux porque conserva los permisos y propietarios originales de los archivos.

```bash
# Empaquetar y comprimir una carpeta (-c: crear, -z: gzip, -v: verbose, -f: archivo)
tar -czvf respaldo.tar.gz carpeta_proyecto/

# Extraer el contenido de un archivo .tar.gz (-x: extraer)
tar -xzvf respaldo.tar.gz

# Extraer en una ruta específica (-C)
tar -xzvf respaldo.tar.gz -C ~/destino/

# Listar el contenido sin descomprimir (-t)
tar -tzvf respaldo.tar.gz
```

## `zip` y `unzip` (Compatibilidad multiplataforma)

```bash
# Comprimir una carpeta de forma recursiva (-r)
zip -r respaldo.zip carpeta_proyecto/

# Descomprimir en el directorio actual
unzip respaldo.zip

# Descomprimir dentro de una carpeta específica (-d)
unzip respaldo.zip -d ~/destino/
```
