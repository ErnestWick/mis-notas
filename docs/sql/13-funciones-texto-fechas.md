# 4.3 Funciones de Texto, Fechas y Conversión

Dominar las funciones nativas de T-SQL evita tener que procesar cadenas y fechas en el código de tu aplicación.

## 1. Funciones de Texto esenciales

```sql
SELECT 
    UPPER(TRIM('  hola mundo  ')) AS LimpioMayus,
    LEFT('ABC-12345', 3) AS Prefijo,
    SUBSTRING('ABC-12345', 5, 5) AS Numero,
    REPLACE('2026/12/27', '/', '-') AS FechaGuion,
    CONCAT(N'Cliente #', 42, N' - Activo') AS Etiqueta;

-- STRING_AGG: Concatena valores de múltiples filas en una sola cadena (SQL Server 2017+)
SELECT 
    ClienteID,
    STRING_AGG(CAST(PedidoID AS VARCHAR(10)), ', ') AS ListaPedidos
FROM Pedidos
GROUP BY ClienteID;
```

## 2. Manejo de Fechas (`DATEADD`, `DATEDIFF`, `EOMONTH`)

```sql
SELECT 
    SYSDATETIME() AS AhoraMismo,
    DATEADD(DAY, 30, GETDATE()) AS Vencimiento30Dias,
    DATEDIFF(DAY, '2026-01-01', GETDATE()) AS DiasTranscurridosAnio,
    EOMONTH(GETDATE()) AS UltimoDiaDelMes,
    YEAR(GETDATE()) AS Anio,
    MONTH(GETDATE()) AS Mes;
```

## 3. Conversión de tipos (`CAST`, `CONVERT`, `TRY_CAST`)

```sql
-- CAST (Estándar SQL)
SELECT CAST(Precio AS VARCHAR(20)) AS PrecioTexto FROM Ventas.Productos;

-- TRY_CAST / TRY_CONVERT: Devuelve NULL en lugar de lanzar error si el dato viene corrupto
SELECT TRY_CAST('12345' AS INT) AS Valido;     -- Devuelve 12345
SELECT TRY_CAST('ABC' AS INT) AS Invalido;     -- Devuelve NULL sin romper la consulta
```

::: tip `TRY_CAST` al importar datos sucios
Cuando importes archivos Excel o CSV a tablas temporales, usa siempre **`TRY_CAST`** o **`TRY_CONVERT`** para validar fechas y números sin que una sola fila mal escrita aborte toda la carga.
:::
