# 9.1 Vistas y Funciones Definidas por el Usuario (UDF)

Encapsular consultas repetitivas dentro de **Vistas** y **Funciones** mantiene el código limpio, reutilizable y fácil de mantener.

## 1. Vistas (`VIEW` y `WITH SCHEMABINDING`)
Una vista es una consulta `SELECT` guardada que se comporta como una tabla virtual (no duplica datos en disco, salvo las vistas indexadas):

```sql
CREATE OR ALTER VIEW Ventas.vw_ResumenPedidos
WITH SCHEMABINDING -- Impide modificar o borrar columnas base que esta vista utiliza
AS
SELECT 
    p.PedidoID,
    p.FechaPedido,
    c.Nombre AS NombreCliente,
    c.Email,
    p.Total
FROM dbo.Pedidos p
INNER JOIN dbo.Clientes c ON p.ClienteID = c.ClienteID;
GO

-- Consultar la vista como si fuera una tabla normal
SELECT * FROM Ventas.vw_ResumenPedidos WHERE Total > 500;
```

## 2. Funciones Escalares vs *Inline Table-Valued Functions* (iTVF)

### Función Escalar (devuelve un solo valor)
```sql
CREATE OR ALTER FUNCTION dbo.fn_CalcularIVA (@Monto DECIMAL(12,2))
RETURNS DECIMAL(12,2)
AS
BEGIN
    RETURN ROUND(@Monto * 0.16, 2);
END;
GO

SELECT PedidoID, Total, dbo.fn_CalcularIVA(Total) AS IVA FROM Pedidos;
```

### Inline Table-Valued Function (devuelve una tabla — **Mucho más rápida**)
```sql
CREATE OR ALTER FUNCTION Ventas.fn_PedidosPorCliente (@ClienteID INT)
RETURNS TABLE
AS
RETURN (
    SELECT PedidoID, FechaPedido, Total
    FROM dbo.Pedidos
    WHERE ClienteID = @ClienteID
);
GO

-- Uso con SELECT o CROSS APPLY
SELECT * FROM Ventas.fn_PedidosPorCliente(15);
```

::: warning Rendimiento de Funciones Escalares
En versiones antiguas de SQL Server, las funciones escalares ejecutadas dentro de un `SELECT` se corren fila por fila y bloquean el paralelismo. Siempre que puedas, prefiere una **Inline Table-Valued Function (`RETURNS TABLE`)** que el optimizador expande como una vista nativa.
:::
