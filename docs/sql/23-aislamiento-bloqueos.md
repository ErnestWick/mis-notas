# 8.2 Aislamiento, Bloqueos y Deadlocks

Cuando cientos de usuarios leen y escriben al mismo tiempo, SQL Server usa **bloqueos (*Locks*)** y **niveles de aislamiento** para equilibrar consistencia y velocidad.

## 1. Niveles de Aislamiento principales

| Nivel | ¿Permite lecturas sucias? | ¿Bloquea lectores contra escritores? | Uso típico |
| :--- | :--- | :--- | :--- |
| **`READ UNCOMMITTED`** *(o `WITH (NOLOCK)`)* | Sí (lee datos sin `COMMIT` que pueden revertirse) | No | Reportes aproximados donde no importa leer datos fantasma o duplicados. |
| **`READ COMMITTED`** *(Por defecto)* | No (solo lee datos confirmados) | Sí (un `SELECT` espera a que termine un `UPDATE` activo) | Operación estándar transaccional. |
| **`REPEATABLE READ`** | No | Sí (mantiene bloqueos de lectura hasta el `COMMIT`) | Evita que otra sesión modifique filas que ya leíste en tu transacción. |
| **`SERIALIZABLE`** | No | Bloqueo máximo por rangos | Operaciones críticas de inventario o finanzas estrictas. |
| **`READ_COMMITTED_SNAPSHOT` (RCSI)** | No | **No** (usa versiones de fila en `tempdb`) | **Recomendado en apps web modernas** para eliminar bloqueos entre lecturas y escrituras. |

::: warning El mito de `WITH (NOLOCK)`
Abusar de `WITH (NOLOCK)` en consultas financieras o de inventario puede provocar que leas filas dos veces, omitas filas existentes o leas transacciones que luego hicieron `ROLLBACK`. Úsalo solo en consultas de diagnóstico o reportes no críticos.
:::

## 2. ¿Qué es un *Deadlock* (Interbloqueo) y cómo prevenirlo?
Ocurre cuando la **Sesión A** bloquea la `Tabla1` y espera por la `Tabla2`, mientras al mismo tiempo la **Sesión B** bloquea la `Tabla2` y espera por la `Tabla1`. SQL Server detecta el ciclo, elige una sesión como **víctima** (error `1205`) y revierte su transacción.

**Reglas para evitar Deadlocks:**
1. **Accede siempre a las tablas en el mismo orden** en todos tus *Stored Procedures* (ej. primero `Pedidos`, luego `DetallePedidos`).
2. **Mantén las transacciones lo más cortas posible:** nunca pidas confirmación al usuario ni hagas llamadas HTTP mientras una transacción esté abierta.
3. **Crea índices adecuados** para que los `UPDATE` y `DELETE` bloqueen únicamente las filas exactas y no toda la tabla.
