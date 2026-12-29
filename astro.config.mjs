import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightSidebarTopics from 'starlight-sidebar-topics';
import starlightLinksValidator from 'starlight-links-validator';
import starlightTags from 'starlight-tags';
import codeblocks from 'starlight-codeblocks';
import mermaid from 'astro-mermaid'


export default defineConfig({
  site: 'https://owar357.github.io',
  base: '/OwarDevWiki',
  integrations: [
    mermaid({
      theme:'dark',
      autoTheme: true,
    }),
    starlight({
      title: 'OwarDev Wiki',
      favicon: '/favicon.png',
      head:[{
        tag: 'link',
        attrs: {
            rel: 'manifest',
            href: '/OwarDevWiki/manifest.webmanifest',
          },
      },{
          tag: 'meta',
          attrs: {
            name: 'theme-color',
            content: '#17181c',
          },
        },
        {
          tag: 'script',
          content: `
            if ('serviceWorker' in navigator) {
              window.addEventListener('load', () => {
                navigator.serviceWorker.register('/OwarDevWiki/sw.js', { scope: '/OwarDevWiki/' });
              });
            }
          `,
        },
    ],
      components: {
        SiteTitle: './src/components/SiteTitle.astro',
      },
      locales: {
        root: { label: 'Español', lang: 'es' },
      },
      customCss: [
        '@fontsource/inter/400.css',
        '@fontsource/inter/600.css',
        '@fontsource/inter/700.css',
        '@fontsource/jetbrains-mono/400.css',
        './src/styles/custom.css',
        './src/styles/docker.css',
        './src/styles/github.css',
      ],
      plugins: [starlightLinksValidator({
      exclude: ['/tags/', '/tags/**'],
      errorOnLocalLinks: false,
      }),
      starlightTags(),
      codeblocks(),
        starlightSidebarTopics([
          {
            label: 'Docker',
            link: `/cursos/docker/primeros-pasos/01-que-es/`,
            icon: 'seti:docker',
            items: [
              {
                label: 'Primeros pasos',
                items: [{ autogenerate: { directory: 'cursos/docker/primeros-pasos' } }],
              },
              {
                label: 'Comandos',
                items: [{ autogenerate: { directory: 'cursos/docker/comandos' } }],
              },
              {
                label: 'Dockerfile y Proyectos',
                items: [{ autogenerate: { directory: 'cursos/docker/dockerfile-y-proyectos' } }],
              },
            ],
          },
          {
            label: 'Git y GitHub',
            link: `/cursos/github/fundamentos/01-introduccion-y-configuracion/`,
            icon: 'github',
            items: [
                {
                label: 'Fundamentos de Git',
                items: [{ autogenerate: { directory: 'cursos/github/fundamentos'} }],
              },
              {
                label: 'Ramas y Conflictos',
                items: [{ autogenerate: { directory: 'cursos/github/ramas-y-trabajo-local' } }],
              },
              {
                label: 'Remotos y Seguridad',
                items: [{ autogenerate: { directory: 'cursos/github/github-remoto-y-seguridad' } }],
              },
              {
                label: 'Colaboración y Projects',
                items: [{ autogenerate: { directory: 'cursos/github/colaboracion-y-proyectos' } }],
              },
              {
                label: 'Docs y Automatización',
                items: [{ autogenerate: { directory: 'cursos/github/documentacion-y-automatizacion' } }],
              },
            ],
          },
        ], { exclude: ['/tags', '/tags/**'] }),
      ],
    }),
  ],
});
