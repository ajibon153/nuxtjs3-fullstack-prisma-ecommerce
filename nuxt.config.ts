// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: "2025-07-15",
    devtools: { enabled: true },
    modules: ["@nuxtjs/tailwindcss", "@pinia/nuxt","@prisma/nuxt"],
    components: [
        {
            path: "~/components",
            pathPrefix: false
        }
    ],
    runtimeConfig: {
        JWT_TOKEN_KEY: process.env.JWT_TOKEN_KEY,  
        REFRESH_TOKEN_KEY: process.env.REFRESH_TOKEN_KEY,
        DATABASE_URL: process.env.DATABASE_URL,
    }
})
