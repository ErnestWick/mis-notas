# 7.1 Rescate de emergencias (`git reflog`)

El comando **`git reflog`** (*Reference Log*) es la "caja negra" de Git. Registra absolutamente todos los movimientos que ha hecho tu puntero `HEAD` localmente (commits, resets, rebases, cambios de rama) durante los últimos 30 a 90 días, **incluso los commits que creías borrados**.

## Cómo rescatar un `git reset --hard` accidental
Si ejecutaste `git reset --hard` por error y desaparecieron tus últimos commits:

```bash
# 1. Consulta el historial completo de movimientos de HEAD
git reflog
# Salida ejemplo:
# a1b2c3d HEAD@{0}: reset: moving to HEAD~2
# f9e8d7c HEAD@{1}: commit: feat: termina modulo de pagos   <-- ¡Aquí estaba tu trabajo!

# 2. Restaura tu rama exactamente al punto anterior al desastre
git reset --hard f9e8d7c
```

---

## Cómo recuperar una rama borrada por accidente (`git branch -D`)
1. Ejecuta `git reflog` y localiza el *hash* del último commit que pertenecía a esa rama eliminada.
2. Vuelve a crear la rama apuntando directamente a ese *hash*:
   ```bash
   git branch rama-rescatada f9e8d7c
   ```

---

## Buenas prácticas con `git reflog`
1. **El `reflog` es 100% local:** Solo existe en tu computadora; no se sube a GitHub con `git push`.
2. **Solo rescata cosas que llegaron a tener un commit (o un `stash`):** Si editaste un archivo, nunca hiciste `git commit` ni `git stash` y ejecutaste `git restore`, ni siquiera `reflog` podrá recuperarlo.
