# 2.1 Exploración del historial (`git log`, `git show`)

A medida que tu proyecto crece, necesitas navegar por su historia para ver qué cambios se hicieron, quién los realizó y en qué momento.

## Consultar el registro de commits (`git log`)
El comando `git log` muestra la lista cronológica de commits desde el más reciente hasta el más antiguo:

```bash
git log                                      # Muestra historial completo (hash, autor, fecha y mensaje)
git log --oneline                            # Muestra cada commit en una sola línea (hash corto + título)
git log --oneline --graph --decorate --all   # Dibuja el árbol visual de todas las ramas y etiquetas
git log -n 5                                 # Limita la salida a los últimos 5 commits
```

*(Si el historial es muy largo, usa las flechas o `Espacio` para bajar y presiona la tecla **`q`** para salir).*

---

## Filtrar el historial por autor, fecha o contenido
Puedes combinar opciones de búsqueda para encontrar exactamente el commit que necesitas:

```bash
git log --author="Ernesto"                   # Filtra commits realizados por un autor específico
git log --since="2 weeks ago"                # Muestra commits de las últimas 2 semanas
git log --after="2026-12-01" --before="2026-12-25"  # Filtra por un rango exacto de fechas
git log --grep="fix"                         # Busca commits cuyo mensaje contenga la palabra "fix"
git log -S "validarUsuario"                  # Busca el commit donde se agregó o borró ese texto en el código
git log -p archivo.js                        # Muestra el historial y los cambios exactos de un solo archivo
```

---

## Inspeccionar un commit al detalle (`git show`)
Mientras `git log` te da la lista general, `git show` abre la "radiografía" completa de un commit puntual (metadatos + líneas exactas agregadas o eliminadas):

```bash
git show                                     # Muestra el detalle completo del último commit (HEAD)
git show a1b2c3d                             # Muestra los cambios exactos del commit con hash a1b2c3d
git show --stat a1b2c3d                      # Muestra solo el resumen de archivos modificados y líneas cambiadas
```

---

## Buenas prácticas al revisar el historial
1. **Crea un alias para el árbol visual:** Escribir `git log --oneline --graph --decorate --all` todos los días es largo; más adelante lo resumirás en un atajo corto como `git lg`.
2. **Usa `git log -p <archivo>` para depurar:** Cuando un archivo deja de funcionar y no sabes qué cambió, este comando te muestra línea por línea su evolución histórica.
