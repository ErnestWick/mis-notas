# 4.3 Paquetes modernos y portables en Ubuntu (`snap`, `flatpak`, `.deb`)

Además de `apt`, Ubuntu permite instalar aplicaciones empaquetadas con todas sus dependencias incluidas o instaladores descargados manualmente.

## Paquetes `.deb` locales
Son los instaladores nativos de Debian/Ubuntu descargados desde la web:

```bash
# Instalar un paquete .deb resolviendo automáticamente sus dependencias
sudo apt install ./programa.deb
```

## `snap` (Integrado por defecto en Ubuntu)
Ejecuta aplicaciones aisladas (*sandbox*) que se actualizan automáticamente en segundo plano.

```bash
# Buscar una aplicación en la tienda Snap
snap find vlc

# Instalar una aplicación Snap
sudo snap install vlc

# Listar paquetes Snap instalados
snap list

# Eliminar un paquete Snap
sudo snap remove vlc
```

## `flatpak` (Ecosistema universal en Linux)
Alternativa portable muy popular para aplicaciones de escritorio desde Flathub.

```bash
# Listar aplicaciones Flatpak instaladas
flatpak list

# Instalar una aplicación (ejemplo: Obsidian)
flatpak install flathub md.obsidian.Obsidian

# Desinstalar una aplicación
flatpak uninstall md.obsidian.Obsidian
```

## AppImages (Ejecutables portables sin instalación)
No requieren instalación; solo debes otorgarles permiso de ejecución:

```bash
chmod +x Aplicacion.AppImage
./Aplicacion.AppImage
```
