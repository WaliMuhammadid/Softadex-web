const fs = require("fs");
const p = "C:/Users/walim/Downloads/Sotadex website/Sotadex website/index.html";
const c = fs.readFileSync(p, "utf8");

const start = c.indexOf("developios---header-wrapper");
if (start > 0) {
  console.log(c.substring(start, start + 5000));
}
