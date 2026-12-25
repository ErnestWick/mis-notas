# 1.2 Variables (`let`, `const`) y tipos de datos

En JavaScript moderno se usan **`const`** y **`let`** para declarar variables. Evita `var`, ya que tiene un alcance (*scope*) de función antiguo que genera errores difíciles de rastrear.

## `const` vs `let`

* **`const`**: Para valores que **no se van a reasignar** (úsalo por defecto).
* **`let`**: Para valores que **cambiarán** durante la ejecución (contadores, estados, acumuladores).

```javascript
const PI = 3.14159;
let intentos = 0;

intentos = intentos + 1; // Válido
// PI = 3.14;            // TypeError: Assignment to constant variable.
```

## Tipos de datos primitivos

JavaScript es de tipado dinámico: el tipo pertenece al valor, no a la variable. Puedes inspeccionarlo con `typeof`.

```javascript
const nombre = "Ernesto";          // string (cadena de texto)
const edad = 28;                   // number (enteros y decimales son number)
const activo = true;               // boolean (true o false)
let direccion;                     // undefined (declarada sin valor asignado)
const usuarioSeleccionado = null;  // null (ausencia intencional de valor)
const idUnico = Symbol("id");      // symbol (identificador único)
const numeroGigante = 9007199254740991n; // bigint (enteros muy grandes)

console.log(typeof nombre);   // "string"
console.log(typeof edad);     // "number"
console.log(typeof activo);   // "boolean"
console.log(typeof direccion);// "undefined"
```

::: warning Particularidad histórica de `typeof null`
Al ejecutar `typeof null`, JavaScript devuelve `"object"` debido a un error histórico de la primera versión del lenguaje que se mantiene por retrocompatibilidad. Para comprobar si algo es `null`, usa `valor === null`.
:::

## Ejemplo práctico: Ficha de producto en inventario

```javascript
const sku = "LAP-HP-16";
const modelo = "HP Pavilion Gaming 16";
let stock = 5;
let descuentoAplicado = null;

// Simulamos una venta
stock = stock - 1;
descuentoAplicado = 150.50;

console.log(`Producto: ${modelo} (${sku})`);
console.log(`Unidades disponibles: ${stock}`);
console.log(`Descuento: $${descuentoAplicado} | Tipo:`, typeof descuentoAplicado);

// Salida esperada:
// Producto: HP Pavilion Gaming 16 (LAP-HP-16)
// Unidades disponibles: 4
// Descuento: \$150.5 | Tipo: number
```

## Reto práctico
Declara variables para representar una tarea pendiente (`titulo`, `completada`, `horasEstimadas`, `fechaLimite` inicializada en `null`), cambia `completada` a `true` e imprime cada valor junto con su `typeof`.
