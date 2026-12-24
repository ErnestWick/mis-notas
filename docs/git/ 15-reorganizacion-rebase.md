# 4.3 Reorganización limpia del historial (`git rebase`)

Al igual que `merge`, el comando `git rebase` sirve para integrar cambios de una rama a otra, pero en lugar de crear un commit de fusión, **mueve tus commits uno por uno encima de la punta más reciente de la rama base**, dejando un historial completamente lineal y limpio.

## Rebase estándar vs `merge`
```bash
git switch feature/pago                      # 1. Te ubicas en tu rama de trabajo
git rebase main                              # 2. Reaplica tus commits encima del último commit de main
```

* **`git merge`:** Conserva el historial cronológico exacto con ramificaciones y commits de fusión.
* **`git rebase`:** Reescribe la base de tu rama para que parezca que empezaste a trabajar desde el último commit de `main`, evitando cruces innecesarios en el gráfico.

---

## Rebase interactivo (`git rebase -i`)
El modo interactivo permite limpiar, unir o reordenar tus commits locales **antes** de subirlos o abrir un *Pull Request*:

```bash
git rebase -i HEAD~3                         # Abre los últimos 3 commits en tu editor para reorganizarlos
```

En el editor verás una lista de commits con la palabra `pick` al inicio. Puedes cambiar `pick` por:
* **`reword` (`r`):** Conserva el commit, pero te permite cambiar su mensaje.
* **`squash` (`s`):** Une ese commit con el anterior y te permite combinar sus mensajes.
* **`fixup` (`f`):** Une ese commit con el anterior descartando su mensaje (ideal para commits tipo `"corrige typo"`).
* **`drop` (`d`):** Elimina por completo ese commit.

---

## Regla de oro de seguridad con `git rebase`
* **Nunca hagas `rebase` sobre ramas públicas o compartidas (como `main`):** Como `rebase` reescribe el historial generando nuevos *hashes* de commit, aplicarlo sobre ramas que otros compañeros ya descargaron desincroniza el repositorio de todo el equipo. Úsalo únicamente en **tu propia rama local** antes de integrarla.
* Si ocurre un conflicto durante un rebase y quieres cancelar todo, usa `git rebase --abort`.
