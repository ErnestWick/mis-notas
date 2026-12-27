# 8.3 Usuarios, Roles, Permisos y Prevención de SQL Injection

La seguridad en SQL Server se divide en dos capas: **Autenticación** (quién entra al servidor) y **Autorización** (qué puede hacer dentro de cada base de datos).

## 1. `LOGIN` vs `USER`
* **`LOGIN` (Nivel Servidor):** Vive en `master`. Permite conectarse a la instancia de SQL Server.
* **`USER` (Nivel Base de Datos):** Vive dentro de una base específica (`TiendaDB`) y está mapeado a un `LOGIN`.

```sql
-- 1. Crear Login a nivel servidor
USE master;
CREATE LOGIN AppVentasLogin WITH PASSWORD = N'P@ssw0rd_MuySegura_2026!';

-- 2. Crear Usuario dentro de la base de datos específica
USE TiendaDB;
CREATE USER AppVentasUser FOR LOGIN AppVentasLogin;

-- 3. Asignar permisos granulados (Principio de Mínimo Privilegio)
GRANT SELECT, INSERT, UPDATE ON SCHEMA::Ventas TO AppVentasUser;
DENY DELETE ON SCHEMA::Ventas TO AppVentasUser; -- Prohíbe borrar registros explícitamente
```

## 2. Prevención de Inyección SQL (SQLi)
La **Inyección SQL** ocurre cuando concatenas texto enviado por el usuario directamente dentro de una cadena SQL:

```sql
-- ❌ VULNERABLE (Concatenación directa)
DECLARE @Usuario NVARCHAR(50) = N'admin'' OR 1=1 --';
EXEC('SELECT * FROM Usuarios WHERE Nombre = ''' + @Usuario + '''');

-- ✅ SEGURO (Consultas parametrizadas con sp_executesql)
DECLARE @SQL NVARCHAR(MAX) = N'SELECT * FROM Usuarios WHERE Nombre = @NombreParam';
EXEC sp_executesql 
    @stmt = @SQL, 
    @params = N'@NombreParam NVARCHAR(50)', 
    @NombreParam = @Usuario;
```

::: danger Nunca des el rol `db_owner` o `sysadmin` a tu aplicación web
Si la aplicación sufre una vulnerabilidad, un atacante tendría control total del servidor. Crea un usuario dedicado que solo tenga permisos sobre los esquemas o *Stored Procedures* que realmente necesita.
:::
