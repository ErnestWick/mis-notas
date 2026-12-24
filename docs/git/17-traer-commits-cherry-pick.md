# 4.5 Traer commits específicos (`git cherry-pick`)

El comando `git cherry-pick` te permite tomar **un commit puntual de cualquier rama** y aplicarlo directamente en tu rama actual, sin tener que fusionar el resto de commits de esa otra rama.

## Cómo usar `git cherry-pick`
1. Busca el *hash* del commit que necesitas (usando `git log --oneline --all`).
2. Cámbiate a la rama donde quieres aplicar ese cambio (por ejemplo, `main`).
3. Ejecuta el comando con el *hash* exacto:

```bash
git switch main                              # 1. Ve a la rama destino
git cherry-pick a1b2c3d                      # 2. Aplica únicamente los cambios del commit a1b2c3d
```

### Variantes útiles
```bash
git cherry-pick a1b2c3d f4e5d6c              # Aplica varios commits específicos en el orden indicado
git cherry-pick -n a1b2c3d                   # Trae los cambios a Staging sin hacer commit automático (--no-commit)
git cherry-pick --abort                      # Cancela la operación si surge un conflicto y quieres abortar
```

---

## Buenas prácticas con `git cherry-pick`
1. **Úsalo para arreglos urgentes (*hotfixes*):** Es ideal cuando corregiste un bug crítico dentro de una rama experimental aún incompleta y necesitas llevar **solo ese arreglo** a `main` de inmediato.
2. **No abuses de él para integrar ramas completas:** Git crea una copia del commit con un *hash* nuevo; si luego fusionas toda la rama original con `merge`, podrías generar commits duplicados en el historial.
