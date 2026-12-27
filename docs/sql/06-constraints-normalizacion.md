# 2.3 Constraints y Normalización

Las restricciones (**Constraints**) protegen la calidad de tus datos directamente en el motor, sin depender únicamente de validaciones en el frontend o backend.

## 1. Restricciones esenciales en T-SQL

```sql
CREATE TABLE Empleados (
    EmpleadoID INT IDENTITY(1,1) PRIMARY KEY,
    CURP CHAR(18) NOT NULL CONSTRAINT UQ_Empleados_CURP UNIQUE,
    Nombre NVARCHAR(100) NOT NULL,
    Edad TINYINT NOT NULL CONSTRAINT CK_Empleados_Edad CHECK (Edad >= 18),
    Salario DECIMAL(10,2) NOT NULL CONSTRAINT CK_Empleados_Salario CHECK (Salario > 0),
    Departamento VARCHAR(50) NOT NULL CONSTRAINT DF_Empleados_Depto DEFAULT 'General'
);
```

* **`NOT NULL`:** Obliga a que el campo siempre tenga un valor.
* **`UNIQUE`:** Impide valores duplicados en toda la tabla (a diferencia de `PRIMARY KEY`, permite un valor `NULL`).
* **`CHECK`:** Valida una regla lógica antes de guardar (`Edad >= 18`).
* **`DEFAULT`:** Asigna un valor automático si no se especifica al insertar.

## 2. Normalización de Bases de Datos (1FN, 2FN, 3FN)
Normalizar es organizar las tablas para eliminar datos repetidos y evitar anomalías al actualizar o borrar:

1. **Primera Forma Normal (1FN):** Cada celda contiene un solo valor atómico (sin listas separadas por comas como `'rojo, azul, verde'` en una misma columna) y existe una llave primaria.
2. **Segunda Forma Normal (2FN):** Cumple 1FN y todas las columnas no clave dependen de **toda** la llave primaria completa (aplica cuando hay llaves primarias compuestas).
3. **Tercera Forma Normal (3FN):** Cumple 2FN y ninguna columna no clave depende de otra columna no clave (por ejemplo, guardar `Ciudad` y `CodigoPostal` repetidos en `Pedidos` en lugar de tenerlos en `Clientes` o `Direcciones`).

## 3. Relaciones Muchos a Muchos (`N:M`)
Cuando un **Producto** puede tener muchas **Etiquetas** y una **Etiqueta** pertenece a muchos **Productos**, se crea una **tabla intermedia (pivote)** con llave primaria compuesta:

```sql
CREATE TABLE ProductoEtiquetas (
    ProductoID INT NOT NULL REFERENCES Ventas.Productos(ProductoID),
    EtiquetaID INT NOT NULL REFERENCES Etiquetas(EtiquetaID),
    CONSTRAINT PK_ProductoEtiquetas PRIMARY KEY (ProductoID, EtiquetaID)
);
```
