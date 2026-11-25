// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  css: ["~/assets/css/main.css"],

  app: {
    head: {
      title: "Mi sitio",
      meta: [{ name: "description", content: "My amazing site." }],
    },
  },

  modules: [
    "@nuxt/eslint",
    "@nuxt/fonts",
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxt/ui",
    "nuxt-auth-utils",
  ],

  // SPA - Single Page Application
  // ssr: false,
  // nitro: {
  //   preset: "static",
  //   static: true,
  // },

  // Prerendering
  // nitro: {
  //   prerender: {
  //     routes: ["/", "/about", "/products", "/pricing", "/contact"],
  //     ignore: ["/dashboard", "/dashboard/**"],
  //     //Habilitar el crawling para descubrir enlaces automáticamente
  //     crawlLinks: true,
  //   },
  // },
  nitro: {
    prerender: {
      routes: ["/about", "/pricing", "/contact"],
      ignore: ["/dashboard", "/dashboard/**"],
      crawlLinks: false,
    },
  },
});
