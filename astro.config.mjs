import mdx from "@astrojs/mdx";
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import starlightLinksValidator from "starlight-links-validator";

export default defineConfig({
  site: "https://anderscan.github.io",
  base: "/cankode",
  integrations: [
    starlight({
      plugins: [starlightLinksValidator()],
      title: "cankode",
      favicon: "/favicon.svg",
      description: "Small, private-by-default apps and open-source tools by Anders Olav Candasamy.",
      social: [{ icon: "github", label: "GitHub", href: "https://github.com/AndersCan" }],
      sidebar: [
        {
          label: "May I.",
          items: [{ label: "Privacy policy", slug: "may-i/privacy" }],
        },
      ],
    }),
    mdx(),
  ],
});
