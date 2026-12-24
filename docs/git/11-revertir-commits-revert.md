# 3.3 Revertir commits públicos de forma segura (`git revert`)

Cuando ya subiste un commit a GitHub (`git push`) y descubres que introdujo un error, **no debes borrarlo con `git reset`**. En su lugar, usas **`git revert`**, que crea un **nuevo commit inverso** que deshace exactamente los cambios del commit defectuoso sin reescribir la historia.

## Cómo funciona `git revert`
```text
Historial antes:   A ──▶ B (con bug) ──▶ C
Historial después: A ──▶ B (con bug) ──▶ C ──▶ D (Revert "B": anula los cambios de B)
```
* El historial avanza hacia adelante de forma transparente.
* Ningún miembro del equipo sufre conflictos al hacer `git pull`.

---

## Comandos principales
```bash
git revert HEAD                              # Crea un nuevo commit que deshace el último commit
git revert a1b2c3d                           # Crea un nuevo commit que anula el commit específico a1b2c3d
git revert --no-edit a1b2c3d                 # Revierte el commit usando el mensaje automático sin abrir el editor
git revert -n a1b2c3d                        # Deshace los cambios en Staging sin hacer commit todavía (--no-commit)
```

---

## Comparativa: `git reset` vs `git revert`

| Criterio | `git reset` | `git revert` |
| :--- | :--- | :--- |
| **¿Qué hace con el historial?** | Elimina commits hacia atrás | Agrega un commit nuevo hacia adelante |
| **¿Cuándo usarlo?** | Solo en commits **locales** (antes de `git push`) | En commits **públicos** (ya subidos a GitHub) |
| **Riesgo en equipo** | Alto (rompe la historia compartida) | Nulo (es 100% seguro para colaborar) |

---

## Buenas prácticas con `git revert`
1. **Si te arrepientes durante un `git revert` con conflictos:** Si al revertir un commit antiguo ocurre un conflicto de código y prefieres cancelar la operación, ejecuta `git revert --abort`.
2. **Úsalo para apagar funcionalidades rotas en producción:** Si una nueva característica subida a `main` falla, revertir su commit te permite estabilizar el proyecto en segundos mientras corriges el código en otra rama.
