# 10.3 Respaldos, Mantenimiento y DBCC

Un buen arquitecto o DBA no solo diseña consultas rápidas; garantiza que los datos puedan recuperarse ante cualquier desastre y mantiene saludables los índices.

## 1. Tipos de Respaldo (`BACKUP DATABASE`)

```sql
-- 1. Respaldo Completo (Full Backup)
BACKUP DATABASE TiendaDB
TO DISK = N'C:\Backups\TiendaDB_Full.bak'
WITH COMPRESSION, STATS = 10;

-- 2. Respaldo Diferencial (Solo cambios desde el último Full Backup)
BACKUP DATABASE TiendaDB
TO DISK = N'C:\Backups\TiendaDB_Diff.bak'
WITH DIFFERENTIAL, COMPRESSION, STATS = 10;

-- 3. Respaldo del Log de Transacciones (Permite recuperar al minuto exacto)
BACKUP LOG TiendaDB
TO DISK = N'C:\Backups\TiendaDB_Log.trn'
WITH COMPRESSION;
```

## 2. Restaurar una Base de Datos (`RESTORE DATABASE`)

```sql
RESTORE DATABASE TiendaDB_Pruebas
FROM DISK = N'C:\Backups\TiendaDB_Full.bak'
WITH 
    MOVE 'TiendaDB' TO 'C:\Data\TiendaDB_Pruebas.mdf',
    MOVE 'TiendaDB_log' TO 'C:\Data\TiendaDB_Pruebas.ldf',
    RECOVERY, STATS = 10;
```

## 3. Mantenimiento de Índices y Salud de la Base (`DBCC`)

```sql
-- Verificar integridad física y lógica de toda la base de datos
DBCC CHECKDB ('TiendaDB') WITH NO_INFOMSGS;

-- Reorganizar índice (fragmentación moderada: 5% a 30% - operación en línea)
ALTER INDEX IX_Pedidos_ClienteID_Include ON dbo.Pedidos REORGANIZE;

-- Reconstruir índice (fragmentación alta: > 30% - recrea el árbol limpio)
ALTER INDEX ALL ON dbo.Pedidos REBUILD WITH (ONLINE = ON);

-- Actualizar estadísticas para que el optimizador elija buenos planes de ejecución
UPDATE STATISTICS dbo.Pedidos;
```
