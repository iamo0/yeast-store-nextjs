// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: "" },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap' },
        { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css', crossorigin: "anonymous", referrerpolicy: "no-referrer" },
      ],
    },
  },
  compatibilityDate: '2025-07-15',
  css: [
    '~/assets/css/global.css',
  ],
  devtools: { enabled: true },
  modules: ['@nuxt/image'],
})
