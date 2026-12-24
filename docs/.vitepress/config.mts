import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/mis-notas/',
  title: "Mis Notas",
  description: "Guías y cursos técnicos paso a paso",
  themeConfig: {
    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Comandos Linux', link: '/linux/01-navegacion' },
      { text: 'Git y GitHub', link: '/git/01-introduccion-y-arquitectura' }
    ],
    sidebar: {
      '/linux/': [
        {
          text: '1. Fundamentos de Terminal',
          items: [
            { text: '1.1 Navegación básica', link: '/linux/01-navegacion' },
            { text: '1.2 Comandos de archivos y directorios', link: '/linux/02-archivos-y-directorios' },
            { text: '1.3 Lectura y visualización', link: '/linux/03-lectura-y-visualizacion' },
            { text: '1.4 Comodines y productividad', link:'/linux/04-comodines-y-productividad'},
          ]
        },
        {
          text: '2. Gestión de Archivos y Directorios',
          items: [
            { text: '2.1 Jerarquia de carpetas', link: '/linux/05-jerarquia-de-carpetas' },
            { text: '2.2 El superusuario (sudo)', link: '/linux/06-superusuario-sudo' },
            { text: '2.3 Permisos de archivos y directorios', link: '/linux/07-permisos-chmod' },
            { text: '2.4 Propietarios y grupos (chown)', link: '/linux/08-propietarios-y-grupos' },
            { text: '2.5 Enlaces simbólicos y duros (ln)', link: '/linux/09-enlaces-ln' },
          ]
        }
      ],
      '/git/': [
        {
          text: '1. Fundamentos y Primeros Pasos',
          items: [
            { text: '1.1 Introducción a Git y arquitectura', link: '/git/01-introduccion-y-arquitectura' },
            { text: '1.2 Instalación y configuración inicial', link: '/git/02-instalacion-y-configuracion' },

          ]
        }
      ]
    }
  }
})
