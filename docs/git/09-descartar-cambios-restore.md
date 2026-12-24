# 3.1 Descartar cambios locales (`git restore`)

Cuando editas un archivo y decides que los cambios no sirven, o agregaste por accidente un archivo al *Staging Area* con `git add`, el comando moderno **`git restore`** permite revertir esos pasos de forma segura.

## 1. Sacar archivos del *Staging Area* (`--staged`)
Si ejecutaste `git add archivo.js` por error, pero **no quieres perder lo que escribiste** dentro del archivo, sácalo de la zona de preparación así:

```bash
git restore --staged archivo.js              # Devuelve el archivo a estado Modified (conserva tus ediciones)
git restore --staged .                       # Saca TODOS los archivos del Staging Area
```

---

## 2. Descartar modificaciones en el directorio de trabajo
Si editaste un archivo y quieres regresarlo exactamente a como estaba en tu **último commit** (borrando tus ediciones locales):

```bash
git restore archivo.js                       # Descarta cambios locales en un archivo específico
git restore src/                             # Descarta cambios en todos los archivos dentro de src/
git restore .                                # Descarta TODOS los cambios locales no confirmados del proyecto
```

*(Nota: Si un archivo ya estaba en Staging y quieres descartarlo por completo de golpe, usa `git restore --staged --worktree archivo.js`).*

---

## 3. Restaurar un archivo desde un commit antiguo (`--source`)
También puedes recuperar la versión exacta que tenía un archivo en un commit pasado sin alterar el resto de tu proyecto:

```bash
git restore --source=a1b2c3d archivo.js      # Trae la versión de archivo.js tal como estaba en el commit a1b2c3d
git restore --source=HEAD~2 archivo.js       # Trae la versión del archivo de hace 2 commits atrás
```

---

## Buenas prácticas de seguridad
1. **Recuerda que `git restore <archivo>` no tiene deshacer:** Al descartar cambios en el *Working Directory*, esas líneas nunca llegaron a un commit, por lo que Git no puede recuperarlas después. Revisa antes con `git diff`.
2. **Para archivos nuevos (`Untracked`):** `git restore .` no borra archivos recién creados que nunca fueron rastreados; para limpiar archivos nuevos no rastreados se usa `git clean -fd`.
