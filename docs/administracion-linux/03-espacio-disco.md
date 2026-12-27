# 3. Espacio en Disco y Almacenamiento

Comandos esenciales para saber cuánto almacenamiento tienes disponible, qué carpetas ocupan más espacio y cómo revisar tus discos duros o memorias USB.

## 3.1 Revisar espacio libre por partición (`df`)
El comando `df` (*Disk Free*) muestra el espacio total, usado y disponible de tus discos. Usa `-h` para verlo en formato legible (GB/MB):

```bash
df -h -x tmpfs -x squashfs
```

* `-h`: Formato humano (*Human-readable*: GB, MB).
* `-x tmpfs -x squashfs`: Oculta sistemas de archivos temporales y paquetes Snap para que solo veas tus discos reales (`/` y `/home`).

## 3.2 Detectar carpetas y archivos pesados (`du` y `ncdu`)
Si te estás quedando sin espacio, usa `du` (*Disk Usage*) para encontrar qué carpeta es la culpable:

```bash
# Ver cuánto pesa cada carpeta dentro de tu ubicación actual (ordenadas de mayor a menor)
du -xhd 1 . | sort -rh

# Revisar qué ocupa más espacio dentro de tu carpeta personal
du -xhd 1 ~ | sort -rh
```

### Alternativa visual en terminal: `ncdu`
Si prefieres navegar por tus carpetas con las flechas del teclado para ver cuál pesa más (y borrar archivos directamente), instala `ncdu`:

```bash
sudo apt install ncdu -y

# Analizar tu carpeta personal
ncdu ~
```

## 3.3 Ver discos duros, particiones y memorias USB (`lsblk`)
Para ver la estructura física de tus unidades internas (NVMe, SSD, HDD) y dispositivos conectados por USB:

```bash
lsblk -f
```
Muestra el nombre del dispositivo (`nvme0n1p2`, `sda1`), el formato (`ext4`, `ntfs`, `vfat`), su etiqueta y en qué carpeta está montado.

## 3.4 Acceder a particiones de Windows y memorias USB
Cuando conectas una memoria USB o haces clic en tu partición de Windows desde el explorador de archivos, Linux la monta automáticamente dentro de `/media/tu_usuario/`.

Si necesitas desmontar una memoria USB de forma segura desde la terminal antes de desconectarla:

```bash
# Reemplaza "MI_USB" por el nombre real de tu unidad
umount /media/\$USER/MI_USB
```
