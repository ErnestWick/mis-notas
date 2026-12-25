# 4.1 Editores en terminal (`nano` y nociones básicas de `vim`)

Cuando administras servidores o editas archivos de configuración en consola, necesitas modificar texto sin depender de una interfaz gráfica.

## `nano` (Edición rápida e intuitiva)
Ideal para ediciones rápidas. Sus atajos siempre aparecen en la parte inferior (`^` representa la tecla `Ctrl`).

```bash
nano archivo.txt
```

* **`Ctrl + O`**: Guardar cambios (*Write Out*, presiona `Enter` para confirmar el nombre).
* **`Ctrl + X`**: Salir del editor.
* **`Ctrl + W`**: Buscar texto dentro del archivo.
* **`Ctrl + K`**: Cortar la línea actual completa.
* **`Ctrl + U`**: Pegar la línea cortada.

## Nociones básicas de `vim`
Es el editor estándar en casi cualquier sistema Unix/Linux. Funciona por **modos**:

```bash
vim archivo.txt
```

1. **Modo Normal (por defecto al abrir)**: Sirve para navegar y ejecutar comandos, no para escribir. Presiona `Esc` en cualquier momento para volver aquí.
2. **Modo Inserción**: Presiona la tecla **`i`** para empezar a escribir texto normalmente.
3. **Guardar y salir (desde el Modo Normal tras presionar `Esc`)**:
   * `:w` + `Enter` : Guardar cambios.
   * `:q` + `Enter` : Salir (si no hay cambios sin guardar).
   * `:wq` + `Enter` : Guardar y salir.
   * `:q!` + `Enter` : Salir forzosamente **descartando** cualquier cambio.
