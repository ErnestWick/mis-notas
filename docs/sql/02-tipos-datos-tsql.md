# 1.2 Tipos de Datos en T-SQL

Elegir el tipo de dato correcto desde el diseño evita desperdiciar memoria, mejora la velocidad de los índices y previene errores de redondeo.

## 1. Números Enteros y Exactos

| Tipo de dato | Rango / Precisión | Uso recomendado |
| :--- | :--- | :--- |
| **`TINYINT`** | `0` a `255` (1 byte) | Estados pequeños, edades, catálogos cortos. |
| **`INT`** | `-2,147 millones` a `+2,147 millones` (4 bytes) | IDs estándar en tablas medianas. |
| **`BIGINT`** | Hasta `9 trillones` (8 bytes) | Tablas transaccionales masivas, logs, auditoría. |
| **`DECIMAL(p, s)`** | Exacto (`p` = dígitos totales, `s` = decimales) | **Dinero, precios y contabilidad** (ej. `DECIMAL(12, 2)`). |
| **`BIT`** | `0`, `1` o `NULL` | Valores booleanos (`Activo`, `Pagado`). |

::: warning Nunca uses `FLOAT` para dinero
`FLOAT` y `REAL` son tipos aproximados de punto flotante. Para importes financieros usa siempre **`DECIMAL(18, 2)`** (o `DECIMAL(18, 4)` para impuestos/tipos de cambio).
:::

## 2. Cadenas de Texto: `VARCHAR` vs `NVARCHAR`

* **`CHAR(n)` / `NCHAR(n)`:** Longitud fija. Si defines `CHAR(10)` y guardas `'ABC'`, rellena con 7 espacios. Ideal para códigos fijos como CURP (`CHAR(18)`), RFC (`VARCHAR(13)`) o códigos ISO (`CHAR(2)`).
* **`VARCHAR(n)`:** Longitud variable (1 byte por carácter). Soporta caracteres latinos básicos según la *Collation*, pero falla con emojis o alfabetos asiáticos.
* **`NVARCHAR(n)`:** Longitud variable en **Unicode** (2 bytes por carácter). Soporta cualquier idioma, acentos y emojis sin corrupción.

::: tip ¿Cuándo usar `MAX`?
Usa `VARCHAR(MAX)` o `NVARCHAR(MAX)` solo para textos largos (descripciones, artículos o cadenas JSON). No abuses de `MAX` en columnas cortas como nombres o correos porque no pueden indexarse directamente.
:::

## 3. Fechas, Horas e Identificadores

| Tipo de dato | Qué almacena | Ejemplo |
| :--- | :--- | :--- |
| **`DATE`** | Solo fecha (3 bytes) | `'2026-12-27'` |
| **`TIME(0)`** | Solo hora sin decimales de segundo | `'14:30:00'` |
| **`DATETIME2(2)`** | Fecha y hora moderna con precisión ajustable (reemplaza al viejo `DATETIME`) | `'2026-12-27 14:30:00.15'` |
| **`DATETIMEOFFSET`** | Fecha, hora y zona horaria (UTC) | `'2026-12-27 14:30:00 -06:00'` |
| **`UNIQUEIDENTIFIER`** | Identificador único global (**GUID / UUID**, 16 bytes) | `'550E8400-E29B-41D4-A716-446655440000'` |
