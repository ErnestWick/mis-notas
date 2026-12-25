# 4.2 Gestión de paquetes tradicional (`apt`)

En Ubuntu y sistemas basados en Debian, `apt` (*Advanced Package Tool*) gestiona la instalación, actualización y eliminación de software desde los repositorios oficiales.

## Actualizar el sistema

```bash
# 1. Actualizar la lista de paquetes disponibles y sus versiones
sudo apt update

# 2. Instalar las actualizaciones de los programas ya instalados
sudo apt upgrade -y
```

## Instalar, buscar y eliminar programas

```bash
# Buscar un paquete en los repositorios
apt search htop

# Instalar uno o varios paquetes
sudo apt install tree curl -y

# Eliminar un programa conservando sus archivos de configuración
sudo apt remove tree

# Eliminar un programa junto con todos sus archivos de configuración
sudo apt purge tree

# Limpiar dependencias huérfanas y caché de paquetes descargados
sudo apt autoremove --purge -y
sudo apt clean
```
