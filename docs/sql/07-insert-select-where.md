# 3.1 INSERT, SELECT, WHERE y OUTPUT

El Lenguaje de Manipulación de Datos (**DML** — *Data Manipulation Language*) permite insertar, consultar, modificar y eliminar registros dentro de tus tablas.

## 1. Insertar registros (`INSERT INTO` y `OUTPUT`)

```sql
-- Inserción de una sola fila
INSERT INTO Clientes (Nombre, Email)
VALUES (N'Ana López', 'ana@ejemplo.com');

-- Inserción múltiple en una sola sentencia (más rápida)
INSERT INTO Clientes (Nombre, Email)
VALUES 
    (N'Carlos Ruiz', 'carlos@ejemplo.com'),
    (N'Elena Torres', 'elena@ejemplo.com');

-- Capturar el ID recién generado usando OUTPUT INSERTED
INSERT INTO Clientes (Nombre, Email)
OUTPUT INSERTED.ClienteID, INSERTED.Nombre
VALUES (N'Mario Pérez', 'mario@ejemplo.com');
```

::: tip Prefijo `N'...'` en cadenas de texto
Cuando insertes texto en columnas `NVARCHAR`, anteponer la letra **`N`** (`N'Sofía'`) garantiza que los acentos, la `ñ` y cualquier carácter Unicode se guarden sin convertirse en signos de interrogación (`?`).
:::

## 2. Consultas básicas y filtrado (`SELECT`, `DISTINCT`, `WHERE`)

```sql
-- Seleccionar columnas específicas (evita SELECT * en producción)
SELECT PedidoID, ClienteID, Total, FechaPedido
FROM Pedidos
WHERE Total >= 500.00
  AND FechaPedido >= '2026-01-01';

-- Obtener valores únicos sin duplicados
SELECT DISTINCT ClienteID
FROM Pedidos;
```
