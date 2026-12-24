# 1.3 Iniciar y clonar repositorios (`git init`, `git clone`)

Existen dos formas de empezar a trabajar con un repositorio de Git: **crear uno nuevo desde cero** en una carpeta local, o **descargar una copia exacta** de un proyecto que ya existe en un servidor remoto como GitHub.

## 1. Crear un repositorio local desde cero (`git init`)
Si tienes una carpeta nueva o un proyecto local que aún no tiene control de versiones, entra a la carpeta desde la terminal y ejecútalo:

```bash
mkdir mi-proyecto && cd mi-proyecto   # Crea la carpeta del proyecto y entra en ella
git init                              # Inicializa el repositorio de Git (crea la carpeta oculta .git)
```

* *(Si ya configuraste `init.defaultBranch main`, tu rama inicial se llamará `main` automáticamente; de lo contrario, puedes renombrarla con `git branch -M main`).*

---

## 2. Clonar un repositorio existente (`git clone`)
Cuando quieres descargar un proyecto desde GitHub (tuyo o de otra persona) junto con todo su historial de commits y ramas, usas `git clone`:

```bash
git clone https://github.com                 # Clona por HTTPS (crea la carpeta con el nombre del repo)
git clone git@github.com:usuario/repositorio.git                     # Clona por SSH (recomendado si ya configuraste tus llaves)
git clone https://github.com mi-carpeta      # Clona el proyecto dentro de una carpeta con nombre personalizado
```

### ¿Qué hace exactamente `git clone` por ti?
1. Descarga todos los archivos y el historial completo de versiones.
2. Crea automáticamente la conexión remota llamada **`origin`** apuntando a la URL desde donde lo descargaste.
3. Descarga la rama principal y la deja lista para empezar a trabajar de inmediato (no necesitas ejecutar `git init` después de clonar).

---

## Anatomía de la carpeta oculta `.git`
Al ejecutar `git init` o `git clone`, Git crea una carpeta oculta llamada **`.git`** en la raíz del proyecto. Si listas los archivos ocultos con `ls -la .git`, verás su estructura interna:

```text
.git/
├── HEAD          # Apunta a la rama o commit en el que estás trabajando actualmente
├── config        # Configuración local exclusiva de este repositorio (remotos, usuario local, etc.)
├── description   # Descripción del repositorio (usada principalmente por interfaces web antiguas)
├── hooks/        # Scripts automáticos que se ejecutan antes o después de eventos (ej. pre-commit)
├── info/         # Contiene el archivo 'exclude' para ignorar archivos localmente sin usar .gitignore
├── objects/      # Base de datos donde Git guarda todo el contenido (archivos, árboles y commits)
└── refs/         # Punteros a tus ramas locales (heads/), ramas remotas (remotes/) y etiquetas (tags/)
```

---

## Buenas prácticas al iniciar o clonar
1. **Nunca inicies un repositorio dentro de otro repositorio:** Antes de ejecutar `git init`, verifica con `git status` que no estés dentro de una carpeta que ya sea un proyecto Git (por ejemplo, nunca ejecutes `git init` directamente en tu carpeta `/home/usuario` o `~/Desktop`).
2. **No toques el interior de `.git` manualmente:** Cualquier edición manual dentro de `.git/objects` o `.git/HEAD` puede corromper el repositorio. Usa siempre comandos de Git para interactuar con él.
3. **Elige SSH para proyectos propios frecuentes:** Clonar por SSH (`git@github.com:...`) evita tener que ingresar credenciales o tokens cada vez que haces `git push` o `git pull`.
