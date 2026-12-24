# 3.2 Retroceder en el historial (`git reset`)

El comando `git reset` mueve el puntero de tu rama actual hacia un commit anterior. Es la herramienta ideal para deshacer commits **locales que todavía no has subido a GitHub**.

## Los 3 modos de `git reset`
La diferencia entre los tres modos depende de qué ocurre con tus archivos después de retroceder el historial:

| Modo | Historial (Commits) | *Staging Area* (`git add`) | *Working Directory* (Tus archivos) |
| :--- | :--- | :--- | :--- |
| **`--soft`** | Borra los commits | **Conserva** los cambios listos para commit | **Conserva** tus ediciones |
| **`--mixed`** *(por defecto)* | Borra los commits | **Limpia** el Staging Area | **Conserva** tus ediciones como *Modified* |
| **`--hard`** | Borra los commits | **Limpia** el Staging Area | **Borra** todas tus ediciones del disco |

---

## Ejemplos prácticos de uso

### 1. `git reset --soft` (Deshacer el commit, mantener todo preparado)
Útil cuando hiciste commit demasiado pronto y quieres agrupar más cosas o rehacer el mensaje manteniendo todo en verde (*Staging*):
```bash
git reset --soft HEAD~1                      # Deshace el último commit; los cambios siguen listos en Staging
```

### 2. `git reset --mixed` (Deshacer el commit y sacar de Staging)
Es el comportamiento por defecto si no escribes bandera. Ideal para volver a revisar y dividir tus cambios en commits más pequeños:
```bash
git reset HEAD~1                             # Retrocede 1 commit y deja tus archivos modificados sin preparar
git reset HEAD~3                             # Retrocede los últimos 3 commits conservando los archivos en tu carpeta
```

### 3. `git reset --hard` (Borrado total hasta un commit pasado)
Elimina por completo los commits recientes y cualquier cambio local no guardado, dejando la carpeta idéntica al commit indicado:
```bash
git reset --hard HEAD~1                      # Elimina el último commit Y borra sus cambios de tu computadora
git reset --hard a1b2c3d                     # Regresa todo el proyecto exactamente al estado del commit a1b2c3d
```

---

## Buenas prácticas y advertencias
1. **Nunca uses `git reset` en commits que ya subiste con `git push` a una rama compartida:** Al borrar commits de la historia, tus compañeros tendrán conflictos graves cuando intenten sincronizar. Para commits públicos usa `git revert`.
2. **Antes de usar `--hard`, revisa `git status`:** Asegúrate de no tener trabajo valioso sin guardar. Si borras un commit por accidente con `--hard`, aún puedes rescatarlo usando `git reflog`.
