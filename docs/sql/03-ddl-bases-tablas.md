# 1.3 Creación de Bases de Datos y Tablas (DDL)

El lenguaje de definición de datos (**DDL** — *Data Definition Language*) permite crear, modificar y eliminar estructuras dentro del servidor mediante `CREATE`, `ALTER` y `DROP`.

## 1. Crear y seleccionar una Base de Datos

```sql
-- Crear la base de datos
CREATE DATABASE TiendaDB;
GO

-- Cambiar el contexto de trabajo a la nueva base
USE TiendaDB;
GO
```

## 2. Esquemas (`SCHEMA`) y Creación de Tablas
En SQL Server, las tablas se agrupan dentro de **esquemas** (por defecto `dbo` — *Database Owner*), como carpetas lógicas (`dbo.Clientes`, `ventas.Pedidos`).

```sql
-- Crear un esquema personalizado (opcional)
CREATE SCHEMA Ventas;
GO

-- Crear una tabla bien tipada
CREATE TABLE Ventas.Productos (
    ProductoID INT IDENTITY(1,1) PRIMARY KEY,
    SKU VARCHAR(20) NOT NULL UNIQUE,
    Nombre NVARCHAR(120) NOT NULL,
    Precio DECIMAL(10, 2) NOT NULL CHECK (Precio >= 0),
    Stock INT NOT NULL DEFAULT 0,
    Activo BIT NOT NULL DEFAULT 1,
    FechaCreacion DATETIME2(0) NOT NULL DEFAULT SYSDATETIME()
);
GO
```

## 3. Modificar estructuras existentes (`ALTER TABLE`)
Cuando una tabla ya tiene datos en producción, nunca la borres para cambiar una columna; usa `ALTER TABLE`:

```sql
-- Agregar una nueva columna
ALTER TABLE Ventas.Productos
ADD Descripcion NVARCHAR(500) NULL;

-- Modificar el tamaño o tipo de una columna existente
ALTER TABLE Ventas.Productos
ALTER COLUMN Nombre NVARCHAR(200) NOT NULL;

-- Eliminar una columna que ya no se usa
ALTER TABLE Ventas.Productos
DROP COLUMN Descripcion;
```

## 4. Eliminar tablas o bases de datos (`DROP` vs `TRUNCATE`)

```sql
-- Vaciar todos los registros rápidamente reiniciando el contador IDENTITY
TRUNCATE TABLE Ventas.Productos;

-- Eliminar por completo la tabla (estructura + datos)
DROP TABLE IF EXISTS Ventas.Productos;
```

::: danger Precaución con `DROP` y `TRUNCATE`
Ambos comandos son inmediatos y no piden confirmación. Usar `IF EXISTS` evita errores si ejecutas un script de despliegue más de una vez.
:::
