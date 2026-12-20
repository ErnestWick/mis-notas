import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/mis-notas/',
  title: "Mis Notas",
  description: "Guías y cursos técnicos paso a paso",
  themeConfig: {
    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Comandos Linux', link: '/linux/01-navegacion' }
    ],
    sidebar: {
      '/linux/': [
        {
          text: '1. Fundamentos de Terminal',
          items: [
            { text: '1.1 Navegación básica', link: '/linux/01-navegacion' },
            { text: '1.2 Comandos de archivos y directorios', link: '/linux/02-archivos-y-directorios' },
            { text: '1.3 lectura y visualizacion', link: '/linux/03-lectura-y-visualizacion' },
          ]
        }
      ]
    }
  }
})
