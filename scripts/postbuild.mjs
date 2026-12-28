// Runs after `next build`. Files in out/_next/static have a content hash in their
// names, so browsers can cache them for a year; this .htaccess tells Apache to say so.
import { existsSync, writeFileSync } from "node:fs";

const dir = "out/_next/static";
if (existsSync(dir)) {
  writeFileSync(
    `${dir}/.htaccess`,
    `<IfModule mod_headers.c>\n  Header set Cache-Control "public, max-age=31536000, immutable"\n</IfModule>\n`
  );
  console.log("postbuild: wrote", `${dir}/.htaccess`);
}
