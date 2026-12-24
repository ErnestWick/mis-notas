# 3.4 Corregir el último commit (`git commit --amend`)

Es muy común hacer `git commit` y notar segundos después que escribiste mal el mensaje o que olvidaste agregar un archivo. El comando **`git commit --amend`** permite modificar el último commit sin crear uno adicional.

## 1. Corregir solo el mensaje del último commit
Si no agregaste ningún archivo al *Staging Area* y solo quieres cambiar el texto del mensaje:

```bash
git commit --amend -m "feat: agrega validacion de correo"   # Reemplaza el mensaje anterior al instante
git commit --amend                                          # Abre tu editor para editar el mensaje con calma
```

---

## 2. Agregar un archivo olvidado al último commit
Si olvidaste incluir un archivo o te faltó corregir una línea en el último commit:

```bash
git add archivo_olvidado.js                  # 1. Prepara el archivo que te faltó
git commit --amend --no-edit                 # 2. Lo fusiona dentro del último commit conservando el mismo mensaje
```

---

## ¿Qué ocurre internamente al usar `--amend`?
Git no edita el commit original; en realidad **reemplaza el último commit por uno nuevo** con un *hash* SHA-1 diferente.

---

## Buenas prácticas de seguridad
1. **Úsalo únicamente en commits locales (antes de `git push`):** Como `--amend` cambia el *hash* del commit, si ya lo habías subido a GitHub, Git rechazará un `git push` normal.
2. **Si ya habías hecho `git push` en tu propia rama personal:** Solo si trabajas tú solo en esa rama y necesitas actualizar el commit enmendado en GitHub, usa `git push --force-with-lease` (nunca uses `--force` a secas en ramas compartidas como `main`).
