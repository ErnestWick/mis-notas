# 9.2 Procedimientos Almacenados (Stored Procedures)

Un **Stored Procedure (SP)** es un bloque de código T-SQL compilado y almacenado en el servidor que acepta parámetros de entrada/salida, ejecuta lógica de negocio compleja y protege contra Inyección SQL.

## 1. Plantilla profesional de un Stored Procedure

```sql
CREATE OR ALTER PROCEDURE Ventas.usp_RegistrarPedido
    @ClienteID INT,
    @Total DECIMAL(12,2),
    @NuevoPedidoID INT OUTPUT -- Parámetro de salida para devolver el ID generado
AS
BEGIN
    SET NOCOUNT ON; -- Evita enviar mensajes "(1 row affected)" innecesarios por red
    SET XACT_ABORT ON;

    BEGIN TRY
        BEGIN TRANSACTION;

            INSERT INTO dbo.Pedidos (ClienteID, FechaPedido, Total)
            VALUES (@ClienteID, SYSDATETIME(), @Total);

            SET @NuevoPedidoID = SCOPE_IDENTITY();

        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION;
        THROW;
    END CATCH
END;
GO
```

## 2. Ejecutar el Procedimiento y capturar el parámetro `OUTPUT`

```sql
DECLARE @IDGenerado INT;

EXEC Ventas.usp_RegistrarPedido 
    @ClienteID = 1,
    @Total = 1450.00,
    @NuevoPedidoID = @IDGenerado OUTPUT;

SELECT @IDGenerado AS PedidoCreado;
```

::: tip `SCOPE_IDENTITY()` vs `@@IDENTITY`
Usa siempre **`SCOPE_IDENTITY()`** para obtener el último ID autoincremental insertado dentro de tu procedimiento. `@@IDENTITY` puede devolver por error el ID generado por un *Trigger* oculto en otra tabla.
:::
