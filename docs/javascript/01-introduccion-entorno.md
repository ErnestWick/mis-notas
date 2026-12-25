# 1.1 Introducción, entorno y estructura del código

JavaScript se ejecuta tanto en el navegador como en el servidor o terminal mediante **Node.js**. En esta guía correremos los ejemplos directamente en la consola de Ubuntu.

## Verificar el entorno en terminal

```bash
# Comprobar la versión instalada de Node.js
node -v

# Ejecutar un archivo JavaScript
node archivo.js
```

## Estructura básica y salida en consola

```javascript
// Comentario de una sola línea: notas rápidas

/*
  Comentario multilínea:
  Útil para explicar bloques complejos o desactivar código temporalmente
*/

console.log("Iniciando aplicación...");
console.info("Estado: OK");
console.warn("Advertencia: modo de prueba activo");
console.error("Error simulado: archivo no encontrado");
```

::: tip Punto y coma (`;`) y modo estricto
Aunque JavaScript inserta puntos y coma automáticamente en muchos casos, escribirlos de forma explícita evita errores sutiles. Además, los módulos modernos (`ES Modules`) activan `'use strict'` por defecto para impedir el uso de variables sin declarar.
:::

## Ejemplo práctico: Diagnóstico rápido del entorno

Guarda este código como `diagnostico.js` y ejecútalo con `node diagnostico.js`:

```javascript
const aplicacion = "Mis Notas CLI";
const version = 1.0;

console.log("=== Resumen del Sistema ===");
console.log("App:", aplicacion);
console.log("Versión:", version);
console.log("Sistema operativo:", process.platform);
console.log("Directorio actual:", process.cwd());

// Salida esperada:
// === Resumen del Sistema ===
// App: Mis Notas CLI
// Versión: 1
// Sistema operativo: linux
// Directorio actual: /home/ernesto/Workspace/mis-notas
```

## Reto práctico
Crea un archivo `presentacion.js` que muestre en consola tres líneas: tu nombre, el nombre del curso y la fecha actual usando `new Date().toLocaleDateString()`.
