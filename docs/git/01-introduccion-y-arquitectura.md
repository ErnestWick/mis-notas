# 1.1 Introducción a Git y arquitectura

**Git** es un sistema de control de versiones distribuido. Permite guardar el historial completo de cambios de un proyecto, volver a versiones anteriores si algo falla y trabajar en equipo sin sobrescribir el código de los demás.

## Control de versiones distribuido
A diferencia de sistemas antiguos que dependían de un único servidor central, en Git **cada desarrollador tiene una copia completa del repositorio** (incluyendo todo su historial) en su propia computadora:

* **Trabajo sin conexión:** Puedes hacer commits, revisar el historial y crear ramas sin necesidad de internet.
* **Respaldo natural:** Si el servidor remoto (como GitHub) cae, cualquier copia local contiene el proyecto íntegro.
* **Velocidad:** Casi todas las operaciones se ejecutan localmente en milisegundos.

---

## Los 3 estados de Git (Arquitectura básica)
Para dominar Git sin confusiones, debes entender las **3 zonas** por las que pasa cualquier archivo modificado:

```text
[ Working Directory ]  ──( git add )──▶  [ Staging Area ]  ──( git commit )──▶  [ Repository (.git) ]
  (Archivos editados)                     (Área de preparación)                   (Historial permanente)
```

1. **Directorio de trabajo (*Working Directory*):** Es la carpeta visible de tu proyecto donde creas, editas o borras archivos normalmente.
2. **Área de preparación (*Staging Area* / *Index*):** Es una "sala de espera" donde eliges exactamente qué cambios quieres incluir en tu próxima fotografía (commit). Te permite dividir cambios grandes en pasos ordenados.
3. **Repositorio local (*Repository* / carpeta `.git`):** Es la base de datos oculta donde Git almacena de forma permanente cada versión confirmada (*commit*) con un identificador único (*hash* SHA-1 de 40 caracteres).

---

## Estados de un archivo dentro del proyecto
Cuando ejecutas `git status`, Git clasifica tus archivos en una de estas categorías:

* **`Untracked` (Sin seguimiento):** Archivos nuevos que creaste en la carpeta, pero que Git todavía no rastrea.
* **`Modified` (Modificado):** Archivos que Git ya conoce y que editaste, pero aún no pasas al *Staging Area*.
* **`Staged` (Preparado):** Archivos marcados con `git add`, listos para guardarse en el siguiente commit.
* **`Committed` (Confirmado):** Cambios ya guardados de forma segura en el historial de `.git`.

---

## Buenas prácticas desde el inicio
1. **Nunca borres ni edites manualmente la carpeta oculta `.git`:** Allí vive todo el historial, ramas y configuración local de tu proyecto; si la eliminas, el proyecto deja de ser un repositorio Git.
2. **Usa el *Staging Area* a tu favor:** Si modificaste 5 archivos para dos tareas distintas, no hagas `git add .` a ciegas; agrega primero los archivos de una tarea, haz commit, y luego repite con la segunda.
