# 9.3 Triggers y Auditoría Automática

Un **Trigger (Disparador)** es un procedimiento especial que se ejecuta automáticamente cuando ocurre un evento `INSERT`, `UPDATE` o `DELETE` sobre una tabla.

## 1. Tablas virtuales `inserted` y `deleted`
Dentro de cualquier Trigger, SQL Server pone a tu disposición dos tablas temporales en memoria:
* **`inserted`:** Contiene las filas **nuevas** (en `INSERT` y `UPDATE`).
* **`deleted`:** Contiene las filas **anteriores** (en `DELETE` y `UPDATE`).

## 2. Ejemplo real: Auditoría de cambios de precios

```sql
-- 1. Tabla de historial de auditoría
CREATE TABLE Ventas.AuditoriaPrecios (
    AuditoriaID INT IDENTITY(1,1) PRIMARY KEY,
    ProductoID INT NOT NULL,
    PrecioAnterior DECIMAL(10,2) NOT NULL,
    PrecioNuevo DECIMAL(10,2) NOT NULL,
    UsuarioModifico NVARCHAR(128) NOT NULL DEFAULT SUSER_SNAME(),
    FechaCambio DATETIME2(0) NOT NULL DEFAULT SYSDATETIME()
);
GO

-- 2. Trigger AFTER UPDATE (Diseñado para múltiples filas)
CREATE OR ALTER TRIGGER Ventas.trg_Productos_AuditarPrecio
ON Ventas.Productos
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;

    -- Salir rápido si la columna Precio no fue modificada
    IF NOT UPDATE(Precio)
        RETURN;

    INSERT INTO Ventas.AuditoriaPrecios (ProductoID, PrecioAnterior, PrecioNuevo)
    SELECT 
        i.ProductoID,
        d.Precio,
        i.Precio
    FROM inserted i
    INNER JOIN deleted d ON i.ProductoID = d.ProductoID
    WHERE i.Precio <> d.Precio;
END;
GO
```

::: danger Regla crítica en Triggers: Nunca asumas 1 sola fila
Un error clásico de principiante es escribir `SELECT @ID = ProductoID FROM inserted`. Si alguien actualiza 500 productos en un solo `UPDATE`, esa variable solo capturará uno y perderás 499 registros de auditoría. Diseña siempre tus triggers haciendo **`JOIN` con `inserted` y `deleted`**.
:::
