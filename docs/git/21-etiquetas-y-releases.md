# 5.4 Etiquetas y lanzamientos (`git tag` y *Releases*)

Las **etiquetas (*tags*)** sirven para marcar puntos importantes en la historia de un repositorio, normalmente para señalar versiones oficiales de lanzamiento (`v1.0.0`, `v2.1.0`).

## Versionado Semántico (*SemVer*: `MAYOR.MENOR.PARCHE`)
* **`v1.0.0` (MAYOR):** Cambios grandes o incompatibles con versiones anteriores.
* **`v1.1.0` (MENOR):** Nuevas funcionalidades compatibles con la versión actual.
* **`v1.1.1` (PARCHE):** Corrección de errores (*bugs*) sin alterar funcionalidades.

---

## Crear, listar y subir etiquetas (`git tag`)
Existen etiquetas **ligeras** (solo un nombre) y **anotadas** (guardan autor, fecha y mensaje; son el estándar para lanzamientos):

```bash
git tag -a v1.0.0 -m "Primera version estable"  # Crea una etiqueta anotada en el commit actual
git tag -a v0.9.0 a1b2c3d -m "Version beta"     # Etiqueta un commit pasado específico
git tag                                         # Lista todas las etiquetas locales
git show v1.0.0                                 # Muestra los detalles de la etiqueta y su commit
```

### Subir etiquetas a GitHub
Por defecto, `git push` **no sube las etiquetas**; debes enviarlas explícitamente:

```bash
git push origin v1.0.0                          # Sube una etiqueta específica a GitHub
git push origin --tags                          # Sube TODAS tus etiquetas locales a GitHub
git tag -d v1.0.0                               # Elimina una etiqueta local
git push origin --delete v1.0.0                 # Elimina una etiqueta en GitHub
```

---

## Crear un *Release* en GitHub
Un **Release** en GitHub toma un `git tag` y lo convierte en una publicación oficial con notas de cambios (*Changelog*) y archivos descargables:
1. Ve a la pestaña **Releases** en la barra derecha de tu repositorio en GitHub y haz clic en **Draft a new release**.
2. Selecciona el tag que subiste (ej. `v1.0.0`).
3. Haz clic en **Generate release notes** para que GitHub liste automáticamente los PRs y commits incluidos.
4. Publica el lanzamiento con **Publish release**.
