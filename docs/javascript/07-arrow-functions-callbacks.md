# 2.2 Expresiones de función y funciones flecha (`Arrow Functions`)

En JavaScript las funciones son **ciudadanos de primera clase**: pueden guardarse en variables, pasarse como argumentos a otras funciones (*callbacks*) y devolverse como resultado.

## Expresiones de función vs *Arrow Functions* (`=>`)

```javascript
// 1. Expresión de función tradicional
const sumar = function (a, b) {
  return a + b;
};

// 2. Arrow function con cuerpo explícito
const restar = (a, b) => {
  return a - b;
};

// 3. Arrow function con retorno implícito (una sola expresión sin llaves)
const multiplicar = (a, b) => a * b;

// 4. Con un solo parámetro los paréntesis son opcionales
const cuadrado = n => n * n;

console.log(multiplicar(4, 5)); // 20
console.log(cuadrado(6));       // 36
```

::: warning Retorno implícito de objetos
Si una *arrow function* devuelve un objeto literal en una sola línea, debes envolverlo entre paréntesis `({ ... })` para que JavaScript no confunda las llaves con el cuerpo de la función:
`const crearUsuario = (nombre) => ({ nombre, activo: true });`
:::

## *Callbacks* (Funciones como argumentos)

Un *callback* es una función que se entrega a otra para que la ejecute en el momento adecuado:

```javascript
function procesarPedido(producto, cantidad, callbackNotificacion) {
  const total = cantidad * 250;
  callbackNotificacion(producto, total);
}

procesarPedido("Teclado Mecánico", 2, (item, monto) => {
  console.log(`Pedido confirmado: ${item} | Total a cobrar: $${monto}`);
});

// Salida esperada:
// Pedido confirmado: Teclado Mecánico | Total a cobrar: $500
```

## Reto práctico
Escribe una función `ejecutarOperacion(a, b, operacion)` donde `operacion` sea un *callback*. Pruébala pasando *arrow functions* para calcular el promedio, el número mayor (`Math.max`) y la potencia.
