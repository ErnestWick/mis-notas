# 8.1 Transacciones ACID y TRY...CATCH

Una **transacción** agrupa varias operaciones SQL en una sola unidad de trabajo indivisible: **o se ejecutan todas con éxito (`COMMIT`), o se deshacen todas por completo (`ROLLBACK`)**.

## 1. Propiedades ACID
* **A — Atomicidad:** Todo o nada. Si falla un paso en una transferencia bancaria, se revierte el cargo inicial.
* **C — Consistencia:** La base pasa de un estado válido a otro respetando todas las reglas (`PRIMARY KEY`, `FOREIGN KEY`, `CHECK`).
* **I — Aislamiento (*Isolation*):** Las transacciones simultáneas no interfieren entre sí de forma corrupta.
* **D — Durabilidad:** Una vez confirmado el `COMMIT`, los datos quedan grabados en el registro de transacciones (*Transaction Log*) incluso si se va la luz.

## 2. Patrón profesional de Transacción con `TRY...CATCH` y `XACT_ABORT`

```sql
SET XACT_ABORT ON; -- Garantiza que cualquier error grave aborte automáticamente la transacción

BEGIN TRY
    BEGIN TRANSACTION;

        -- 1. Descontar saldo de cuenta origen
        UPDATE Cuentas
        SET Saldo = Saldo - 1000.00
        WHERE CuentaID = 101 AND Saldo >= 1000.00;

        IF @@ROWCOUNT = 0
            THROW 50001, N'Saldo insuficiente o cuenta origen inexistente.', 1;

        -- 2. Abonar saldo a cuenta destino
        UPDATE Cuentas
        SET Saldo = Saldo + 1000.00
        WHERE CuentaID = 202;

    COMMIT TRANSACTION;
    PRINT N'Transferencia realizada con éxito.';
END TRY
BEGIN CATCH
    -- Si hay una transacción abierta, revertir todos los cambios
    IF @@TRANCOUNT > 0
        ROLLBACK TRANSACTION;

    -- Relanzar el error original hacia la aplicación (C# / Node.js)
    THROW;
END CATCH;
```

::: tip `THROW` vs `RAISERROR`
En versiones modernas de SQL Server, usa siempre **`THROW;`** (sin parámetros dentro del `CATCH`) para relanzar el error exacto conservando el número de línea original donde ocurrió el fallo.
:::
