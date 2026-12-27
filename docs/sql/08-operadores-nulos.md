# 3.2 Operadores y Manejo Profesional de NULL

En SQL, **`NULL`** no significa cero (`0`) ni texto vacío (`''`); significa **ausencia de valor o valor desconocido**.

## 1. Operadores `IN`, `BETWEEN` y `LIKE`

```sql
-- IN: Filtrar contra una lista de valores
SELECT * FROM Ventas.Productos
WHERE ProductoID IN (1, 5, 12, 20);

-- BETWEEN: Rango inclusivo (incluye ambos extremos)
SELECT * FROM Pedidos
WHERE Total BETWEEN 100.00 AND 500.00;

-- LIKE: Búsqueda por patrones (% = cualquier texto, _ = un solo carácter)
SELECT * FROM Clientes
WHERE Nombre LIKE N'Ana%';
```

## 2. Reglas de oro para manejar `NULL`
Cualquier comparación con `=` o `!=` contra `NULL` devuelve *Unknown* (falso en un `WHERE`). Usa siempre `IS NULL` o `IS NOT NULL`:

```sql
-- ❌ INCORRECTO: nunca devolverá filas
SELECT * FROM Ventas.Productos WHERE Descripcion = NULL;

-- ✅ CORRECTO
SELECT * FROM Ventas.Productos WHERE Descripcion IS NULL;
SELECT * FROM Ventas.Productos WHERE Descripcion IS NOT NULL;
```

## 3. Reemplazar nulos al consultar (`ISNULL` y `COALESCE`)

```sql
-- ISNULL(expresion, valor_reemplazo): específico de T-SQL (2 argumentos)
SELECT Nombre, ISNULL(Descripcion, N'Sin descripción') AS Descripcion
FROM Ventas.Productos;

-- COALESCE(v1, v2, v3...): estándar SQL, devuelve el primer valor no nulo
SELECT Nombre, COALESCE(TelefonoMovil, TelefonoCasa, 'Sin teléfono') AS Contacto
FROM Clientes;
```
