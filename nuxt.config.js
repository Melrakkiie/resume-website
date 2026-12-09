export default {
  // Pre-render the page at build time (nuxt generate) so that link previews
  // and crawlers get the content instead of "Loading...": https://go.nuxtjs.dev/ssr-mode
  ssr: true,

  // Target: https://go.nuxtjs.dev/config-target
  target: "static",
  router: {
    base: "/",
  },
  static: {
    prefix: false,
  },

  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    title: "Aurore Langelier",
    htmlAttrs: {
      lang: "en",
    },
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        hid: "description",
        name: "description",
        content:
          "Aurore Langelier, freelance software engineer based in Nantes, France: backend (Go, Node.js, Python) and full-stack development, on site or remote.",
      },
      { hid: "og:title", property: "og:title", content: "Aurore Langelier, Software Engineer" },
      {
        hid: "og:description",
        property: "og:description",
        content:
          "Freelance software engineer based in Nantes, France: backend (Go, Node.js, Python) and full-stack development, on site or remote.",
      },
      { hid: "og:type", property: "og:type", content: "website" },
      { hid: "og:url", property: "og:url", content: "https://me.alangelier.com/" },
      { hid: "og:image", property: "og:image", content: "https://me.alangelier.com/og-image.png" },
      { hid: "og:image:width", property: "og:image:width", content: "1200" },
      { hid: "og:image:height", property: "og:image:height", content: "627" },
      { name: "format-detection", content: "telephone=no" },
    ],
    link: [
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      // Loaded here rather than with @import in the page: once the page is
      // pre-rendered, all styles are merged into one block and the @import is lost
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css?family=Oswald|Roboto:400,700&display=swap",
      },
    ],
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: [],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/bootstrap
    "bootstrap-vue/nuxt",
  ],

  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {},
};
