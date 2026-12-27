# 6. Atajos de Teclado y Trucos de Productividad

Dominar unos cuantos atajos en la terminal te ahorrará escribir comandos largos todos los días.

## 6.1 Atajos de teclado imprescindibles

| Atajo | Acción en la terminal |
| :--- | :--- |
| **`Tab`** | **Autocompleta** nombres de comandos, carpetas y archivos (presiónalo 2 veces para ver opciones). |
| **`Ctrl + R`** | **Busca en tu historial** de comandos anteriores mientras escribes una palabra. |
| **`Ctrl + L`** | Limpia la pantalla (igual que escribir `clear`). |
| **`Ctrl + C`** | Cancela o detiene el comando que se está ejecutando en ese momento. |
| **`Ctrl + A`** / **`Ctrl + E`** | Mueve el cursor al **inicio** (`A`) o al **final** (`E`) de la línea actual. |
| **`Ctrl + W`** | Borra la palabra completa que está a la izquierda del cursor. |
| **`Ctrl + Shift + C` / `V`** | Copiar y pegar texto dentro de la terminal. |

## 6.2 Trucos rápidos con el historial

### Olvidaste poner `sudo` (`sudo !!`)
El símbolo **`!!`** representa el último comando completo que ejecutaste:

```bash
apt update
# Error: Permiso denegado...

sudo !!
# Ejecuta automáticamente: sudo apt update
```

### Reutilizar el último argumento (`!$`)
```bash
mkdir proyecto-nuevo
cd !\$
# Ejecuta automáticamente: cd proyecto-nuevo
```

## 6.3 Crear tus propios comandos cortos (`alias`)
Un `alias` te permite resumir comandos largos en una sola palabra guardándolos en el archivo `~/.bashrc`:

```bash
# Abrir tu archivo de configuración de Bash
nano ~/.bashrc
```

Ve hasta el final del archivo y agrega tus propios atajos:

```bash
# Mis atajos personalizados
alias actualizar='sudo apt update && sudo apt upgrade -y'
alias limpiar='sudo apt autoremove --purge -y && sudo apt clean'
alias espacio='df -h -x tmpfs -x squashfs'
```

Guarda con **`Ctrl + O`**, presiona **`Enter`**, sal con **`Ctrl + X`** y activa los cambios con:
```bash
source ~/.bashrc
```

## 6.4 Comprimir y descomprimir archivos desde terminal

```bash
# --- ARCHIVOS .ZIP ---
zip -r respaldo.zip carpeta/
unzip respaldo.zip

# --- ARCHIVOS .TAR.GZ (Muy comunes en Linux) ---
tar -czvf respaldo.tar.gz carpeta/
tar -xzvf respaldo.tar.gz
```
