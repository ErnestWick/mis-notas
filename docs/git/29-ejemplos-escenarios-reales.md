# 8.1 Recetario de Escenarios Reales en Git (De la A a la Z)

Esta guía reúne los **flujos completos paso a paso** que más se repiten en el día a día: desde subir un archivo nuevo o editado, hasta corregir mensajes, separar commits mezclados, trabajar con ramas y rescatar errores.

---

## Escenario 1: Subir un archivo nuevo (Ciclo básico)
Cuando creaste un archivo nuevo (`Untracked`) y quieres guardarlo y subirlo a GitHub:

```bash
git status                                                         # 1. Verifica que el archivo aparezca en rojo como Untracked
git add 02-fundamentos-javascript/07-conversion-tipos.js           # 2. Pasa el archivo al Staging Area
git commit -m "feat: agrega ejercicio 07 de conversion de tipos"   # 3. Guarda el commit en tu historial local
git push                                                           # 4. Sube el commit a tu repositorio en GitHub
```

---

## Escenario 2: Subir cambios cuando editaste un archivo existente
Cuando modificaste uno o varios archivos que Git ya rastreaba (`Modified`):

```bash
git status                                                         # 1. Revisa qué archivos aparecen como Modified
git diff                                                           # 2. (Opcional) Revisa línea por línea qué editaste
git add docs/git/01-introduccion-y-arquitectura.md                 # 3. Prepara el archivo editado
git commit -m "docs: actualiza ejemplos en guia 1.1 de Git"        # 4. Confirma el cambio
git push                                                           # 5. Sincroniza con GitHub
```

---

## Escenario 3: Subir varios archivos pero en commits separados (Commits atómicos)
Si trabajaste en dos tareas distintas (por ejemplo, dos ejercicios diferentes) y quieres mantener un historial ordenado en lugar de meter todo en un solo commit:

```bash
git status                                                         # 1. Ves ambos archivos modificados o nuevos

# --- Primer commit ---
git add 02-fundamentos-javascript/07-conversion-tipos.js
git commit -m "feat: agrega ejercicio 07 de conversion de tipos"

# --- Segundo commit ---
git add 02-fundamentos-javascript/08-operadores-matematicos.js
git commit -m "feat: agrega ejercicio 08 de operadores matematicos"

# --- Subir ambos commits juntos ---
git push
```

---

## Escenario 4: Corregir el mensaje del último commit o agregar un archivo olvidado
Si acabas de hacer `git commit` y notaste un error en el texto o te faltó incluir un archivo:

### Caso A: Solo corregir el mensaje (antes de hacer `git push`)
```bash
git commit --amend -m "feat: agrega ejercicio 07 de conversion de tipos"
git push
```

### Caso B: Agregar un archivo olvidado al último commit (antes de hacer `git push`)
```bash
git add archivo_olvidado.js
git commit --amend --no-edit
git push
```

### Caso C: Ya habías hecho `git push` y necesitas actualizar ese último commit en GitHub
```bash
git add archivo_olvidado.js                                        # (Opcional) Si además agregaste algo
git commit --amend -m "feat: mensaje corregido"
git push --force-with-lease                                        # Actualiza el commit en GitHub de forma segura
```

---

## Escenario 5: Ya subiste un commit con varios archivos juntos y quieres separarlos
Si hiciste un commit general (por ejemplo `"Update comments"`), lo subiste con `git push`, y luego decides dividirlo en dos commits limpios:

```bash
# 1. Deshace el último commit conservando los archivos en Staging
git reset --soft HEAD~1

# 2. Saca los archivos del Staging Area para separarlos
git reset

# 3. Prepara y guarda el primer archivo con su propio commit
git add 02-fundamentos-javascript/07-conversion-tipos.js
git commit -m "feat: agrega ejercicio 07 de conversion de tipos"

# 4. Prepara y guarda el segundo archivo por separado
git add 02-fundamentos-javascript/08-operadores-matematicos.js
git commit -m "feat: agrega ejercicio 08 de operadores matematicos"

# 5. Reemplaza el historial remoto con los dos commits nuevos
git push --force-with-lease
```

---

## Escenario 6: Arrepentirte de cambios locales antes de hacer commit
* **Si hiciste `git add` por error, pero NO quieres perder lo que escribiste:**
  ```bash
  git restore --staged archivo.js
  ```
* **Si editaste un archivo y quieres borrar tus cambios para dejarlo como en el último commit:**
  ```bash
  git restore archivo.js
  ```

---

## Escenario 7: Flujo completo con rama nueva y Pull Request (Trabajo en equipo)
Cuando trabajas en un proyecto colaborativo sin tocar `main` directamente:

```bash
# 1. Asegúrate de tener main actualizada
git switch main
git pull

# 2. Crea y muévete a una rama nueva para tu tarea
git switch -c feat/nuevo-login

# 3. Trabaja, guarda y sube tu rama a GitHub
git add .
git commit -m "feat: crea estructura inicial de login"
git push -u origin feat/nuevo-login

# 4. Abre el Pull Request en GitHub, fusiónalo a main y limpia tu rama local:
git switch main
git pull
git branch -d feat/nuevo-login
```

---

## Escenario 8: Guardar trabajo a medias de emergencia (`git stash`)
Si estás editando archivos sin terminar y necesitas cambiar urgente a `main` para revisar algo:

```bash
git stash push -m "avance en formulario de registro"   # 1. Guarda tus cambios temporalmente y limpia la carpeta
git switch main                                        # 2. Cambia de rama sin errores
# ... haces lo que necesitabas en main ...
git switch feat/registro                               # 3. Regresas a tu rama
git stash pop                                          # 4. Recuperas tus cambios exactamente donde los dejaste
```

---

## Escenario 9: Rescatar un commit borrado por accidente (`git reflog`)
Si ejecutaste `git reset --hard` por error y desaparecieron tus commits:

```bash
git reflog                                             # 1. Busca el hash del commit antes del reset (ej. f9e8d7c)
git reset --hard f9e8d7c                               # 2. Restaura tu rama exactamente a ese punto
```
