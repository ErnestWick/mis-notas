# 4.3 Manejo de errores (`try` / `catch` / `finally`)

Permite capturar fallos en tiempo de ejecución (como un JSON corrupto o una división inválida) sin que toda la aplicación se detenga abruptamente.

## Estructura `try / catch / finally` y `throw`

```javascript
function dividirSeguro(a, b) {
  if (b === 0) {
    throw new Error("No se puede dividir entre cero");
  }
  return a / b;
}

try {
  console.log("Resultado:", dividirSeguro(10, 2));
  console.log("Resultado:", dividirSeguro(10, 0)); // Lanza el error
} catch (error) {
  console.error("Error capturado:", error.message);
} finally {
  console.log("Operación finalizada (se ejecuta siempre).");
}

// Salida esperada:
// Resultado: 5
// Error capturado: No se puede dividir entre cero
// Operación finalizada (se ejecuta siempre).
```

## Reto práctico
Crea una función `parsearConfig(textoJson)` que use `try / catch` para ejecutar `JSON.parse(textoJson)`. Si el JSON es válido devuelve el objeto; si falla, muestra un aviso y devuelve `{ tema: "oscuro" }` por defecto.
