import * as cheerio from "cheerio";
import fs from "node:fs";
import path from "node:path";

const SRC = path.resolve("../exoticfruits.co.uk");
const OUT = path.resolve(".");

const html = fs.readFileSync(path.join(SRC, "index.html"), "utf8");
const $ = cheerio.load(html, { decodeEntities: false });

const assets = new Set();

function rewriteUrl(u) {
  if (!u) return u;
  if (/^(https?:)?\/\//.test(u) || u.startsWith("data:") || u.startsWith("#") || u.startsWith("mailto:")) return u;
  // strip query hash for local files but keep for cache-busted css/js filenames
  let clean = u.replace(/^\.?\//, "");
  if (clean.startsWith("cdn/")) {
    const target = "/theme/" + clean.slice(4);
    assets.add(JSON.stringify({ from: clean, to: target.replace(/^\//, "") }));
    return target;
  }
  return u;
}

function rewriteInternalLink(href) {
  if (!href) return href;
  if (/^(https?:)?\/\//.test(href) || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return href;
  }
  // strip query/hash suffix for route matching but keep hash for anchors like index.html#
  const [pathPart, ...rest] = href.split("#");
  const suffix = rest.length ? "#" + rest.join("#") : "";
  if (!pathPart.endsWith(".html")) return href;
  let route = "/" + pathPart.replace(/\.html$/, "");
  route = route.replace(/^\/index$/, "/");
  route = route.replace(/\.\d+$/, ""); // strip pagination suffix e.g. .1
  route = route.replace(/@page=\d+$/, "");
  return route + suffix;
}

function rewriteAttrs(root) {
  root.find("[href]").each((_, el) => {
    const raw = $(el).attr("href");
    const rewritten = rewriteInternalLink(raw);
    $(el).attr("href", rewriteUrl(rewritten));
  });
  root.find("[src]").each((_, el) => {
    const v = $(el).attr("src");
    $(el).attr("src", rewriteUrl(v));
  });
  root.find("[data-src]").each((_, el) => {
    const v = $(el).attr("data-src");
    $(el).attr("data-src", rewriteUrl(v));
  });
  root.find("[srcset]").each((_, el) => {
    const v = $(el).attr("srcset");
    if (!v) return;
    const rewritten = v
      .split(",")
      .map((part) => {
        const [u, size] = part.trim().split(/\s+/);
        return [rewriteUrl(u), size].filter(Boolean).join(" ");
      })
      .join(", ");
    $(el).attr("srcset", rewritten);
  });
}

const headStyles = $("head > style")
  .map((_, el) => $(el).html())
  .get()
  .join("\n\n");
fs.writeFileSync(path.join(OUT, "extracted", "head-styles.css"), headStyles);

const header = $("header.site-header").first();
const footer = $("footer.site-footer").first();
const main = $("main.main-content").first();

rewriteAttrs(header);
rewriteAttrs(footer);
rewriteAttrs(main);

fs.mkdirSync(path.join(OUT, "extracted"), { recursive: true });
fs.writeFileSync(path.join(OUT, "extracted", "header.html"), header.html() || "");
fs.writeFileSync(path.join(OUT, "extracted", "footer.html"), footer.html() || "");
fs.writeFileSync(path.join(OUT, "extracted", "main.html"), main.html() || "");

// CSS links (in <head>) pointing to cdn/shop -> collect + rewrite
const cssLinks = [];
$('link[rel="stylesheet"]').each((_, el) => {
  const href = $(el).attr("href");
  if (href && href.startsWith("cdn/")) {
    const to = "theme/" + href.slice(4);
    assets.add(JSON.stringify({ from: href, to }));
    cssLinks.push("/" + to);
  }
});
fs.writeFileSync(path.join(OUT, "extracted", "css-links.json"), JSON.stringify(cssLinks, null, 2));

fs.writeFileSync(
  path.join(OUT, "extracted", "assets.json"),
  JSON.stringify([...assets].map((s) => JSON.parse(s)), null, 2)
);

console.log("header bytes:", (header.html() || "").length);
console.log("footer bytes:", (footer.html() || "").length);
console.log("main bytes:", (main.html() || "").length);
console.log("css links:", cssLinks.length);
console.log("assets to copy:", assets.size);
