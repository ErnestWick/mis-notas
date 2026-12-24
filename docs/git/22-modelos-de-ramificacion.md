# 6.1 Modelos de ramificación (*Workflows*)

Un modelo de ramificación define las reglas de cómo un equipo crea, nombra e integra ramas para evitar caos en el código.

## 1. GitHub Flow (El estándar moderno y ágil)
Es el flujo más usado en aplicaciones web, microservicios y proyectos con despliegue continuo:
* Existe una única rama permanente: **`main`** (siempre lista para producción).
* Para cada nueva función o arreglo, creas una rama corta desde `main` (`feat/login`, `fix/boton`).
* Subes tus commits, abres un **Pull Request**, pasas revisión/pruebas y fusionas de vuelta a `main`.

## 2. Trunk-Based Development (Integración continua de alta velocidad)
Usado por equipos de alto rendimiento que despliegan múltiples veces al día:
* Todos los desarrolladores integran cambios pequeños directamente en **`main`** (*trunk*) o en ramas que duran **menos de 24 horas**.
* Las funciones grandes incompletas se ocultan detrás de *Feature Flags* (interruptores en el código) para no bloquear despliegues.

## 3. Git Flow (Para software con versiones programadas)
Diseñado para aplicaciones móviles, software de escritorio o sistemas con ciclos de lanzamiento estrictos:
* **`main`:** Solo contiene código oficial en producción (cada commit lleva un `tag` de versión).
* **`develop`:** Rama de integración donde se juntan todas las nuevas funcionalidades.
* **`feature/*`:** Nacen de `develop` y regresan a `develop`.
* **`release/*`:** Preparan una versión antes de pasar a `main` y `develop`.
* **`hotfix/*`:** Nacen de `main` para arreglos urgentes en producción y se fusionan tanto en `main` como en `develop`.

---

## ¿Cuándo usar cada uno?

| Modelo | Complejidad | Ideal para... |
| :--- | :--- | :--- |
| **GitHub Flow** | Baja | Aplicaciones web, APIs, proyectos personales y equipos ágiles |
| **Trunk-Based** | Media (exige buenos tests) | Equipos senior con CI/CD maduro y despliegues diarios |
| **Git Flow** | Alta | Apps móviles, software con múltiples versiones soportadas a la vez |
