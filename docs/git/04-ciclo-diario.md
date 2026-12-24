# 1.4 El ciclo diario de trabajo (`git status`, `git add`, `git commit`)

El 80% de tu trabajo diario con Git consiste en repetir un ciclo sencillo de tres pasos: **revisar qué cambió**, **preparar los archivos** y **guardar una versión confirmada**.

## 1. Inspeccionar el estado (`git status`)
Antes y después de cualquier acción, `git status` te dice exactamente en qué rama estás y qué ha cambiado en tu carpeta:

```bash
git status                   # Muestra el estado detallado (archivos sin seguimiento, modificados y preparados)
git status -s                # Versión corta y compacta (?? = nuevo, M = modificado, A = agregado)
```

---

## 2. Pasar cambios al *Staging Area* (`git add`)
El comando `git add` selecciona qué cambios formarán parte del próximo commit:

```bash
git add archivo.js           # Agrega un archivo específico al área de preparación
git add archivo1.js style.css # Agrega varios archivos específicos a la vez
git add src/                 # Agrega todos los archivos nuevos o modificados dentro de la carpeta src/
git add .                    # Agrega TODOS los cambios de la carpeta actual y subcarpetas
git add -p                   # Modo interactivo: permite revisar y agregar trozos (hunks) de un mismo archivo
```

---

## 3. Guardar la versión en el historial (`git commit`)
El comando `git commit` toma una fotografía permanente de todo lo que está en el *Staging Area* y le asigna un identificador único (*hash*):

```bash
git commit -m "feat: agrega validacion de formulario"   # Guarda el commit con un mensaje directo
git commit                                              # Abre tu editor configurado para escribir título y descripción larga
git commit -am "fix: corrige calculo de total"          # Atajo: hace add + commit SOLO de archivos ya rastreados
```

*(Nota: La bandera `-am` **no** incluye archivos nuevos `Untracked`; para archivos recién creados debes usar `git add` primero).*

---

## Commits atómicos
Un **commit atómico** es aquel que agrupa **un único cambio lógico y completo**. Por ejemplo:
* **Incorrecto:** Un solo commit llamado `"Avances del martes"` que mezcla la creación de un botón, la corrección de un bug en el login y el cambio de colores del menú.
* **Correcto:** Tres commits separados: uno para el botón, otro para el bug del login y otro para los estilos del menú.

**Ventaja clave:** Si el cambio del botón introduce un error, puedes revertir ese commit específico sin perder el arreglo del login ni los estilos.

---

## Estándar *Conventional Commits*
En proyectos profesionales se utiliza una convención de prefijos para que el historial sea fácil de leer y permita generar historiales de versiones (*changelogs*) automáticamente:

```text
<tipo>: <descripción corta en imperativo>
```

| Prefijo | Cuándo usarlo | Ejemplo |
| :--- | :--- | :--- |
| **`feat:`** | Nueva funcionalidad o característica | `feat: agrega filtro de busqueda por fecha` |
| **`fix:`** | Corrección de un error o *bug* | `fix: resuelve error al guardar usuario vacio` |
| **`docs:`** | Cambios únicamente en documentación o notas | `docs: actualiza guia de instalacion en README` |
| **`style:`** | Formato, espacios, punto y coma (sin cambiar lógica) | `style: indenta archivo de configuracion` |
| **`refactor:`** | Reestructuración de código sin agregar funciones ni corregir bugs | `refactor: simplifica funcion de validacion` |
| **`test:`** | Agregar o corregir pruebas automatizadas | `test: agrega prueba e2e para flujo de pago` |
| **`chore:`** | Tareas de mantenimiento, dependencias o configuración | `chore: actualiza dependencias de vitepress` |

---

## Buenas prácticas para tus mensajes de commit
1. **Escribe en modo imperativo y sin punto final:** Escribe `"agrega"`, `"corrige"`, `"actualiza"` (como dando una orden a lo que hará el commit al aplicarse), en lugar de `"agregué"` o `"corrigiendo"`.
2. **Mantén el título corto (máximo 50–72 caracteres):** Si necesitas explicar el *porqué* del cambio con más detalle, deja una línea en blanco después del título y escribe un cuerpo explicativo.
3. **Nunca subas código roto a la rama principal:** Verifica que tu código compile o tus pruebas pasen antes de hacer `git commit`.
