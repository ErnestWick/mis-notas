# 6.4 Recetario de proyectos y retos finales

Tres proyectos integradores para practicar todo el curso de JavaScript Moderno en tu terminal de Ubuntu.

## Proyecto 1: Gestor de tareas CLI en Node.js
Crea un script `tareas.js` que guarde tareas en un archivo `tareas.json` usando el módulo nativo `fs/promises`:

```javascript
import { readFile, writeFile } from "node:fs/promises";

const ARCHIVO = "./tareas.json";

async function agregarTarea(titulo) {
  let tareas = [];
  try {
    const contenido = await readFile(ARCHIVO, "utf-8");
    tareas = JSON.parse(contenido);
  } catch {
    // Si el archivo aún no existe, iniciamos con arreglo vacío
  }

  tareas.push({ id: Date.now(), titulo, completada: false });
  await writeFile(ARCHIVO, JSON.stringify(tareas, null, 2));
  console.log(`Tarea guardada: "${titulo}"`);
}

await agregarTarea("Terminar curso de JavaScript en Mis Notas");
```

## Proyecto 2: Monitor de disponibilidad de URLs
Verifica si varios sitios responden correctamente usando `Promise.all` y `fetch`:

```javascript
const sitios = [
  "https://github.io",
  "https://github.com"
];

async function auditarSitios(urls) {
  const checks = urls.map(async (url) => {
    const inicio = performance.now();
    const res = await fetch(url);
    const ms = Math.round(performance.now() - inicio);
    return { url, status: res.status, tiempoMs: ms };
  });

  const resultados = await Promise.all(checks);
  console.table(resultados);
}

auditarSitios(sitios);
```

## Proyecto 3: Buscador de repositorios de GitHub
Consulta la API pública de GitHub para listar tus repositorios ordenados por fecha de actualización:

```javascript
async function listarRepos(usuario) {
  const res = await fetch(`https://github.com{usuario}/repos?sort=updated`);
  if (!res.ok) throw new Error(`Error HTTP ${res.status}`);

  const repos = await res.json();
  repos.slice(0, 5).forEach((repo) => {
    console.log(`- ${repo.name} (${repo.language ?? "Markdown"}) -> ${repo.html_url}`);
  });
}

listarRepos("ErnestWick");
```
