import mdx from "@astrojs/mdx";
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import starlightLinksValidator from "starlight-links-validator";

export default defineConfig({
  site: "https://anderscan.github.io",
  base: "/cankode",
  redirects: {
    "/may-i/privacy": "/cankode/pips-adventure/privacy/",
  },
  integrations: [
    starlight({
      plugins: [starlightLinksValidator()],
      title: "cankode",
      favicon: "/favicon.svg",
      description: "Small, private-by-default apps and open-source tools by Anders Olav Candasamy.",
      social: [{ icon: "github", label: "GitHub", href: "https://github.com/AndersCan" }],
      sidebar: [
        {
          label: "Pip's Big Adventure",
          items: [{ label: "Privacy policy", slug: "pips-adventure/privacy" }],
        },
        {
          label: "Lux Aeterna",
          items: [{ label: "Privacy policy", slug: "lux-aeterna/privacy" }],
        },
      ],
    }),
    mdx(),
  ],
});
