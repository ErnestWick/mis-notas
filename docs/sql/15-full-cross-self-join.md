# 5.2 FULL, CROSS y SELF JOIN

Además de `INNER` y `LEFT`, existen uniones especializadas para comparar tablas completas, generar combinaciones o consultar jerarquías dentro de una misma tabla.

## 1. `FULL OUTER JOIN` (Todo de ambos lados)
Combina los resultados de `LEFT JOIN` y `RIGHT JOIN`. Muestra todos los registros de ambas tablas, rellenando con `NULL` donde no exista pareja:

```sql
SELECT 
    a.SKU AS SKU_SistemaA,
    b.SKU AS SKU_SistemaB,
    a.Precio AS PrecioA,
    b.Precio AS PrecioB
FROM InventarioSistemaA a
FULL OUTER JOIN InventarioSistemaB b ON a.SKU = b.SKU
WHERE a.SKU IS NULL OR b.SKU IS NULL; -- Detecta diferencias entre dos sistemas
```

## 2. `CROSS JOIN` (Producto Cartesiano)
Combina **cada fila** de la primera tabla con **todas las filas** de la segunda (no lleva cláusula `ON`). Muy útil para generar matrices de reportes (por ejemplo, todos los meses del año contra todas las sucursales):

```sql
SELECT s.NombreSucursal, m.Mes
FROM Sucursales s
CROSS JOIN (VALUES (1),(2),(3),(4),(5),(6),(7),(8),(9),(10),(11),(12)) AS m(Mes);
```

## 3. `SELF JOIN` (Auto-unión en la misma tabla)
Se usa cuando una tabla tiene una llave foránea que apunta a sí misma (por ejemplo, `Empleados` con una columna `JefeID` que apunta a `EmpleadoID`):

```sql
SELECT 
    emp.Nombre AS Empleado,
    ISNULL(jefe.Nombre, N'Sin Jefe (Director)') AS JefeDirecto
FROM Empleados emp
LEFT JOIN Empleados jefe ON emp.JefeID = jefe.EmpleadoID;
```
