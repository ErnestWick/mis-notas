# 1.1 Arquitectura de SQL Server y SSMS

**SQL Server** es el sistema gestor de bases de datos relacionales (RDBMS) de Microsoft, y su dialecto propio de SQL se llama **T-SQL** (*Transact-SQL*).

## 1. Instancias y Bases de Datos del Sistema
Cuando instalas SQL Server, creas una **instancia** (por ejemplo, `localhost` o `.\SQLEXPRESS`) que administra varias bases de datos independientes. De fábrica incluye 4 bases del sistema que nunca debes borrar:

| Base del Sistema | Función principal |
| :--- | :--- |
| **`master`** | El cerebro de la instancia: guarda configuraciones globales, inicios de sesión (*Logins*) y la ubicación de todas las demás bases. |
| **`model`** | Plantilla base. Todo objeto o configuración que pongas aquí se copiará automáticamente cada vez que crees una base de datos nueva. |
| **`msdb`** | Usada por el **SQL Server Agent** para programar tareas automáticas (*Jobs*), alertas e historial de respaldos. |
| **`tempdb`** | Espacio de trabajo temporal compartido para ordenamientos, tablas temporales (`#Tabla`) y operaciones internas. Se recrea limpia cada vez que reinicias el servicio. |

## 2. Herramientas de trabajo
* **SSMS (*SQL Server Management Studio*):** El entorno oficial más completo para administrar servidores, diseñar tablas, depurar T-SQL y analizar planes de ejecución.
* **Azure Data Studio / VS Code (extensión MSSQL):** Ligeros, multiplataforma (ideales si trabajas desde Ubuntu/Linux) y excelentes para escribir consultas rápidas.

## 3. Primeras consultas de diagnóstico
Abre una nueva ventana de consulta (*New Query*) y ejecuta:

```sql
-- Ver la versión exacta y edición de SQL Server
SELECT @@VERSION AS VersionServidor;

-- Ver el nombre de la instancia actual y la base de datos activa
SELECT 
    @@SERVERNAME AS Servidor,
    DB_NAME() AS BaseDeDatosActual,
    SUSER_SNAME() AS UsuarioConectado;
```

::: tip El separador de lotes `GO`
En SSMS, la palabra **`GO`** no es un comando SQL estándar, sino una instrucción para la herramienta cliente que indica: *"envía todo el bloque anterior al servidor para que se ejecute antes de continuar"*.
:::
