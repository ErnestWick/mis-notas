# 5.3 Colaboración profesional en GitHub (*Forks* y *Pull Requests*)

En equipos de desarrollo y proyectos *Open Source*, nadie sube cambios directamente a `main`. Todo pasa por una revisión previa mediante **Pull Requests (PR)**.

## Flujo profesional de colaboración
1. **Fork (si es un proyecto externo):** Creas una copia del repositorio original en tu propia cuenta de GitHub.
2. **Rama dedicada:** Creas una rama nueva (`git switch -c feat/nueva-funcion`).
3. **Commits y Push:** Guardas tus cambios y subes tu rama a GitHub (`git push -u origin feat/nueva-funcion`).
4. **Pull Request (PR):** Abres una solicitud en GitHub pidiendo integrar tu rama hacia `main`.
   * **Draft PR (*Borrador*):** Úsalo cuando quieres mostrar avances tempranos y recibir retroalimentación antes de que el código esté listo para fusionarse.
5. **Code Review:** Otros miembros revisan tu código línea por línea, dejan comentarios o aprueban los cambios.
6. **Merge y limpieza:** Una vez aprobado, se fusiona el PR en GitHub y se elimina la rama secundaria.

---

## Resolución de conflictos en la interfaz web de GitHub
Si mientras tu PR estaba abierto alguien más actualizó `main` tocando las mismas líneas que tú, GitHub bloqueará el botón de *Merge* y habilitará el botón **Resolve conflicts**:
1. Haz clic en **Resolve conflicts** en la web de GitHub.
2. Edita el código borrando las marcas `<<<<<<<`, `=======` y `>>>>>>>`.
3. Haz clic en **Mark as resolved** y luego en **Commit merge**.

---

## Reglas de protección de ramas (*Branch Protection Rules*)
En **Settings -> Branches -> Add branch protection rule** puedes blindar tu rama `main`:
* **Require a pull request before merging:** Impide hacer `git push` directo a `main`; obliga a usar PRs.
* **Require approvals:** Exige al menos 1 o 2 revisiones aprobadas antes de fusionar.
* **Require status checks to pass:** Bloquea la fusión si las pruebas automatizadas (CI / GitHub Actions) fallan.
