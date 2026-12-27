# 7.2 LAG, LEAD y Acumulados Móviles

Estas funciones permiten comparar la fila actual contra filas anteriores o posteriores, y calcular totales acumulados (*Running Totals*) sin hacer costosos `SELF JOIN`.

## 1. Comparar contra fila anterior o siguiente (`LAG` y `LEAD`)
* **`LAG(columna, n, default)`:** Accede al valor de `n` filas **hacia atrás**.
* **`LEAD(columna, n, default)`:** Accede al valor de `n` filas **hacia adelante**.

```sql
SELECT 
    PedidoID,
    ClienteID,
    FechaPedido,
    Total AS VentaActual,
    LAG(Total, 1, 0) OVER (PARTITION BY ClienteID ORDER BY FechaPedido) AS VentaAnterior,
    Total - LAG(Total, 1, 0) OVER (PARTITION BY ClienteID ORDER BY FechaPedido) AS Diferencia
FROM Pedidos;
```

## 2. Acumulados y Promedios Móviles (`ROWS BETWEEN`)
Al incluir `ORDER BY` dentro de `SUM() OVER (...)`, SQL Server calcula un acumulado progresivo fila por fila:

```sql
SELECT 
    CAST(FechaPedido AS DATE) AS Dia,
    SUM(Total) AS VentaDelDia,
    -- Suma acumulada día tras día
    SUM(SUM(Total)) OVER (
        ORDER BY CAST(FechaPedido AS DATE)
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS VentaAcumulada,
    -- Promedio móvil de los últimos 3 días (2 anteriores + actual)
    AVG(SUM(Total)) OVER (
        ORDER BY CAST(FechaPedido AS DATE)
        ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
    ) AS PromedioMovil3Dias
FROM Pedidos
GROUP BY CAST(FechaPedido AS DATE)
ORDER BY Dia;
```

::: tip Rendimiento en marcos de ventana
Especificar **`ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`** es mucho más rápido que dejar el comportamiento por defecto (`RANGE`), ya que evita que SQL Server cree una tabla temporal de trabajo (*Worktable*) en `tempdb`.
:::
