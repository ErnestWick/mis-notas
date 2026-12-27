# 6.3 CTEs Recursivos (Árboles y Jerarquías)

Una **CTE Recursiva** se llama a sí misma para recorrer estructuras jerárquicas de profundidad desconocida: organigramas de empresa, categorías con subcategorías, listas de materiales (BOM) o rutas.

## 1. Anatomía de una CTE Recursiva
Consta de **dos partes** unidas por `UNION ALL`:
1. **Miembro Ancla:** La consulta base que obtiene el nivel raíz (por ejemplo, el director general donde `JefeID IS NULL`).
2. **Miembro Recursivo:** Una consulta que hace `JOIN` contra el propio nombre de la CTE para bajar al siguiente nivel.

```sql
WITH Organigrama AS (
    -- 1. Miembro Ancla (Nivel 0: Director General)
    SELECT 
        EmpleadoID,
        Nombre,
        JefeID,
        0 AS Nivel,
        CAST(Nombre AS NVARCHAR(500)) AS RutaJerarquica
    FROM Empleados
    WHERE JefeID IS NULL

    UNION ALL

    -- 2. Miembro Recursivo (Subordinados directos de cada nivel)
    SELECT 
        e.EmpleadoID,
        e.Nombre,
        e.JefeID,
        o.Nivel + 1,
        CAST(o.RutaJerarquica + N' -> ' + e.Nombre AS NVARCHAR(500))
    FROM Empleados e
    INNER JOIN Organigrama o ON e.JefeID = o.EmpleadoID
)
SELECT Nivel, Nombre, RutaJerarquica
FROM Organigrama
ORDER BY RutaJerarquica
OPTION (MAXRECURSION 100);
```

## 2. Generar secuencias de fechas al vuelo
También sirven para generar calendarios completos sin tener una tabla física de fechas:

```sql
WITH Calendario AS (
    SELECT CAST('2026-01-01' AS DATE) AS Fecha
    UNION ALL
    SELECT DATEADD(DAY, 1, Fecha)
    FROM Calendario
    WHERE Fecha < '2026-01-31'
)
SELECT Fecha, DATENAME(WEEKDAY, Fecha) AS DiaSemana
FROM Calendario;
```

::: warning Límite de recursión (`MAXRECURSION`)
Por seguridad, SQL Server detiene cualquier CTE recursiva después de **100 iteraciones** para evitar bucles infinitos. Si necesitas más niveles (por ejemplo, 365 días), agrega `OPTION (MAXRECURSION 366)` al final de la consulta.
:::
