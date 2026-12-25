# 1.4 Condicionales y lógica booleana

Las estructuras condicionales permiten ejecutar distintos bloques de código según se cumplan o no determinadas condiciones.

## Operadores lógicos y valores *Falsy*

* **`&&` (AND)**: Devuelve `true` solo si **ambas** condiciones son verdaderas.
* **`||` (OR)**: Devuelve `true` si **al menos una** condición es verdadera.
* **`!` (NOT)**: Invierte el valor booleano.
* **`??` (Nullish Coalescing)**: Devuelve el valor de la derecha solo si el de la izquierda es `null` o `undefined`.

::: tip Valores Falsy en JavaScript
En un contexto booleano (`if (valor)`), solo existen 6 valores falsos (*falsy*): `false`, `0`, `""` (string vacío), `null`, `undefined` y `NaN`. Todo lo demás (incluido `"0"`, `[]` y `{}`) se evalúa como verdadero (*truthy*).
:::

## `if` / `else if` / `else`

```javascript
const temperaturaCpu = 78;

if (temperaturaCpu >= 90) {
  console.log("PELIGRO: Sobrecalentamiento crítico");
} else if (temperaturaCpu >= 75) {
  console.log("ALERTA: Temperatura elevada, revisa ventilación");
} else {
  console.log("NORMAL: Temperatura estable");
}
```

## Operador ternario (`condición ? siTrue : siFalse`)
Ideal para asignaciones cortas en una sola línea:

```javascript
const edad = 20;
const acceso = edad >= 18 ? "Permitido" : "Denegado";
console.log("Estado de acceso:", acceso); // "Permitido"
```

## Estructura `switch`
Útil cuando comparas una misma variable contra múltiples valores exactos:

```javascript
const comando = "deploy";

switch (comando) {
  case "build":
    console.log("Compilando sitio estático...");
    break;
  case "deploy":
    console.log("Subiendo archivos a GitHub Pages...");
    break;
  case "dev":
    console.log("Iniciando servidor local...");
    break;
  default:
    console.log("Comando no reconocido");
}
```

## Ejemplo práctico: Validación de acceso y rol de usuario

```javascript
const usuarioActivo = true;
const rol = "editor";
const intentosFallidos = 1;
const apodoPersonalizado = null;

const nombreVisible = apodoPersonalizado ?? "Usuario Invitado";

if (!usuarioActivo || intentosFallidos >= 3) {
  console.log(`Acceso bloqueado para ${nombreVisible}.`);
} else if (rol === "admin" || rol === "editor") {
  console.log(`Bienvenido, ${nombreVisible}. Permisos de escritura habilitados.`);
} else {
  console.log(`Bienvenido, ${nombreVisible}. Modo solo lectura.`);
}

// Salida esperada:
// Bienvenido, Usuario Invitado. Permisos de escritura habilitados.
```

## Reto práctico
Escribe un clasificador de códigos de estado HTTP (`const status = 404;`) que imprima `"Éxito"` (200–299), `"Redirección"` (300–399), `"Error del cliente"` (400–499), `"Error del servidor"` (500–599) o `"Código desconocido"`.
