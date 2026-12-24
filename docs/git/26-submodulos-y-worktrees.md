# 7.3 Submódulos y árboles de trabajo (`submodule`, `worktree`)

Para proyectos complejos o flujos multitarea avanzados, Git permite incrustar repositorios dentro de otros o abrir varias ramas al mismo tiempo en carpetas separadas.

## 1. Submódulos (`git submodule`)
Permite incluir un repositorio de Git externo dentro de una subcarpeta de tu proyecto principal manteniendo su historial independiente (útil para librerías compartidas o temas):

```bash
git submodule add https://github.com libs/libreria   # Agrega un repo externo
git clone --recurse-submodules https://github.com    # Clona un proyecto con sus submódulos
git submodule update --init --recursive                                   # Descarga submódulos en un repo ya clonado
```

---

## 2. Múltiples ramas simultáneas (`git worktree`)
Si estás trabajando en una rama grande y necesitas revisar un PR o probar otra rama en paralelo **sin hacer `stash` ni cerrar tu servidor local**, `git worktree` crea una carpeta paralela vinculada al mismo repositorio `.git`:

```bash
git worktree add ../revision-urgente hotfix/login   # Crea una carpeta hermana con la rama hotfix/login lista
git worktree list                                   # Lista todas las carpetas de trabajo activas
git worktree remove ../revision-urgente             # Elimina la carpeta paralela cuando termines
```
