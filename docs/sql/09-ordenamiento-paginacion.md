# 3.3 Ordenamiento y Paginación

Cuando trabajas con miles o millones de filas, ordenar y traer únicamente los registros que necesita tu pantalla o API es clave para el rendimiento.

## 1. Ordenar resultados (`ORDER BY`)

```sql
SELECT Nombre, Precio, Stock
FROM Ventas.Productos
ORDER BY Precio DESC, Nombre ASC;
```

## 2. Limitar filas con `TOP` (Clásico de T-SQL)

```sql
-- Obtener los 5 productos más caros
SELECT TOP (5) Nombre, Precio
FROM Ventas.Productos
ORDER BY Precio DESC;

-- WITH TIES: incluye empates en el último puesto
SELECT TOP (5) WITH TIES Nombre, Precio
FROM Ventas.Productos
ORDER BY Precio DESC;
```

## 3. Paginación moderna (`OFFSET ... FETCH NEXT`)
Es el estándar moderno en SQL Server para paginar resultados en aplicaciones web (requiere obligatoriamente un `ORDER BY`):

```sql
DECLARE @Pagina INT = 2;
DECLARE @TamanoPagina INT = 10;

SELECT ProductoID, Nombre, Precio
FROM Ventas.Productos
ORDER BY ProductoID ASC
OFFSET (@Pagina - 1) * @TamanoPagina ROWS
FETCH NEXT @TamanoPagina ROWS ONLY;
```

::: tip Paginación ultrarrápida en tablas gigantes (*Keyset Pagination*)
Cuando `@Pagina` es muy alto (ej. página 5,000), `OFFSET` tiene que leer y descartar 50,000 filas. En tablas enormes es mucho más rápido filtrar por el último ID visto: `WHERE ProductoID > @UltimoID ORDER BY ProductoID ASC`.
:::
