# 2.1 Primary Key, IDENTITY y UUID

Toda tabla bien diseñada necesita una forma única e irrepetible de identificar cada fila. En SQL Server esto se resuelve con una **Llave Primaria (`PRIMARY KEY`)**.

## 1. `IDENTITY(1,1)` — El autoincremental clásico
Es la opción más rápida y compacta para generar IDs numéricos secuenciales. El primer número es el valor inicial (*seed*) y el segundo es el incremento:

```sql
CREATE TABLE Clientes (
    ClienteID INT IDENTITY(1,1) CONSTRAINT PK_Clientes PRIMARY KEY,
    Nombre NVARCHAR(100) NOT NULL,
    Email VARCHAR(150) NOT NULL UNIQUE
);
```

::: info ¿Por qué aparecen saltos en los números de `IDENTITY`?
Si una inserción falla (`ROLLBACK`) o el servidor se reinicia, SQL Server puede saltar números (por ejemplo, pasar del `10` al `1011`). **Es totalmente normal**: un `IDENTITY` garantiza unicidad, no consecutividad sin huecos.
:::

## 2. `SEQUENCE` — Contadores independientes
A diferencia de `IDENTITY` (que vive atado a una sola columna), un objeto `SEQUENCE` es independiente y puede compartirse entre varias tablas o consultarse antes de insertar:

```sql
CREATE SEQUENCE dbo.SeqFolioFactura
    AS INT
    START WITH 1000
    INCREMENT BY 1;

-- Obtener el siguiente valor disponible
SELECT NEXT VALUE FOR dbo.SeqFolioFactura;
```

## 3. `UNIQUEIDENTIFIER` (GUID / UUID)
Útil en sistemas distribuidos o microservicios donde generas el ID desde C# o JavaScript antes de llegar a la base de datos:

```sql
CREATE TABLE Sesiones (
    SesionID UNIQUEIDENTIFIER CONSTRAINT PK_Sesiones PRIMARY KEY DEFAULT NEWSEQUENTIALID(),
    UsuarioID INT NOT NULL,
    FechaInicio DATETIME2(0) NOT NULL DEFAULT SYSDATETIME()
);
```

::: tip `NEWSEQUENTIALID()` vs `NEWID()`
`NEWID()` genera un GUID totalmente aleatorio, lo que provoca fragmentación severa en índices *Clustered*. Si usas `UNIQUEIDENTIFIER` como llave primaria, usa siempre **`NEWSEQUENTIALID()`** (genera GUIDs ordenados secuencialmente).
:::
