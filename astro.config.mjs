// @ts-check
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import { sidebar } from "./src/config/sidebar";

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      favicon: "./public/favicon.png",
      title: "Gocoder",
      logo: {
        src: "./src/assets/logo-gocoder.png",
        alt: "Gocoder Logo",
      },
      defaultLocale: "root",
      locales: {
        root: {
          label: "Español",
          lang: "es",
        },
        en: {
          label: "English",
          lang: "en",
        },
      },
      customCss: ["./src/styles/custom.css"],
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/withastro/starlight",
        },
        {
          icon: "youtube",
          label: "YouTube",
          href: "https://www.youtube.com/@roelcode",
        },
        {
          icon: "tiktok",
          label: "TikTok",
          href: "https://www.tiktok.com/@roelcode",
        },
      ],
      sidebar: sidebar,
    }),
  ],
});
