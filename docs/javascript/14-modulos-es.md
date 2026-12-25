# 4.2 Módulos ES (`import` / `export`)

Dividir el código en archivos independientes facilita el mantenimiento y la reutilización. En Node.js, agrega `"type": "module"` en tu `package.json` o usa la extensión `.mjs`.

## Exportar e importar funciones y constantes

```javascript
// Archivo: matematicas.js
export const IVA = 0.16;

export function sumar(a, b) {
  return a + b;
}

// Exportación por defecto (solo una por archivo)
export default function calcularConIva(monto) {
  return monto * (1 + IVA);
}
```

```javascript
// Archivo: app.js
import calcularConIva, { IVA, sumar } from "./matematicas.js";

console.log("Tasa IVA:", IVA);
console.log("Suma:", sumar(10, 20));
console.log("Total con IVA:", calcularConIva(100));
```

::: tip Rutas relativas obligatorias
Al importar archivos locales en ES Modules siempre incluye la extensión `.js` (ejemplo: `"./utilidades.js"`).
:::

## Reto práctico
Crea un módulo `formateador.js` que exporte dos funciones (`aMayusculas` y `capitalizar`) e impórtalas en un archivo `index.js` para probarlas.
