# 5.2 Sincronización con repositorios remotos (`push`, `fetch`, `pull`)

Sincronizar consiste en enviar tus commits locales hacia GitHub y descargar los cambios nuevos que otros (o tú desde otra PC) hayan subido.

## 1. Subir cambios (`git push`)
```bash
git push -u origin main                      # Sube la rama main por primera vez y vincula el seguimiento (upstream)
git push                                     # Una vez vinculada (-u), basta con ejecutar git push
git push origin feature/login                # Sube una rama secundaria nueva hacia GitHub
```

---

## 2. Descargar cambios (`git fetch` vs `git pull`)
* **`git fetch`:** Descarga la información de los nuevos commits y ramas de GitHub, **pero NO modifica tus archivos locales**. Te permite revisar antes de integrar.
* **`git pull`:** Descarga los cambios **y los fusiona inmediatamente** en tu rama actual (`git fetch` + `git merge`).

```bash
git fetch origin                             # Actualiza las referencias remotas sin tocar tu código
git pull                                     # Descarga e integra los cambios remotos en tu rama actual
git pull --rebase                            # Descarga e integra reaplicando tus commits locales encima (historial limpio)
```

---

## Caso práctico real: Corregir un commit ya subido y dividirlo en commits atómicos
Imagina que subiste por error dos ejercicios juntos con un mensaje genérico (`"Update comments"`) y quieres separarlos en dos commits limpios y actualizar GitHub:

```bash
# 1. Deshace el último commit conservando los cambios listos en Staging
git reset --soft HEAD~1

# 2. Saca los archivos del Staging Area para separarlos
git reset

# 3. Prepara y guarda el primer archivo con su propio commit atómico
git add 02-fundamentos-javascript/07-conversion-tipos.js
git commit -m "feat: agrega ejercicio 07 de conversion de tipos"

# 4. Prepara y guarda el segundo archivo por separado
git add 02-fundamentos-javascript/08-operadores-matematicos.js
git commit -m "feat: agrega ejercicio 08 de operadores matematicos"

# 5. Sobrescribe la rama remota en GitHub de forma segura
git push --force-with-lease
```

---

## Buenas prácticas de sincronización
1. **Prefiere `git push --force-with-lease` sobre `git push --force`:** Ambos reescriben el historial remoto cuando hiciste `reset` o `amend`, pero `--force-with-lease` verifica antes que nadie más haya subido commits nuevos a esa rama, evitando que borres el trabajo de un compañero por accidente.
2. **Haz `git pull` antes de empezar a trabajar cada día:** Así arrancas siempre sobre la versión más reciente del proyecto.
