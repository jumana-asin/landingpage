import { createElement, StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";

const projectRoot = dirname(fileURLToPath(import.meta.url));
const server = await createServer({
  configFile: resolve(projectRoot, "vite.config.js"),
  root: projectRoot,
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const { default: App } = await server.ssrLoadModule("/src/App.jsx");
  const appMarkup = renderToString(
    createElement(StrictMode, null, createElement(App)),
  );
  const outputPath = resolve(projectRoot, "dist/index.html");
  const template = await readFile(outputPath, "utf8");
  const rootPlaceholder = '<div id="root"></div>';

  if (!template.includes(rootPlaceholder)) {
    throw new Error(`Could not find the app root placeholder in ${outputPath}.`);
  }

  const prerenderedHtml = template.replace(
    rootPlaceholder,
    `<div id="root">${appMarkup}</div>`,
  );

  await writeFile(outputPath, prerenderedHtml, "utf8");
  console.log("Pre-rendered the BTrained landing page into dist/index.html.");
} finally {
  await server.close();
}
