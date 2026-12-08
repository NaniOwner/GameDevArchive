import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync } from "node:fs";

const pages = JSON.parse(readFileSync(new URL("./pages.config.json", import.meta.url), "utf8"));
const { site, base } = pages;
if (site && (!/^https:\/\/[^/]+\/?$/.test(site) || !/^\/(?:[\w.-]+\/?)?$/.test(base))) {
  throw new Error("pages.config.json에 HTTPS origin과 '/' 또는 '/저장소' 경로를 입력하세요.");
}

export default defineConfig({
  site: site || undefined,
  base: base || "/",
  output: "static",
  trailingSlash: "always",
  integrations: [mdx()],
  vite: { plugins: [tailwindcss()] },
  markdown: { syntaxHighlight: { type: "shiki", excludeLangs: ["math", "mermaid"] }, shikiConfig: { themes: { light: "github-light", dark: "github-dark" } } },
});
