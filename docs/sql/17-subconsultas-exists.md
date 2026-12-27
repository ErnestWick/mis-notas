# 6.1 Subconsultas y EXISTS

Una **subconsulta** es una consulta `SELECT` anidada dentro de otra consulta (`SELECT`, `FROM` o `WHERE`) para resolver filtros dinámicos sin necesidad de múltiples pasos manuales.

## 1. Subconsultas escalares (devuelven 1 solo valor)

```sql
-- Productos cuyo precio está por encima del promedio general
SELECT Nombre, Precio
FROM Ventas.Productos
WHERE Precio > (SELECT AVG(Precio) FROM Ventas.Productos);
```

## 2. Subconsultas correlacionadas con `EXISTS` y `NOT EXISTS`
A diferencia de `IN`, el operador **`EXISTS`** se detiene en cuanto encuentra la **primera coincidencia** (cortocircuito) y no sufre errores cuando hay valores `NULL`:

```sql
-- Clientes que tienen al menos un pedido mayor a \$2,000
SELECT c.ClienteID, c.Nombre
FROM Clientes c
WHERE EXISTS (
    SELECT 1
    FROM Pedidos p
    WHERE p.ClienteID = c.ClienteID
      AND p.Total > 2000.00
);

-- Clientes que NO tienen ningún pedido registrado
SELECT c.ClienteID, c.Nombre
FROM Clientes c
WHERE NOT EXISTS (
    SELECT 1
    FROM Pedidos p
    WHERE p.ClienteID = c.ClienteID
);
```

::: tip `NOT EXISTS` vs `NOT IN`
Si la subconsulta dentro de un `NOT IN` llega a devolver un solo valor `NULL`, **toda la consulta principal devolverá 0 filas**. Usa siempre **`NOT EXISTS`** para excluir registros de forma segura.
:::
