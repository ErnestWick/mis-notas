# 5.1 INNER JOIN y LEFT JOIN

El poder real de las bases de datos relacionales está en combinar información repartida en varias tablas usando sus llaves primarias y foráneas.

## 1. `INNER JOIN` (Solo coincidencias exactas)
Devuelve únicamente las filas que tienen correspondencia en **ambas** tablas:

```sql
SELECT 
    p.PedidoID,
    p.FechaPedido,
    c.Nombre AS Cliente,
    p.Total
FROM Pedidos p
INNER JOIN Clientes c ON p.ClienteID = c.ClienteID;
```

## 2. `LEFT JOIN` (Todo de la izquierda + coincidencias)
Devuelve **todos** los registros de la tabla izquierda (`Clientes`), tengan o no registros en la tabla derecha (`Pedidos`). Si no tienen, sus columnas aparecen como `NULL`:

```sql
SELECT 
    c.ClienteID,
    c.Nombre,
    COUNT(p.PedidoID) AS TotalPedidos,
    ISNULL(SUM(p.Total), 0) AS MontoTotal
FROM Clientes c
LEFT JOIN Pedidos p ON c.ClienteID = p.ClienteID
GROUP BY c.ClienteID, c.Nombre;
```

## 3. Patrón Anti-Join: Detectar registros sin coincidencia
Un clásico de entrevistas y auditorías: encontrar clientes que **nunca** han realizado un pedido filtrando donde la llave de la derecha sea `NULL`:

```sql
SELECT c.ClienteID, c.Nombre, c.Email
FROM Clientes c
LEFT JOIN Pedidos p ON c.ClienteID = p.ClienteID
WHERE p.PedidoID IS NULL;
```

::: warning Cuidado al filtrar la tabla derecha en el `WHERE`
Si haces un `LEFT JOIN` y luego pones `WHERE p.Total > 100`, conviertes accidentalmente tu `LEFT JOIN` en un `INNER JOIN` (porque `NULL > 100` es falso). Para filtrar la tabla derecha sin perder filas de la izquierda, pon la condición dentro del **`ON`**: `LEFT JOIN Pedidos p ON c.ClienteID = p.ClienteID AND p.Total > 100`.
:::
