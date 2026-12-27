# 10.2 Planes de Ejecución y SARGability

Para optimizar una consulta lenta como un verdadero DBA, necesitas medir cuántas páginas lee del disco y leer su **Plan de Ejecución** en SSMS (`Ctrl + M` para activar el plan real antes de ejecutar).

## 1. Medir lecturas reales en disco (`STATISTICS IO, TIME`)

```sql
SET STATISTICS IO, TIME ON;

SELECT PedidoID, FechaPedido, Total
FROM dbo.Pedidos
WHERE ClienteID = 42;

SET STATISTICS IO, TIME OFF;
```
Fíjate en la pestaña **Messages** en el valor **`logical reads`**: cada lectura lógica es una página de **8 KB** leída en memoria/disco. Optimizar una consulta consiste en reducir ese número al mínimo.

## 2. Operadores clave en el Plan de Ejecución
* **`Index Seek` (Óptimo):** Va directo a las filas exactas usando el árbol del índice.
* **`Index Scan` / `Table Scan` (Alerta en tablas grandes):** Lee toda la tabla o todo el índice de punta a punta.
* **`Key Lookup`:** Tu índice no tenía todas las columnas del `SELECT` y tuvo que ir a buscar el resto a la tabla base (se resuelve con `INCLUDE`).

## 3. Escribir consultas *SARGable* (*Search ARGument ABLE*)
Una consulta es **SARGable** cuando permite a SQL Server aprovechar un índice. Aplicar funciones sobre una columna indexada en el `WHERE` **destruye el uso del índice**:

```sql
-- ❌ NO SARGable (Obliga a un Table/Index Scan completo)
SELECT * FROM dbo.Pedidos
WHERE YEAR(FechaPedido) = 2026;

-- ✅ SARGable (Permite un Index Seek ultrarrápido)
SELECT * FROM dbo.Pedidos
WHERE FechaPedido >= '2026-01-01' 
  AND FechaPedido < '2027-01-01';
```

```sql
-- ❌ NO SARGable (El comodín % al inicio invalida el índice)
SELECT * FROM Clientes WHERE Email LIKE '%@gmail.com';

-- ✅ SARGable (Prefijo conocido)
SELECT * FROM Clientes WHERE Email LIKE 'ana%';
```
