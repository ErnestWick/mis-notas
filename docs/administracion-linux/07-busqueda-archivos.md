# 7. Búsqueda Rápida de Archivos y Texto

Cuando no recuerdas en qué carpeta guardaste un documento o necesitas encontrar una línea específica dentro de un archivo, estos comandos son la solución.

## 7.1 Encontrar archivos por nombre o extensión (`find`)
El comando `find` busca archivos dentro de una carpeta y todas sus subcarpetas:

```bash
# Buscar por nombre exacto (sin importar mayúsculas o minúsculas)
find ~ -iname "*factura*"

# Buscar todos los archivos PDF en tu carpeta personal
find ~ -type f -iname "*.pdf"

# Buscar archivos modificados en los últimos 3 días
find ~ -type f -mtime -3
```

## 7.2 Buscar texto dentro de archivos (`grep`)
Si sabes qué palabra contiene un archivo pero no recuerdas cuál archivo es:

```bash
# Buscar la palabra "contraseña" dentro de todos los archivos de una carpeta
grep -rn "contraseña" ~/Documentos/
```
* `-r`: Busca de forma recursiva en subcarpetas.
* `-n`: Muestra el número de línea exacto donde encontró la coincidencia.
* *(Agrega `-i` si quieres ignorar mayúsculas y minúsculas: `grep -rni`).*

## 7.3 Leer archivos largos o registros sin abrir un editor

```bash
# Mostrar todo el contenido de un archivo corto
cat archivo.txt

# Leer un archivo largo página por página (usa Espacio para bajar y 'q' para salir)
less archivo-largo.log

# Ver solo las primeras 10 líneas
head -n 10 archivo.txt

# Ver las últimas 20 líneas
tail -n 20 archivo.txt

# Seguir un archivo de registro en tiempo real mientras cambia
tail -f /var/log/syslog
```
