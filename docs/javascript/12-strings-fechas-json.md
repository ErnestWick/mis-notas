# 3.4 Strings modernos (`Template Literals`), Fechas y JSON

Herramientas cotidianas para formatear texto, trabajar con marcas de tiempo e intercambiar datos con APIs.

## *Template Literals* y métodos útiles de `String`

```javascript
const rutaCruda = "  /Linux/01-Navegacion.MD  ";

const rutaLimpia = rutaCruda
  .trim()
  .toLowerCase()
  .replace(".md", "");

console.log(`Ruta normalizada: ${rutaLimpia}`); // "/linux/01-navegacion"
console.log(rutaLimpia.startsWith("/linux"));   // true
console.log(rutaLimpia.includes("navegacion")); // true
```

## Manejo básico de Fechas (`Date`)

```javascript
const ahora = new Date();

console.log("ISO 8601 (logs/BD):", ahora.toISOString());
console.log("Fecha local (México):", ahora.toLocaleDateString("es-MX"));
console.log("Año:", ahora.getFullYear(), "| Mes:", ahora.getMonth() + 1);
```

## JSON (`JSON.stringify` y `JSON.parse`)

```javascript
const proyecto = {
  nombre: "mis-notas",
  version: "1.0.0",
  modulos: ["Linux", "Git", "JavaScript"]
};

const textoJson = JSON.stringify(proyecto, null, 2);
console.log(textoJson);

const objetoRecuperado = JSON.parse(textoJson);
console.log("Primer módulo:", objetoRecuperado.modulos[0]); // "Linux"
```

::: warning Reglas estrictas de JSON
En JSON **todas las claves deben ir entre comillas dobles (`"clave"`)**, no se permiten comas finales (*trailing commas*) ni comentarios.
:::

## Reto práctico
Toma la cadena JSON `const respuestaApi = '{"usuario":"Ernesto","commits":42,"activo":true}';`, conviértela a objeto con `JSON.parse()`, súmale `1` a `commits` y vuelve a convertirla a JSON formateado con 2 espacios de sangría.
