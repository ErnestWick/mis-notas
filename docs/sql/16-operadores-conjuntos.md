# 5.3 UNION, INTERSECT, EXCEPT y APPLY

Los operadores de conjuntos combinan resultados de múltiples consultas verticalmente, mientras que `APPLY` permite ejecutar subconsultas fila por fila.

## 1. `UNION` vs `UNION ALL`
Ambas consultas deben tener el **mismo número de columnas** y tipos de datos compatibles:

* **`UNION`:** Une los resultados y **elimina duplicados** (hace un ordenamiento interno costoso).
* **`UNION ALL`:** Une los resultados **tal cual** sin eliminar duplicados (mucho más rápido; úsalo por defecto si sabes que no hay repetidos).

```sql
SELECT Nombre, Email, 'Cliente' AS Tipo FROM Clientes
UNION ALL
SELECT Nombre, Email, 'Proveedor' AS Tipo FROM Proveedores;
```

## 2. `INTERSECT` y `EXCEPT`

```sql
-- INTERSECT: Registros presentes en AMBAS consultas
SELECT Email FROM Clientes2025
INTERSECT
SELECT Email FROM Clientes2026;

-- EXCEPT: Registros en la primera consulta que NO están en la segunda
SELECT Email FROM Clientes2025
EXCEPT
SELECT Email FROM Clientes2026;
```

## 3. `CROSS APPLY` y `OUTER APPLY` (Nivel Senior)
Funcionan como un `JOIN` contra una función o subconsulta correlacionada que se evalúa para cada fila de la tabla izquierda. Son ideales para traer **"los últimos N registros de cada grupo"**:

```sql
-- Obtener los 2 pedidos más recientes de CADA cliente
SELECT c.Nombre, ultimos.PedidoID, ultimos.FechaPedido, ultimos.Total
FROM Clientes c
OUTER APPLY (
    SELECT TOP (2) p.PedidoID, p.FechaPedido, p.Total
    FROM Pedidos p
    WHERE p.ClienteID = c.ClienteID
    ORDER BY p.FechaPedido DESC
) AS ultimos;
```
*(Nota: `CROSS APPLY` actúa como `INNER JOIN` —omite clientes sin pedidos— mientras que `OUTER APPLY` actúa como `LEFT JOIN`).*
