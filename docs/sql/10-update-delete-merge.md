# 3.4 UPDATE, DELETE y MERGE

Modificar y eliminar datos en producción requiere disciplina para evitar accidentes irreversibles.

## 1. Actualizar registros (`UPDATE`)

```sql
-- Siempre escribe y prueba primero tu WHERE con un SELECT
UPDATE Ventas.Productos
SET 
    Precio = Precio * 1.10,
    Stock = Stock + 5
OUTPUT INSERTED.ProductoID, DELETED.Precio AS PrecioAnterior, INSERTED.Precio AS PrecioNuevo
WHERE ProductoID = 15;
```

## 2. Borrado físico (`DELETE`) vs Borrado lógico (*Soft Delete*)

```sql
-- Borrado físico (elimina la fila definitivamente)
DELETE FROM Ventas.Productos
WHERE ProductoID = 15;

-- Borrado lógico recomendado en sistemas empresariales (conserva historial)
UPDATE Ventas.Productos
SET Activo = 0
WHERE ProductoID = 15;
```

::: danger Regla de oro en SSMS
Nunca ejecutes un `UPDATE` o `DELETE` sin cláusula `WHERE`. En producción, envuélvelos siempre dentro de `BEGIN TRAN` para poder hacer `ROLLBACK` si afectas más filas de las esperadas.
:::

## 3. Sincronización de datos con `MERGE` (*Upsert*)
`MERGE` permite insertar, actualizar o eliminar filas en una tabla destino comparándola contra una tabla origen en una sola operación:

```sql
MERGE INTO Ventas.Productos AS Destino
USING StagingProductos AS Origen
ON Destino.SKU = Origen.SKU
WHEN MATCHED THEN
    UPDATE SET Destino.Precio = Origen.Precio, Destino.Stock = Origen.Stock
WHEN NOT MATCHED BY TARGET THEN
    INSERT (SKU, Nombre, Precio, Stock)
    VALUES (Origen.SKU, Origen.Nombre, Origen.Precio, Origen.Stock);
```
