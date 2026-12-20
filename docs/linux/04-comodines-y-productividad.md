# 1.4 Comodines y productividad en la terminal

Dominar la terminal no significa escribir más rápido, sino escribir menos. Los comodines (*wildcards*), el historial y los atajos de teclado te permiten ejecutar tareas repetitivas en segundos y evitar errores de escritura.

## Comodines (`*`, `?` y `[]`)
Los comodines son caracteres especiales que la terminal interpreta para seleccionar múltiples archivos o carpetas que coincidan con un patrón:

```bash
ls *.txt                 # Lista todos los archivos que terminan en .txt
cp reporte_?.pdf backup/ # Copia reporte_1.pdf, reporte_A.pdf (cualquier carácter único)
rm foto_[1-3].jpg        # Borra foto_1.jpg, foto_2.jpg y foto_3.jpg
mv notas* documentos/    # Mueve todo lo que empiece con la palabra "notas"
```

* `*` (**Asterisco**): Representa **cero, uno o muchos** caracteres cualquiera.
* `?` (**Signo de interrogación**): Representa **un único** carácter en esa posición exacta.
* `[ ]` (**Corchetes**): Representa un carácter dentro de un rango o lista específica (ej. `[0-9]` o `[abc]`).

## Autocompletado inteligente (`Tab`)
La tecla **`Tab`** es tu mejor aliada en Linux. Completa automáticamente nombres de comandos, archivos, carpetas y rutas sin que tengas que escribirlos completos:

* Presiona **`Tab` una vez**: Si solo hay una coincidencia posible, completa el nombre al instante.
* Presiona **`Tab` dos veces seguidas**: Si hay varios archivos que empiezan igual, te muestra una lista con todas las opciones disponibles.

## Historial de comandos (`history` y `!!`)
La terminal guarda un registro de los últimos comandos que has ejecutado para que puedas reutilizarlos sin volver a escribirlos:

```bash
history                  # Muestra la lista numerada de tus comandos recientes
history | grep git       # Filtra tu historial para ver solo comandos con "git"
!105                     # Vuelve a ejecutar el comando número 105 del historial
!!                       # Repite exactamente el último comando ejecutado
sudo !!                  # Ejecuta el último comando agregando sudo al principio
```

* **Flechas Arriba / Abajo**: Permiten navegar uno por uno por tus comandos anteriores.
* **`Ctrl + R`**: Activa la **búsqueda inversa**; empieza a escribir parte de un comando antiguo y la terminal te sugerirá la coincidencia más reciente (presiona `Enter` para ejecutarlo).

## Limpiar pantalla y atajos esenciales de teclado
Mantén tu área de trabajo ordenada y muévete por líneas largas de comandos sin usar el ratón:

```bash
clear                    # Limpia el texto visible de la terminal
```

### Atajos que debes memorizar
* **`Ctrl + L`**: Limpia la pantalla (hace lo mismo que `clear`, pero sin escribir).
* **`Ctrl + C`**: Cancela o detiene de inmediato el comando o proceso que se está ejecutando.
* **`Ctrl + A` / `Ctrl + E`**: Lleva el cursor directo al **inicio** (`A`) o al **final** (`E`) de la línea que estás escribiendo.
* **`Ctrl + U`**: Borra todo lo que escribiste desde el cursor hacia atrás (útil si te equivocaste en un comando largo).
* **`Ctrl + Shift + C` / `Ctrl + Shift + V`**: Copiar y pegar texto dentro de la terminal de Ubuntu.
