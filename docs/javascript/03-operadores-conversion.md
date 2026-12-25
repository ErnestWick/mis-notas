# 1.3 Operadores y conversión de tipos

Los operadores permiten realizar cálculos, asignar valores y comparar datos.

## Operadores aritméticos y de asignación

```javascript
const a = 10;
const b = 3;

console.log("Suma:", a + b);           // 13
console.log("Resta:", a - b);          // 7
console.log("Multiplicación:", a * b); // 30
console.log("División:", a / b);       // 3.3333333333333335
console.log("Módulo (residuo):", a % b); // 1 (útil para saber si un número es par/impar)
console.log("Potencia:", a ** b);      // 1000

// Asignación compuesta
let puntos = 100;
puntos += 25; // Equivale a: puntos = puntos + 25 (125)
puntos -= 10; // 115
puntos *= 2;  // 230
```

## Comparación estricta (`===`) vs débil (`==`)

* **`===` y `!==` (Comparación estricta)**: Compara **valor y tipo** sin convertir nada. Úsalo siempre.
* **`==` y `!=` (Comparación débil)**: Convierte tipos automáticamente antes de comparar (*coerción*), provocando resultados inesperados.

```javascript
console.log(5 === "5");  // false (number vs string)
console.log(5 == "5");   // true  (convierte "5" a número)
console.log(0 === false);// false
console.log(0 == false); // true
```

::: warning Regla de oro en comparaciones
Usa siempre `===` y `!==`. Reserva `== null` únicamente si quieres comprobar de una vez si una variable es `null` o `undefined`.
:::

## Conversión explícita de tipos

Cuando recibes datos desde formularios, archivos o argumentos de terminal, suelen llegar como texto (`string`) y debes convertirlos explícitamente:

```javascript
const entradaPrecio = "1680.50";
const entradaCantidad = "3";

const precio = Number(entradaPrecio);       // 1680.5
const cantidad = parseInt(entradaCantidad, 10); // 3 (base decimal 10)
const totalTexto = String(precio * cantidad);   // "5041.5"

console.log("Total numérico:", precio * cantidad); // 5041.5
console.log("Es NaN (Not a Number):", Number.isNaN(Number("abc"))); // true
```

## Ejemplo práctico: Calculadora de total con IVA y envío

```javascript
const subtotal = Number("850.00");
const tasaIva = 0.16;
const costoEnvio = 99;

const iva = subtotal * tasaIva;
const total = subtotal + iva + costoEnvio;

console.log("Subtotal: \$" + subtotal.toFixed(2));
console.log("IVA (16%): \$" + iva.toFixed(2));
console.log("Envío: \$" + costoEnvio.toFixed(2));
console.log("Total a pagar: \$" + total.toFixed(2));

// Salida esperada:
// Subtotal: \$850.00
// IVA (16%): \$136.00
// Envío: \$99.00
// Total a pagar: \$1085.00
```

## Reto práctico
Crea un script que tome una cantidad de segundos (por ejemplo `const totalSegundos = 3725;`) y calcule cuántas **horas**, **minutos** y **segundos restantes** equivale usando división entera (`Math.floor()`) y el operador módulo (`%`).
