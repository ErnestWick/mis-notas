# 1.1 Navegación básica en Linux

Para moverte por el sistema de archivos desde la terminal sin usar el entorno gráfico, estos tres comandos son indispensables.

## Ver tu directorio actual (`pwd`)
Muestra la ruta completa en la que te encuentras ubicado:

```bash
pwd
```

## Listar archivos y carpetas (`ls`)
Muestra el contenido del directorio actual. Puedes agregar opciones para ver más información:

```bash
ls -la
```

* `-l`: Muestra permisos, propietario, tamaño y fecha de modificación.
* `-a`: Incluye los archivos ocultos (los que empiezan con un punto `.`).

## Cambiar de carpeta (`cd`)
Permite entrar a un subdirectorio o regresar a carpetas anteriores:

```bash
cd Workspace     # Entra a la carpeta Workspace
cd ..            # Sube un nivel (carpeta anterior)
cd ~             # Regresa directo a tu carpeta personal (/home/ernesto)
```

## Ver estructura en árbol (`tree`)
Muestra las carpetas y subcarpetas en forma de diagrama:

```bash
tree -L 2
```
