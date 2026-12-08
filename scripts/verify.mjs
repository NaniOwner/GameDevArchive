import { readdirSync, readFileSync, statSync } from "node:fs";
import { resolve, sep } from "node:path";

const dist = resolve("dist");
const { base } = JSON.parse(readFileSync("pages.config.json", "utf8"));
const prefix = base.replace(/\/+$/, "");
const origin = "https://site-check.invalid";
const errors = [];
const htmlFiles = readdirSync(dist, { recursive: true }).filter((path) => path.endsWith(".html"));
const headings = new Map();

function decodeEntities(value) {
  return value.replace(/&(?:amp|quot|apos|lt|gt|#39);/g, (match) => ({
    "&amp;": "&", "&quot;": '"', "&apos;": "'", "&#39;": "'", "&lt;": "<", "&gt;": ">",
  })[match]);
}
function exists(path) {
  try { return statSync(path).isFile(); } catch { return false; }
}
function targetFile(pathname) {
  const local = resolve(dist, "." + pathname);
  if (local !== dist && !local.startsWith(dist + sep)) return null;
  for (const candidate of [local, resolve(local, "index.html")]) {
    if (exists(candidate)) return candidate;
  }
  return null;
}
function idsFor(file) {
  if (!headings.has(file)) {
    const html = readFileSync(file, "utf8");
    headings.set(file, new Set(Array.from(html.matchAll(/\sid="([^"]+)"/g), (match) => decodeEntities(match[1]))));
  }
  return headings.get(file);
}

for (const page of htmlFiles) {
  const html = readFileSync(resolve(dist, page), "utf8");
  const relative = page.replaceAll(sep, "/").replace(/(^|\/)index\.html$/, "$1");
  const current = new URL(prefix + "/" + relative, origin);
  const tags = html.matchAll(/<(?:a|link|img|script|source|video|iframe|audio)\b[^>]*>/gi);
  const urls = Array.from(tags).flatMap(([tag]) => Array.from(tag.matchAll(/\s(?:href|src|poster)="([^"]*)"/g), (match) => match[1]));
  for (const raw of urls) {
    const value = decodeEntities(raw);
    if (!value || value.startsWith("//") || /^[a-z][\w+.-]*:/i.test(value)) continue;
    try {
      const target = new URL(value, current);
      if (prefix && !target.pathname.startsWith(prefix + "/") && target.pathname !== prefix) {
        errors.push(page + " → base 외부 " + value);
        continue;
      }
      const file = targetFile(decodeURIComponent(target.pathname.slice(prefix.length)) || "/");
      if (!file || (target.hash && file.endsWith(".html") && !idsFor(file).has(decodeURIComponent(target.hash.slice(1))))) {
        errors.push(page + " → " + value);
      }
    } catch {
      errors.push(page + " → 잘못된 경로 " + value);
    }
  }
}

for (const required of ["index.html", "projects/index.html", "blog/index.html", "devlog/index.html",
  "wiki/index.html", "resources/index.html", "about/index.html", "search/index.html", "pagefind/pagefind.js"]) {
  if (!exists(resolve(dist, required))) errors.push("빌드 출력 누락 " + required);
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(htmlFiles.length + "개 HTML 페이지의 내부 링크, 앵커, 리소스 및 검색 파일을 확인했습니다.");
}
