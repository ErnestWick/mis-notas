# 3.4 Tuberías o pipes (`|`, conectar comandos entre sí, `wc`, `sort`)

El operador `|` (*pipe*) conecta la salida estándar (`stdout`) de un comando directamente con la entrada estándar (`stdin`) del siguiente.

## `wc` (Word Count)
Cuenta líneas (`-l`), palabras (`-w`) y bytes/caracteres (`-c`).

```bash
# Contar cuántos elementos hay en el directorio actual
ls -1 | wc -l

# Contar cuántas veces aparece "Failed" en un registro
grep -i "Failed" auth.log | wc -l
```

## `sort` y `uniq`
Ordenan líneas y filtran elementos repetidos.

```bash
# Ordenar líneas alfabéticamente
sort nombres.txt

# Ordenar tamaños legibles (-h) de mayor a menor (-r)
du -sh * | sort -hr

# Contar ocurrencias de líneas repetidas (uniq requiere entrada previamente ordenada)
sort accesos.txt | uniq -c
```

## Flujos combinados

```bash
# Contar todos los archivos .log en /var ignorando errores de permisos
find /var -name "*.log" 2>/dev/null | wc -l

# Mostrar los 5 procesos con mayor consumo de memoria
ps aux | sort -nk 4 -r | head -n 5
```
