# 6.3 Tu primer script en Bash (`#!/bin/bash`, variables, permisos)

Un **script de Bash** es un archivo de texto que agrupa una secuencia de comandos para ejecutarlos automáticamente como un programa.

## 1. Crear el archivo del script
Crea un archivo llamado `respaldo.sh` con `nano`:

```bash
nano respaldo.sh
```

Escribe el siguiente contenido (la primera línea `#!/bin/bash` se llama *shebang* e indica qué intérprete ejecutará el archivo):

```bash
#!/bin/bash

# Definición de variables (sin espacios alrededor del signo =)
USUARIO=\$(whoami)
FECHA=\$(date +%Y-%m-%d)
CARPETA_ORIGEN="\$HOME/Documentos"

echo "Hola \$USUARIO, iniciando revisión el día \$FECHA..."
echo "Espacio ocupado en \$CARPETA_ORIGEN:"
du -sh "\$CARPETA_ORIGEN"
```

## 2. Dar permisos de ejecución y correrlo

```bash
# Otorgar permiso de ejecución (+x)
chmod +x respaldo.sh

# Ejecutar el script indicando su ruta relativa
./respaldo.sh
```
