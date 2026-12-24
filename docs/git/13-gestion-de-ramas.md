# 4.1 Fundamentos y gestión de ramas (`git branch`, `git switch`)

Una **rama** (*branch*) en Git es un puntero móvil hacia un commit específico. Crear ramas te permite desarrollar nuevas funciones o corregir errores de forma aislada sin afectar la rama principal (`main`).

## Listar, crear y cambiar de rama
```bash
git branch                                   # Lista tus ramas locales (* indica la rama actual)
git branch -a                                # Lista todas las ramas (locales y remotas)
git switch -c feature/login                  # Crea la rama feature/login y cambia a ella de inmediato
git switch main                              # Regresa a la rama main
git switch -                                 # Vuelve rápidamente a la rama anterior donde estabas
```

*(Nota: En guías antiguas verás `git checkout -b nueva-rama` para crear y cambiar, y `git checkout main` para moverse. Hoy se prefiere **`git switch`** porque está dedicado exclusivamente a ramas).*

---

## Renombrar y eliminar ramas
```bash
git branch -m nombre-nuevo                   # Renombra la rama en la que estás parado actualmente
git branch -m nombre-viejo nombre-nuevo      # Renombra otra rama sin entrar en ella
git branch -d feature/login                  # Borra una rama local (solo si ya fue fusionada)
git branch -D feature/experimento            # Fuerza el borrado de una rama local aunque no esté fusionada
git push origin --delete feature/login       # Elimina la rama en el repositorio remoto (GitHub)
```

---

## Buenas prácticas con ramas
1. **Mantén `main` siempre limpia y funcional:** Nunca trabajes directamente sobre `main`. Crea siempre una rama nueva para cada tarea (`feat/perfil-usuario`, `fix/error-fecha`).
2. **Usa nombres descriptivos con prefijo:** Agrupa tus ramas usando barras (`feat/...`, `fix/...`, `docs/...`, `refactor/...`) para identificar al instante qué propósito tiene cada una.
3. **Borra las ramas terminadas:** Una vez que tu rama ya se integró a `main`, elimínala local y remotamente para no acumular decenas de ramas muertas.
