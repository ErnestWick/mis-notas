# 6.2 Gestión de proyectos en GitHub (*Issues*, *Templates* y *Milestones*)

GitHub incluye herramientas integradas para planificar tareas, reportar errores y vincular el código directamente con cada requerimiento.

## 1. *Issues*, Etiquetas y *Milestones*
* **Issues:** Son tickets para reportar *bugs*, pedir nuevas funciones o documentar tareas pendientes. Cada *Issue* recibe un número único (ej. `#12`).
* **Labels (Etiquetas):** Clasifican los *Issues* por tipo o prioridad (`bug`, `enhancement`, `documentation`, `good first issue`).
* **Milestones (Hitos):** Agrupan varios *Issues* bajo una meta o fecha de entrega común (ej. `Lanzamiento v1.0`).

---

## 2. Vinculación automática con commits y PRs
Si incluyes ciertas palabras clave seguidas del número de *Issue* en el mensaje de un commit o en la descripción de un *Pull Request*, **GitHub cerrará el Issue automáticamente** cuando ese cambio llegue a `main`:

```bash
git commit -m "fix: corrige validacion de contrasena. Closes #12"
```
*(Palabras clave válidas: `Closes #12`, `Fixes #12`, `Resolves #12`).*

---

## 3. Plantillas de *Issues* y *Pull Requests*
Para que cualquier colaborador siga un formato estándar al reportar un error o abrir un PR, crea una carpeta oculta **`.github/`** en la raíz de tu repositorio:

* **Plantilla de Pull Request:** Crea `.github/pull_request_template.md`:
  ```markdown
  ## Descripción del cambio
  ¿Qué problema resuelve o qué funcionalidad agrega este PR?

  ## Issue relacionado
  Closes #

  ## Checklist
  - [ ] El código compila sin errores
  - [ ] Probé los cambios localmente
  ```
* **Plantillas de Issues:** Crea archivos dentro de `.github/ISSUE_TEMPLATE/` (por ejemplo, `bug_report.md`).
