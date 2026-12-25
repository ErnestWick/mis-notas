# 1.5 Bucles e iteraciones (`for`, `while`, `for...of`)

Los bucles permiten repetir una operación varias veces sin duplicar código.

## Bucle `for` clásico
Úsalo cuando sabes exactamente cuántas veces quieres repetir una acción o necesitas controlar el índice:

```javascript
for (let i = 1; i <= 5; i++) {
  console.log(`Iteración número ${i}`);
}
```

## Bucle `for...of` (Recomendado para recorrer listas/arrays)
Recorre directamente cada elemento de un arreglo o cadena de texto sin preocuparte por los índices:

```javascript
const lenguajes = ["Bash", "JavaScript", "Python", "SQL"];

for (const lenguaje of lenguajes) {
  console.log("Curso disponible:", lenguaje);
}
```

## Bucles `while` y `do...while`
Se ejecutan mientras una condición siga siendo verdadera:

```javascript
let bateria = 25;

while (bateria > 10) {
  console.log(`Batería al ${bateria}% - Funcionando...`);
  bateria -= 5;
}
console.log("Aviso: Conecta el cargador.");
```

## Control de flujo: `break` y `continue`

* **`break`**: Detiene el bucle por completo y sale inmediatamente.
* **`continue`**: Salta la iteración actual y pasa a la siguiente.

```javascript
const numeros = [12, -4, 8, 0, 25, 99];

for (const num of numeros) {
  if (num < 0) {
    continue; // Ignora números negativos
  }
  if (num === 0) {
    console.log("Cero encontrado, deteniendo búsqueda.");
    break; // Termina el bucle
  }
  console.log("Procesando número válido:", num);
}
```

::: warning Cuidado con los bucles infinitos
En un bucle `while`, asegúrate siempre de que la variable evaluada cambie dentro del bloque para que la condición llegue a ser `false`. Si te quedas atrapado en la terminal, detén la ejecución con **`Ctrl + C`**.
:::

## Ejemplo práctico: Filtrado y suma de registros de ventas

```javascript
const ventasDia = [120, 450, 0, 890, -50, 310];
let totalValido = 0;
let ventasExitosas = 0;

for (const monto of ventasDia) {
  if (monto <= 0) {
    continue; // Omitir ventas canceladas o en cero
  }
  totalValido += monto;
  ventasExitosas++;
}

console.log(`Ventas procesadas: ${ventasExitosas}`);
console.log(`Ingreso total del día: $${totalValido}`);

// Salida esperada:
// Ventas procesadas: 4
// Ingreso total del día: \$1770
```

## Reto práctico
Crea un script que recorra los números del `1` al `30` con un bucle `for`: si el número es múltiplo de `3` imprime `"Fizz"`, si es múltiplo de `5` imprime `"Buzz"`, si es múltiplo de ambos imprime `"FizzBuzz"`, y en cualquier otro caso imprime el número.
