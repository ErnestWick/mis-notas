# 4.1 GROUP BY, HAVING y Agregaciones

Las funciones de agregación resumen múltiples filas en un solo resultado estadístico, siendo la base de cualquier reporte gerencial o tablero de indicadores.

## 1. Funciones de agregación principales
*(Nota: Todas ignoran los valores `NULL`, excepto `COUNT(*)`).*

```sql
SELECT 
    COUNT(*) AS TotalPedidos,
    COUNT(DISTINCT ClienteID) AS ClientesUnicos,
    SUM(Total) AS VentasTotales,
    AVG(Total) AS TicketPromedio,
    MIN(Total) AS VentaMinima,
    MAX(Total) AS VentaMaxima
FROM Pedidos;
```

## 2. Agrupación de datos (`GROUP BY`)
Toda columna en el `SELECT` que no esté dentro de una función de agregación **debe aparecer obligatoriamente** en el `GROUP BY`:

```sql
SELECT 
    ClienteID,
    COUNT(*) AS CantidadPedidos,
    SUM(Total) AS TotalComprado
FROM Pedidos
GROUP BY ClienteID
ORDER BY TotalComprado DESC;
```

## 3. Filtrar grupos con `HAVING` (vs `WHERE`)
* **`WHERE`:** Filtra **filas individuales** *antes* de agrupar.
* **`HAVING`:** Filtra **grupos ya calculados** *después* de aplicar `GROUP BY`.

```sql
-- Clientes con más de 3 pedidos y un gasto acumulado mayor a \$5,000
SELECT 
    ClienteID,
    COUNT(*) AS CantidadPedidos,
    SUM(Total) AS TotalComprado
FROM Pedidos
WHERE FechaPedido >= '2026-01-01'
GROUP BY ClienteID
HAVING COUNT(*) > 3 AND SUM(Total) > 5000.00;
```

::: tip Orden lógico en que SQL Server lee tu consulta
Aunque escribes `SELECT` primero, el motor ejecuta las cláusulas en este orden:
`FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `ORDER BY` → `TOP / OFFSET`.
:::
