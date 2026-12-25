# 2.3 Scope, hoisting y closures (nociones prácticas)

Comprender dónde existen tus variables y cómo recuerdan su entorno te ahorrará muchos errores de referencia.

## *Scope* (Ámbito de variables)

* **Scope Global**: Variables declaradas fuera de cualquier función o bloque; accesibles desde cualquier parte.
* **Scope de Función**: Variables declaradas dentro de una función; solo existen ahí dentro.
* **Scope de Bloque (`let` y `const`)**: Variables declaradas dentro de `{ ... }` (como un `if` o `for`); no escapan hacia afuera.

```javascript
const app = "Mis Notas"; // Global

if (true) {
  const mensajeTemporal = "Solo existo dentro del if";
  console.log(app); // "Mis Notas"
}

// console.log(mensajeTemporal); // ReferenceError: mensajeTemporal is not defined
```

## *Hoisting* (Elevación)

Antes de ejecutar el código, JavaScript registra las declaraciones:
* Las funciones declaradas (`function saludar() {}`) pueden llamarse **antes** de la línea donde están escritas.
* Las variables con `let` y `const` **no** pueden usarse antes de su declaración (arrojan `ReferenceError`).

```javascript
saludar(); // Funciona gracias al hoisting de funciones

function saludar() {
  console.log("Hola desde una función elevada");
}
```

## *Closures* (Clausuras en la práctica)

Un **closure** ocurre cuando una función interna "recuerda" y mantiene acceso a las variables de su función externa, incluso después de que la función externa haya terminado de ejecutarse. Sirve para crear **estado privado**.

```javascript
function crearContador(valorInicial = 0) {
  let cuenta = valorInicial; // Variable privada protegida por el closure

  return {
    incrementar: () => ++cuenta,
    decrementar: () => --cuenta,
    obtenerValor: () => cuenta
  };
}

const contadorVisitas = crearContador(10);
console.log(contadorVisitas.incrementar());  // 11
console.log(contadorVisitas.incrementar());  // 12
console.log(contadorVisitas.decrementar());  // 11
console.log(contadorVisitas.obtenerValor()); // 11
```

## Reto práctico
Crea una función `crearGeneradorId(prefijo)` que use un *closure* con un contador interno empezando en `1`. Cada vez que llames a la función devuelta (por ejemplo `const nuevoTicket = crearGeneradorId("TKT")`), debe devolver `"TKT-1"`, `"TKT-2"`, `"TKT-3"`, etc.
