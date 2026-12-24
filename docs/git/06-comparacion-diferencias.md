# 2.2 Comparación de diferencias (`git diff`)

El comando `git diff` te permite comparar versiones línea por línea antes de confirmar cambios o al revisar trabajo entre ramas.

## Cómo leer la salida de `git diff`
* Las líneas que empiezan con **`-` (en rojo)** fueron **eliminadas**.
* Las líneas que empiezan con **`+` (en verde)** fueron **agregadas**.
* El encabezado `@@ -10,4 +10,5 @@` indica el número de línea donde ocurre el cambio.

---

## 1. Cambios locales vs *Staging Area*
```bash
git diff                                     # Muestra cambios en tu carpeta que AÚN NO pasas a git add
git diff --staged                            # Muestra cambios que YA están en staging listos para commit
git diff HEAD                                # Muestra TODOS los cambios (preparados y sin preparar) respecto al último commit
```

---

## 2. Comparar entre commits y ramas
```bash
git diff a1b2c3d f4e5d6c                     # Compara las diferencias entre dos commits específicos
git diff main..feature-login                 # Muestra qué tiene la rama feature-login que no está en main
git diff --name-only main..feature-login     # Lista únicamente los nombres de los archivos que cambiaron
git diff --stat                              # Muestra un resumen estadístico de inserciones (+) y borrados (-)
```

---

## Buenas prácticas con `git diff`
1. **Revisa `git diff --staged` antes de cada commit:** Es el mejor filtro para detectar `console.log()` olvidados, contraseñas temporales o errores de dedo antes de guardar la versión.
2. **Usa `--word-diff` para textos largos o Markdown:** Si editaste un párrafo largo en tus apuntes, `git diff --word-diff` resalta exactamente las palabras modificadas en lugar de marcar todo el párrafo en rojo y verde.
