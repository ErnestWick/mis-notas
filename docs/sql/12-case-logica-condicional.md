# 4.2 Lógica Condicional (`CASE`, `IIF`)

Permite evaluar condiciones `IF / ELSE` directamente dentro de tus consultas `SELECT`, `ORDER BY` o `GROUP BY` para categorizar datos al vuelo.

## 1. Expresión `CASE WHEN` (Estándar y más versátil)

```sql
SELECT 
    Nombre,
    Precio,
    CASE 
        WHEN Precio < 100 THEN N'Económico'
        WHEN Precio BETWEEN 100 AND 500 THEN N'Estándar'
        ELSE N'Premium'
    END AS GamaProducto
FROM Ventas.Productos;
```

## 2. Conteo condicional (Pivoteo rápido con `SUM` + `CASE`)
Un truco de nivel profesional para contar distintos estados en una sola pasada sobre la tabla:

```sql
SELECT 
    YEAR(FechaPedido) AS Anio,
    COUNT(*) AS TotalPedidos,
    SUM(CASE WHEN Total >= 1000 THEN 1 ELSE 0 END) AS PedidosGrandes,
    SUM(CASE WHEN Total < 1000 THEN 1 ELSE 0 END) AS PedidosChicos
FROM Pedidos
GROUP BY YEAR(FechaPedido);
```

## 3. Atajo en T-SQL: `IIF()`
Para condiciones binarias simples (`verdadero` / `falso`):

```sql
SELECT 
    Nombre,
    Stock,
    IIF(Stock > 0, N'Disponible', N'Agotado') AS EstatusInventario
FROM Ventas.Productos;
```
