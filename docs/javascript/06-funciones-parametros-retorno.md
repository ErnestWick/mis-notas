# 2.1 Declaración de funciones, parámetros y retorno

Una función encapsula un bloque de lógica reutilizable que recibe datos de entrada (**parámetros**), los procesa y devuelve un resultado (**`return`**).

## Sintaxis básica y parámetros por defecto

```javascript
// Función declarada con parámetro por defecto (tasa = 0.16)
function calcularTotal(subtotal, tasaIva = 0.16) {
  const impuesto = subtotal * tasaIva;
  return subtotal + impuesto;
}

console.log(calcularTotal(1000));       // 1160 (usa 0.16 por defecto)
console.log(calcularTotal(1000, 0.08)); // 1080 (sobrescribe el valor por defecto)
```

::: tip Retorno temprano (*Early Return*)
Cuando una función valida datos, es buena práctica salir lo antes posible usando `return` si algo no cumple las condiciones. Así evitas bloques `if / else` profundamente anidados.
:::

## Ejemplo práctico: Validador de contraseñas seguras

```javascript
function validarPassword(password) {
  if (typeof password !== "string") {
    return "Error: La contraseña debe ser texto.";
  }
  if (password.length < 8) {
    return "Débil: Debe tener al menos 8 caracteres.";
  }
  if (password === "12345678" || password === "password") {
    return "Insegura: No uses contraseñas comunes.";
  }
  return "Válida: Contraseña aceptada.";
}

console.log(validarPassword("abc"));         // Débil: Debe tener al menos 8 caracteres.
console.log(validarPassword("12345678"));    // Insegura: No uses contraseñas comunes.
console.log(validarPassword("Ubuntu2026!")); // Válida: Contraseña aceptada.
```

## Reto práctico
Crea una función `convertirTemperatura(valor, unidadDestino = "F")` que convierta grados Celsius a Fahrenheit (`(valor * 9/5) + 32`) si `unidadDestino` es `"F"`, o de Fahrenheit a Celsius (`(valor - 32) * 5/9`) si es `"C"`.
