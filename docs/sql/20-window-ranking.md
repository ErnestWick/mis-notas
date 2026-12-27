# 7.1 OVER, PARTITION BY y Funciones de Ranking

Las **Window Functions** (funciones de ventana) realizan cálculos sobre un conjunto de filas relacionadas con la fila actual **sin colapsar ni perder el detalle de cada fila**, a diferencia de `GROUP BY`.

## 1. Anatomía de `OVER()` y `PARTITION BY`
* **`PARTITION BY`:** Divide los datos en grupos independientes (como un `GROUP BY` virtual).
* **`ORDER BY` (dentro de `OVER`):** Define el orden en que se evalúan las filas dentro de cada partición.

```sql
SELECT 
    PedidoID,
    ClienteID,
    Total,
    -- Total comprado por ese cliente (repetido en cada fila del cliente sin agrupar)
    SUM(Total) OVER (PARTITION BY ClienteID) AS TotalDelCliente,
    -- Porcentaje que representa este pedido respecto al total de ese cliente
    CAST(Total * 100.0 / SUM(Total) OVER (PARTITION BY ClienteID) AS DECIMAL(5,2)) AS PorcentajeCliente
FROM Pedidos;
```

## 2. Funciones de Ranking (`ROW_NUMBER`, `RANK`, `DENSE_RANK`)

| Función | Comportamiento ante empates (ej. valores `100, 100, 80`) |
| :--- | :--- |
| **`ROW_NUMBER()`** | Numera secuencialmente sin repetir (`1, 2, 3`). Desempata arbitrariamente. |
| **`RANK()`** | Asigna el mismo número a empates y **salta** el siguiente (`1, 1, 3`). |
| **`DENSE_RANK()`** | Asigna el mismo número a empates **sin saltar** números (`1, 1, 2`). |
| **`NTILE(n)`** | Divide las filas en `n` grupos o cuartiles iguales (ej. `NTILE(4)`). |

## 3. Caso práctico: Eliminar duplicados o traer el Top 1 por grupo

```sql
WITH PedidosNumerados AS (
    SELECT 
        PedidoID,
        ClienteID,
        FechaPedido,
        Total,
        ROW_NUMBER() OVER (
            PARTITION BY ClienteID 
            ORDER BY FechaPedido DESC
        ) AS Fila
    FROM Pedidos
)
-- Traer únicamente el pedido más reciente de cada cliente
SELECT PedidoID, ClienteID, FechaPedido, Total
FROM PedidosNumerados
WHERE Fila = 1;
```
