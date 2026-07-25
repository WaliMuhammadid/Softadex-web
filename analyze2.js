const fs = require("fs");
const p = "C:/Users/walim/Downloads/Sotadex website/Sotadex website/index.html";
const c = fs.readFileSync(p, "utf8");

const links = c.match(/<a[^>]*href=["'][^"']*["'][^>]*>[\s\S]*?<\/a>/gi);
if (links) {
  console.log("=== NAV LINKS ===");
  links.forEach((l) => {
    const h = l.match(/href=["']([^"']*)["']/);
    const t = l.replace(/<[^>]*>/g, "").trim();
    if (h && (h[1].startsWith("./") || h[1].startsWith("/"))) {
      console.log(h[1] + " | " + t);
    }
  });
}

const footerIdx = c.indexOf("developios-footer-main");
if (footerIdx > 0) {
  console.log("\n=== FOOTER SECTION ===");
  console.log(c.substring(footerIdx, footerIdx + 4000));
}