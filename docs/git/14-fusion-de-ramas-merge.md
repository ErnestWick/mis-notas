# 4.2 Fusión de ramas (`git merge`)

El comando `git merge` integra los cambios de una rama secundaria dentro de tu rama actual. Para fusionar, **siempre debes pararte primero en la rama que recibirá los cambios** (por ejemplo, `main`).

```bash
git switch main                              # 1. Te ubicas en la rama destino
git merge feature/login                      # 2. Traes los commits de feature/login hacia main
```

---

## Tipos de fusión en Git

### 1. *Fast-Forward* (Avance rápido)
Ocurre cuando la rama `main` **no tuvo commits nuevos** mientras trabajabas en tu rama secundaria. Git simplemente adelanta el puntero de `main` hasta el último commit de tu rama sin crear un commit extra.

### 2. *Three-Way Merge* (Fusión a tres bandas)
Ocurre cuando **ambas ramas avanzaron por separado** con commits distintos. Git combina ambos historiales y crea automáticamente un **commit de fusión** (*Merge Commit*).

---

## Cómo leer y resolver conflictos de fusión
Si dos ramas modificaron exactamente **las mismas líneas del mismo archivo**, Git detiene la fusión y marca un conflicto (`CONFLICT (content)`).

Al abrir el archivo afectado en VS Code, verás marcas como estas:

```javascript
<<<<<<< HEAD
const puerto = 3000;   // <-- Lo que tienes en tu rama actual (main)
=======
const puerto = 8080;   // <-- Lo que viene de la rama que intentas fusionar
>>>>>>> feature/config
```

### Pasos para resolver el conflicto:
1. **Edita el archivo:** Decide qué código conservar (el de arriba, el de abajo o una combinación de ambos) y **borra por completo** las líneas `<<<<<<<`, `=======` y `>>>>>>>`.
2. **Marca el conflicto como resuelto:**
   ```bash
   git add archivo_conflicto.js
   ```
3. **Finaliza la fusión:**
   ```bash
   git commit -m "merge: resuelve conflicto de puerto en configuracion"
   ```

*(Si en medio de un conflicto te sientes perdido y quieres volver atrás antes de resolverlo, ejecuta `git merge --abort`).*

---

## Buenas prácticas con `git merge`
1. **Actualiza `main` antes de fusionar:** Ejecuta `git pull` en `main` antes de traer tu rama secundaria para evitar resolver conflictos sobre código desactualizado.
2. **Prueba el proyecto tras resolver conflictos:** Que Git complete el commit de fusión no garantiza que la lógica funcione; ejecuta tu app o tus pruebas antes de hacer `git push`.
