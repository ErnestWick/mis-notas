# 2.3 Ignorar archivos y rastreo (`.gitignore`)

En todo proyecto existen archivos que **nunca deben subirse al repositorio**, como carpetas de dependencias (`node_modules/`), archivos temporales del sistema, credenciales (`.env`) o cachés de compilación.

## El archivo `.gitignore`
Crea un archivo llamado exactamente **`.gitignore`** en la raíz de tu proyecto y escribe un patrón por línea:

```gitignore
# Dependencias y compilaciones
node_modules/
dist/
.vitepress/cache/

# Variables de entorno y secretos
.env
*.pem
*.key

# Archivos del sistema operativo y editores
.DS_Store
Thumbs.db
.vscode/
.idea/

# Logs temporales
*.log
```

### Reglas de patrones en `.gitignore`
* **`archivo.txt`:** Ignora ese archivo en cualquier carpeta del proyecto.
* **`/archivo.txt`:** Ignora el archivo únicamente en la carpeta raíz.
* **`carpeta/`:** Ignora toda la carpeta y su contenido.
* **`*.log`:** El comodín `*` ignora cualquier archivo con extensión `.log`.
* **`!importante.log`:** El signo `!` crea una **excepción** (no ignora ese archivo puntual aunque cumpla una regla anterior).

---

## Rastrear carpetas vacías (`.gitkeep`)
Git **no rastrea carpetas vacías**; solo rastrea archivos. Si necesitas mantener la estructura de una carpeta vacía en tu repositorio (por ejemplo, `logs/` o `uploads/`), crea dentro un archivo oculto vacío llamado **`.gitkeep`**:

```bash
mkdir uploads && touch uploads/.gitkeep
git add uploads/.gitkeep
```

---

## ¿Qué pasa si ya subiste un archivo que querías ignorar?
Agregar un archivo a `.gitignore` **no lo elimina** si Git ya lo estaba rastreando antes. Para sacarlo del repositorio sin borrarlo de tu computadora, limpia su caché:

```bash
git rm --cached .env                         # Deja de rastrear .env en Git, pero lo conserva en tu disco
git rm -r --cached node_modules/             # Deja de rastrear una carpeta completa ya subida por error
git commit -m "chore: deja de rastrear archivos ignorados"
```

---

## Buenas prácticas con `.gitignore`
1. **Crea `.gitignore` antes de tu primer `git add .`:** Así evitas subir miles de archivos de dependencias (`node_modules`) o claves privadas desde el inicio.
2. **Configura un `.gitignore` global para tu equipo:** Para no repetir `.DS_Store` o `.idea/` en cada proyecto, créalo una vez para tu usuario:
   ```bash
   git config --global core.excludesfile ~/.gitignore_global
   ```
