# 6.2 Expresiones de Tabla Común (CTEs)

Una **CTE** (*Common Table Expression*) es un conjunto de resultados temporal con nombre definido mediante la cláusula **`WITH`**. Sirve para dividir consultas gigantes y llenas de subconsultas en bloques limpios y fáciles de leer.

## 1. Sintaxis básica de una CTE

```sql
WITH ResumenVentas AS (
    SELECT 
        ClienteID,
        COUNT(*) AS TotalPedidos,
        SUM(Total) AS MontoAcumulado
    FROM Pedidos
    WHERE FechaPedido >= '2026-01-01'
    GROUP BY ClienteID
)
SELECT 
    c.Nombre,
    r.TotalPedidos,
    r.MontoAcumulado
FROM ResumenVentas r
INNER JOIN Clientes c ON r.ClienteID = c.ClienteID
WHERE r.MontoAcumulado > 5000.00
ORDER BY r.MontoAcumulado DESC;
```

## 2. CTEs encadenados (Paso a paso)
Puedes definir múltiples CTEs separados por comas, donde cada uno consulta al anterior como si fuera una tabla real:

```sql
WITH VentasPorMes AS (
    SELECT 
        YEAR(FechaPedido) AS Anio,
        MONTH(FechaPedido) AS Mes,
        SUM(Total) AS VentaMensual
    FROM Pedidos
    GROUP BY YEAR(FechaPedido), MONTH(FechaPedido)
),
PromedioAnual AS (
    SELECT AVG(VentaMensual) AS Promedio
    FROM VentasPorMes
)
SELECT 
    v.Anio,
    v.Mes,
    v.VentaMensual,
    p.Promedio,
    v.VentaMensual - p.Promedio AS DiferenciaContraPromedio
FROM VentasPorMes v
CROSS JOIN PromedioAnual p;
```

::: info Regla importante sobre las CTEs
Una CTE existe únicamente durante la ejecución de la sentencia inmediata (`SELECT`, `INSERT`, `UPDATE` o `DELETE`). Si colocas un punto y coma o un `GO` antes del `SELECT` principal, la CTE deja de existir.
:::
