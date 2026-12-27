# 2. Instalación y Gestión de Aplicaciones

En Linux existen varias formas de instalar software según de dónde lo descargues. Aquí tienes cómo manejar cada formato sin complicaciones.

## 2.1 Repositorios oficiales con `apt` (Ubuntu / Debian)
Es la forma más rápida y segura de instalar herramientas incluidas en los servidores oficiales de tu distribución:

```bash
# Buscar un programa en los repositorios
apt search vlc

# Ver información detallada antes de instalar
apt show vlc

# Instalar un programa
sudo apt install vlc -y

# Desinstalar un programa (conservando archivos de configuración)
sudo apt remove vlc

# Desinstalar por completo (incluyendo configuraciones)
sudo apt purge vlc
```

## 2.2 Instalar archivos `.deb` descargados de internet
Cuando descargas un instalador desde una página oficial (como Google Chrome, VS Code o Discord), obtienes un archivo `.deb`.

::: warning Usa `apt` en lugar de `dpkg`
Si instalas con `sudo apt install ./archivo.deb`, Linux descargará e instalará automáticamente cualquier dependencia que le falte al programa.
:::

```bash
# Entra a tu carpeta de Descargas
cd ~/Descargas

# Instala el paquete local (el "./" inicial es obligatorio)
sudo apt install ./nombre-del-programa.deb
```

## 2.3 Tiendas universales: Snap y Flatpak
Son formatos empaquetados que incluyen todas sus dependencias y funcionan en casi cualquier distribución de Linux:

```bash
# --- SNAP ---
snap find spotify
sudo snap install spotify
sudo snap remove spotify

# --- FLATPAK ---
flatpak search obs
flatpak install flathub com.obsproject.Studio
flatpak uninstall com.obsproject.Studio
```

## 2.4 Aplicaciones portables (`AppImage`)
Un archivo `.AppImage` es una aplicación portable: no se instala, simplemente se ejecuta (muy parecido a un `.exe` portable).

1. **Crea una carpeta ordenada** para guardar tus aplicaciones portables:
   ```bash
   mkdir -p ~/apps
   mv ~/Descargas/MiPrograma.AppImage ~/apps/
   ```
2. **Dale permisos de ejecución:**
   ```bash
   chmod +x ~/apps/MiPrograma.AppImage
   ```
3. **Ejecútalo:**
   ```bash
   ~/apps/MiPrograma.AppImage
   ```

::: info Nota para Ubuntu 22.04 / 24.04+
Si un `AppImage` no abre y marca un error relacionado con `FUSE`, instala la librería necesaria con: `sudo apt install libfuse2t64` (o `libfuse2` en versiones anteriores).
:::

## 2.5 Repositorios externos (PPAs)
Cuando un programa requiere versiones más recientes que las de Ubuntu, los desarrolladores suelen ofrecer un **PPA** (*Personal Package Archive*):

```bash
# 1. Agregar el repositorio externo
sudo add-apt-repository ppa:nombre/repositorio

# 2. Actualizar la lista de paquetes e instalar
sudo apt update
sudo apt install nombre-del-programa
```
