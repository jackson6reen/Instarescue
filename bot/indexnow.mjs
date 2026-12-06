// Notifies Bing (and other IndexNow engines: Yandex, Seznam, Naver) about new or changed URLs.
// Usage: node bot/indexnow.mjs [url ...]   (no args = every URL in sitemap.xml)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const KEY = "861d360c891a11c4ac715110589f03cc";
const HOST = "thegraydome.com";
let urls = process.argv.slice(2);
if (!urls.length) urls = [...fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8").matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log("IndexNow:", res.status, urls.length, "URLs");
