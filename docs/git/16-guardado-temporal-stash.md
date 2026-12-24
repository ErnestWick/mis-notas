# 4.4 Guardado temporal de trabajo (`git stash`)

Si estás a mitad de una tarea con archivos modificados sin terminar y necesitas cambiar urgentemente a otra rama para revisar un error (sin hacer un commit a medias), **`git stash`** guarda tus cambios en una pila temporal y deja tu carpeta de trabajo limpia.

## Comandos esenciales de `git stash`
```bash
git stash push -m "avance en formulario"     # Guarda cambios locales con una descripción clara
git stash list                               # Muestra la lista de todos los stashes guardados (stash@{0}, stash@{1}...)
git stash pop                                # Recupera el último stash guardado Y lo borra de la lista
git stash apply                              # Recupera el último stash guardado, pero lo CONSERVA en la lista
git stash drop stash@{0}                     # Elimina un stash específico de la lista
git stash clear                              # Elimina TODOS los stashes guardados
```

---

## Casos especiales útiles
```bash
git stash -u                                 # Incluye también archivos nuevos sin seguimiento (Untracked)
git stash branch nueva-rama stash@{0}        # Crea una rama nueva a partir de un stash y lo aplica allí
```

---

## Buenas prácticas con `git stash`
1. **Ponle siempre un mensaje con `push -m`:** Si guardas varios `stash` sin nombre (`WIP on main`), después no sabrás qué contiene cada uno.
2. **No uses `git stash` como almacén permanente:** Es un recurso temporal para emergencias o cambios rápidos de contexto; si el trabajo va a durar días, crea una rama y haz un commit.
