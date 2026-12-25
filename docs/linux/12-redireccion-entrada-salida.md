# 3.3 Redirección de entrada y salida (`>`, `>>`, `2>/dev/null`)

En Linux cada comando maneja tres flujos estándar:
* **`0` (`stdin`)**: Entrada estándar (teclado).
* **`1` (`stdout`)**: Salida estándar (pantalla).
* **`2` (`stderr`)**: Salida de errores (pantalla).

## Redirección de salida estándar (`stdout`)

```bash
# Sobrescribir (>): guarda la salida en un archivo reemplazando su contenido previo
ls -la > listado.txt

# Añadir al final (>>): agrega la nueva salida sin borrar lo que ya existe
echo "Fin del reporte" >> listado.txt
```

## Redirección de errores (`stderr`) y descarte

```bash
# Guardar únicamente los errores en un archivo
find /etc -name "*.conf" 2> errores.txt

# Silenciar errores enviándolos al dispositivo nulo (/dev/null)
find / -name "archivo.txt" 2>/dev/null

# Guardar salida normal y errores en un mismo archivo (&>)
comando &> salida_completa.log
```

## Redirección de entrada (`stdin`)

```bash
# Usar el contenido de un archivo como entrada para un comando
sort < nombres.txt
```
