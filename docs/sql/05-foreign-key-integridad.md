# 2.2 Foreign Key e Integridad Referencial

Una **Llave Foránea (`FOREIGN KEY`)** garantiza que no existan registros huérfanos: impide crear un pedido para un cliente que no existe o borrar un cliente que aún tiene pedidos activos.

## 1. Crear una relación `1:N` (Uno a Muchos)

```sql
CREATE TABLE Pedidos (
    PedidoID INT IDENTITY(1,1) CONSTRAINT PK_Pedidos PRIMARY KEY,
    ClienteID INT NOT NULL,
    FechaPedido DATETIME2(0) NOT NULL DEFAULT SYSDATETIME(),
    Total DECIMAL(12,2) NOT NULL,
    
    CONSTRAINT FK_Pedidos_Clientes 
        FOREIGN KEY (ClienteID) REFERENCES Clientes(ClienteID)
);
```

## 2. Reglas al eliminar o actualizar (`ON DELETE` / `ON UPDATE`)
Define qué debe hacer SQL Server cuando alguien intenta borrar el registro padre (`Clientes`):

| Acción | Comportamiento |
| :--- | :--- |
| **`NO ACTION`** *(Por defecto)* | Bloquea el borrado y lanza error si existen registros hijos asociados. **Es la opción más segura en producción.** |
| **`CASCADE`** | Si borras el pedido padre, borra automáticamente todas sus líneas en `DetallePedidos`. |
| **`SET NULL`** | Pone `NULL` en la llave foránea de los hijos (la columna debe permitir `NULL`). |
| **`SET DEFAULT`** | Asigna el valor `DEFAULT` configurado en la columna hija. |

```sql
CREATE TABLE DetallePedidos (
    DetalleID INT IDENTITY(1,1) PRIMARY KEY,
    PedidoID INT NOT NULL,
    ProductoID INT NOT NULL,
    Cantidad INT NOT NULL,
    PrecioUnitario DECIMAL(10,2) NOT NULL,

    CONSTRAINT FK_Detalle_Pedidos FOREIGN KEY (PedidoID)
        REFERENCES Pedidos(PedidoID) ON DELETE CASCADE
);
```

::: warning Indexa tus Llaves Foráneas
SQL Server **no crea índices automáticamente** sobre las columnas `FOREIGN KEY`. Crea un índice no agrupado sobre ellas para acelerar los `JOIN` y evitar bloqueos al borrar registros padre.
:::
