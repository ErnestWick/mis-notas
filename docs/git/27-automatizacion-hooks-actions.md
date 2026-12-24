# 7.4 Automatización local y en la nube (*Git Hooks* y *GitHub Actions*)

Automatizar verificaciones evita subir código con errores de formato o pruebas rotas al repositorio.

## 1. *Git Hooks* locales (y Husky)
Los *Git Hooks* son scripts ocultos dentro de `.git/hooks/` que Git ejecuta automáticamente antes o después de eventos clave:
* **`pre-commit`:** Se ejecuta antes de guardar un commit (ideal para correr *linters* o formateadores como Prettier).
* **`commit-msg`:** Valida que el mensaje cumpla el formato *Conventional Commits*.
* **`pre-push`:** Ejecuta pruebas automatizadas antes de permitir subir código a GitHub.

En proyectos JavaScript/Node, la herramienta **Husky** permite compartir estos *hooks* con todo el equipo dentro del repositorio (ya que `.git/hooks/` no se sube a GitHub).

---

## 2. Integración y Despliegue Continuo (*GitHub Actions*)
**GitHub Actions** ejecuta flujos automatizados en servidores de GitHub cada vez que haces `push` o abres un `Pull Request`. Se configuran mediante archivos YAML dentro de **`.github/workflows/`**:

```yaml
# Ejemplo: .github/workflows/tests.yml
name: Ejecutar Pruebas Automatizadas

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: Descargar código
        uses: actions/checkout@v4

      - name: Configurar Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Instalar dependencias y correr tests
        run: |
          npm ci
          npm test
```
