import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

export default function (eleventyConfig) {
  // Static files stay in the repo root, unchanged. CNAME must be copied so the custom domain keeps working.
  for (const path of ["styles.css", "images", "robots.txt", "sitemap.xml", "CNAME"]) {
    eleventyConfig.addPassthroughCopy(path);
  }
  // A short code that changes whenever styles.css changes. base.njk adds it to the stylesheet's address, so nobody sees a new page with an old, saved stylesheet.
  eleventyConfig.addGlobalData("cssVersion", () => createHash("sha256").update(readFileSync("styles.css")).digest("hex").slice(0, 8));
  // Nunjucks autoescaping stays on (the Eleventy default). Never turn it off.
}

export const config = {
  dir: { input: "src", output: "_site" },
  templateFormats: ["njk", "md"],
  markdownTemplateEngine: "njk",
};
