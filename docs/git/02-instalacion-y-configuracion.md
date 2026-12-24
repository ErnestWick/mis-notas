# 1.2 Instalación y configuración inicial

Antes de crear tu primer repositorio, es fundamental instalar Git y configurar tu identidad global. Cada *commit* que realices quedará firmado con tu nombre y correo electrónico.

## Instalación en Linux (Ubuntu / Debian)
La mayoría de distribuciones Linux incluyen Git, pero puedes instalarlo o actualizarlo a la última versión desde la terminal:

```bash
sudo apt update && sudo apt install git -y   # Actualiza repositorios e instala Git
git --version                                # Verifica que Git esté instalado y muestra la versión
```

---

## Niveles de configuración en Git
Git guarda sus preferencias en tres niveles (cada nivel sobrescribe al anterior):

1. **`--system`:** Aplica a todos los usuarios del sistema operativo (`/etc/gitconfig`).
2. **`--global`:** Aplica únicamente a tu usuario actual en cualquier repositorio (`~/.gitconfig`). **Es el más utilizado.**
3. **`--local`:** Aplica solo al proyecto o repositorio donde estás parado actualmente (`.git/config`).

---

## Configuración obligatoria y recomendada (`--global`)
Ejecuta estos comandos una sola vez en tu computadora para dejar tu entorno listo:

### 1. Identidad del autor
```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu_correo@ejemplo.com"
```
*(Usa el **mismo correo electrónico** que tienes registrado en tu cuenta de GitHub para que tus contribuciones aparezcan vinculadas a tu perfil).*

### 2. Rama principal por defecto (`main`)
Históricamente Git llamaba `master` a la rama principal; hoy el estándar en GitHub y en la industria es `main`:
```bash
git config --global init.defaultBranch main
```

### 3. Manejo de saltos de línea (`core.autocrlf`)
Windows y Linux/macOS guardan los saltos de línea de forma distinta (`CRLF` vs `LF`). Configúralo según tu sistema operativo para evitar cambios fantasma en tus archivos:
```bash
git config --global core.autocrlf input     # Recomendado en Linux y macOS
# git config --global core.autocrlf true    # Recomendado si trabajas desde Windows
```

### 4. Editor de texto por defecto
Define qué programa abrirá Git cuando necesite que escribas un mensaje largo o resuelvas un rebase:
```bash
git config --global core.editor "code --wait"   # Usa Visual Studio Code (espera a que cierres la pestaña)
# git config --global core.editor "nano"        # Alternativa rápida dentro de la misma terminal
```

---

## Verificar y editar tu configuración
```bash
git config --list                            # Muestra todas las configuraciones activas y su origen
git config user.name                         # Consulta el valor de una clave específica
git config --global --edit                   # Abre el archivo ~/.gitconfig directamente en tu editor
```

---

## Buenas prácticas de configuración
1. **Identidad distinta para trabajo y proyectos personales:** Si usas la misma laptop para proyectos personales y de empresa, deja tu correo personal en `--global` y configura el correo corporativo dentro de la carpeta de la empresa usando `--local`:
   ```bash
   git config --local user.email "ernesto@empresa.com"
   ```
2. **Activa colores en la terminal:** Aunque en versiones modernas viene activo por defecto, asegúrate de tener resaltado visual ejecutando `git config --global color.ui auto`.
