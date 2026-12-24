# 7.2 Auditoría y caza de bugs (`git blame`, `git bisect`)

Cuando aparece un error en un proyecto grande, Git ofrece herramientas forenses para descubrir cuándo se introdujo y por qué.

## 1. Rastrear línea por línea (`git blame`)
El comando `git blame` muestra, para cada línea de un archivo, **qué commit la modificó por última vez, quién fue el autor y en qué fecha**:

```bash
git blame archivo.js                         # Muestra autor, hash y fecha de cada línea del archivo
git blame -L 15,30 archivo.js                # Limita la inspección únicamente de la línea 15 a la 30
```
*(En VS Code, extensiones como **GitLens** muestran esta información de forma visual en tono tenue al lado de cada línea).*

---

## 2. Búsqueda binaria de errores (`git bisect`)
Si tu aplicación funcionaba hace 50 commits y hoy falla, pero no sabes cuál de esos 50 commits rompió el código, **`git bisect`** divide el historial a la mitad automáticamente para encontrar el commit culpable en solo 5 o 6 pasos:

```bash
git bisect start                             # 1. Inicia el modo de búsqueda binaria
git bisect bad                               # 2. Marca el commit actual como roto (bad)
git bisect good v1.0.0                       # 3. Indica un commit o tag antiguo donde todo funcionaba (good)

# Git saltará automáticamente al commit del medio. Prueba tu código y responde:
git bisect good                              # Si en este punto el código funciona bien
# O bien:
git bisect bad                               # Si en este punto el error sigue presente

# Repite good/bad hasta que Git te muestre el mensaje: "<hash> is the first bad commit"
git bisect reset                             # 4. Termina la búsqueda y regresa tu rama a la normalidad
```
