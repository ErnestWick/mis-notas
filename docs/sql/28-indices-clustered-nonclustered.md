# 10.1 Índices Clustered, Non-Clustered e INCLUDE

Un **índice** es una estructura de árbol equilibrado (**B-Tree**) que permite a SQL Server encontrar una fila entre millones en milisegundos sin tener que leer toda la tabla de principio a fin.

## 1. Índice `CLUSTERED` vs `NONCLUSTERED`

| Tipo de Índice | ¿Cuántos por tabla? | ¿Cómo funciona? |
| :--- | :--- | :--- |
| **`CLUSTERED`** | **Máximo 1** (normalmente lo crea la `PRIMARY KEY`) | Ordena físicamente las páginas de datos de la tabla en disco según esa columna. La hoja del árbol *es* la fila completa. |
| **`NONCLUSTERED`** | Hasta **999** por tabla | Estructura separada (como el índice al final de un libro) que guarda las columnas indexadas + un puntero hacia la llave del índice *Clustered*. |

## 2. Covering Indexes (`INCLUDE`) — Evitar el *Key Lookup*
Si una consulta busca por `ClienteID`, pero también pide `FechaPedido` y `Total` en el `SELECT`, SQL Server tendría que saltar del índice hacia la tabla principal por cada fila (*Key Lookup*). Agregar esas columnas en **`INCLUDE`** resuelve toda la consulta directo desde el índice:

```sql
CREATE NONCLUSTERED INDEX IX_Pedidos_ClienteID_Include
ON dbo.Pedidos (ClienteID)
INCLUDE (FechaPedido, Total);
```

## 3. Índices Filtrados (*Filtered Indexes*)
Ideales para tablas enormes donde solo consultas frecuentemente una pequeña fracción de filas (por ejemplo, pedidos pendientes o registros activos):

```sql
CREATE NONCLUSTERED INDEX IX_Productos_SoloActivos
ON Ventas.Productos (Nombre, Precio)
WHERE Activo = 1;
```

::: warning El costo oculto de los índices
Cada índice acelera las lecturas (`SELECT`), pero **hace un poco más lentas las escrituras** (`INSERT`, `UPDATE`, `DELETE`) porque SQL Server debe actualizar todos los árboles afectados. No indexes cada columna por costumbre; indexa basándote en tus consultas reales.
:::
