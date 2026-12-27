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

Para recuperar y leer datos de una tabla se utiliza la instrucción **`SELECT`** acompañada de **`FROM`** (origen de los datos) y **`WHERE`** (filtro de filas).

### A) Seleccionar columnas y usar Alias (`AS`)
Especifica siempre los nombres exactos de las columnas que necesitas. Puedes renombrarlas temporalmente en el resultado usando **`AS`**:

```sql
SELECT 
    ProductoID AS ID,
    Nombre AS Producto,
    Precio,
    Stock,
    Precio * Stock AS ValorInventario -- Columna calculada al vuelo
FROM Ventas.Productos;
```

::: warning ¿Por qué evitar `SELECT *` en producción?
1. **Rendimiento:** Obliga a SQL Server a leer columnas pesadas innecesarias y rompe índices optimizados (*Key Lookups*).
2. **Estabilidad:** Si agregas o reordenas columnas con `ALTER TABLE`, las consultas que dependen de la posición de columnas fallarán.
3. **Seguridad:** Evita exponer por accidente campos sensibles (como contraseñas encriptadas o tokens) hacia tu aplicación.

*Úsalo únicamente para exploración rápida en SSMS acompañado de `TOP`: `SELECT TOP (10) * FROM Ventas.Productos;`*
:::

### B) Eliminar filas duplicadas con `DISTINCT`
Devuelve únicamente los valores únicos de una o varias columnas:

```sql
-- Lista de clientes únicos que han realizado al menos un pedido
SELECT DISTINCT ClienteID
FROM Pedidos;

-- Combinación única de Cliente y Fecha
SELECT DISTINCT ClienteID, CAST(FechaPedido AS DATE) AS Fecha
FROM Pedidos;
```

### C) Filtrar registros con `WHERE` y operadores lógicos
La cláusula `WHERE` evalúa cada fila y devuelve solo aquellas donde la condición sea verdadera:

| Operador | Significado | Ejemplo |
| :--- | :--- | :--- |
| **`=`** | Igual a | `Activo = 1` |
| **`<>` o `!=`** | Diferente de | `Estado <> 'Cancelado'` |
| **`>`, `<`** | Mayor que / Menor que | `Precio > 500` |
| **`>=`, `<=`** | Mayor o igual / Menor o igual | `Stock <= 5` |

#### Combinar condiciones (`AND`, `OR`, `NOT`)
* **`AND`:** Se deben cumplir **todas** las condiciones.
* **`OR`:** Basta con que se cumpla **al menos una** condición.
* **`NOT`:** Niega una condición.

```sql
-- Uso de paréntesis para evitar errores de prioridad entre AND y OR
SELECT PedidoID, ClienteID, Total, FechaPedido
FROM Pedidos
WHERE FechaPedido >= '2026-01-01'
  AND (Total >= 1000.00 OR ClienteID = 5);
```

::: danger Cuidado al mezclar `AND` y `OR` sin paréntesis
En SQL Server, **`AND` tiene mayor prioridad que `OR`**. Si escribes `WHERE A = 1 OR B = 2 AND C = 3`, SQL Server lo interpretará como `A = 1 OR (B = 2 AND C = 3)`. Usa siempre paréntesis para dejar clara tu intención.
:::
