# 2.4 Mover y eliminar archivos en Git (`git mv`, `git rm`)

Cuando renombras, mueves o eliminas un archivo dentro de un proyecto con Git, puedes hacerlo desde el sistema operativo o directamente usando comandos de Git.

## 1. Eliminar archivos (`git rm`)
```bash
git rm archivo_obsoleto.js                   # Borra el archivo del disco Y prepara el borrado en Staging
git rm -r carpeta_vieja/                     # Elimina una carpeta completa y su contenido en Git
git rm --cached secreto.txt                  # Lo quita de Git, pero MANTIENE el archivo en tu computadora
```

### Diferencia frente a borrar con `rm` normal
* Si ejecutas `rm archivo.js` (comando de Linux), el archivo desaparece de tu carpeta, pero Git lo marca como *Deleted* sin preparar; aún debes ejecutar `git add archivo.js` para registrar el borrado.
* Si ejecutas **`git rm archivo.js`**, Git borra el archivo y lo deja listo en el *Staging Area* en un solo paso.

---

## 2. Renombrar y mover archivos (`git mv`)
```bash
git mv nombre_viejo.js nombre_nuevo.js       # Renombra un archivo y lo deja listo en Staging
git mv utilidades.js src/helpers/            # Mueve el archivo a otra carpeta conservando su historial
```

### Diferencia frente a mover con `mv` normal
* Si usas `mv viejo.js nuevo.js` desde Linux, Git ve dos acciones separadas: un archivo eliminado (`viejo.js`) y un archivo nuevo sin seguimiento (`nuevo.js`), obligándote a hacer `git add` en ambos.
* Con **`git mv`**, Git reconoce de inmediato que es un renombrado y lo deja preparado para hacer `git commit` directamente.

---

## Buenas prácticas al mover o renombrar
1. **No mezcles renombrados con edición masiva de contenido:** Si renombras un archivo (`git mv`) y al mismo tiempo cambias el 80% de su código en el mismo commit, Git puede perder la pista del historial previo y tratarlo como un archivo nuevo. Haz un commit para renombrar y otro para editar.
2. **Cuidado con mayúsculas y minúsculas:** Si cambias `Archivo.js` a `archivo.js`, usa siempre `git mv Archivo.js archivo.js` para evitar conflictos entre sistemas Linux (sensibles a mayúsculas) y Windows/macOS.
