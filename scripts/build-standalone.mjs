import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { build } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, '.standalone-dist');
const TARGET_HTML = path.join(ROOT, 'public', 'kidoumi-store.html');

function optimizeImageToDataUrl(filePath) {
  try {
    const buffer = execFileSync(
      'convert',
      [
        filePath,
        '-strip',
        '-resize',
        '860x1150>',
        '-interlace',
        'Plane',
        '-quality',
        '78',
        'jpg:-',
      ],
      { maxBuffer: 20 * 1024 * 1024 },
    );
    return `data:image/jpeg;base64,${buffer.toString('base64')}`;
  } catch {
    const raw = fs.readFileSync(filePath);
    const ext = path.extname(filePath).toLowerCase() === '.png' ? 'png' : 'jpeg';
    return `data:image/${ext};base64,${raw.toString('base64')}`;
  }
}

const inlineImagesPlugin = {
  name: 'inline-optimized-images',
  enforce: 'pre',
  load(id) {
    const cleanId = id.split('?')[0];
    if (/\.(jpe?g|png|webp)$/i.test(cleanId) && cleanId.includes('src/assets/images/')) {
      const dataUrl = optimizeImageToDataUrl(cleanId);
      const kb = Math.round((dataUrl.length * 0.75) / 1024);
      console.log(`  embedded ${path.basename(cleanId)} (~${kb} KB)`);
      return `export default ${JSON.stringify(dataUrl)};`;
    }
    return null;
  },
};

function escapeClosingScript(code) {
  return code.replace(/<\/script/gi, '<\\/script');
}

async function main() {
  console.log('Building complete standalone HTML bundle from React source...');
  fs.rmSync(OUT_DIR, { recursive: true, force: true });

  await build({
    root: ROOT,
    base: './',
    publicDir: false,
    configFile: false,
    plugins: [inlineImagesPlugin, react(), tailwindcss()],
    resolve: {
      alias: {
        '@': ROOT,
      },
    },
    build: {
      outDir: OUT_DIR,
      emptyOutDir: true,
      assetsInlineLimit: 100_000_000,
      cssCodeSplit: false,
      minify: true,
      sourcemap: false,
      rollupOptions: {
        input: path.join(ROOT, 'index.html'),
        output: {
          format: 'iife',
          name: 'KidoumiStoreApp',
          inlineDynamicImports: true,
          entryFileNames: 'assets/app.js',
          assetFileNames: 'assets/[name][extname]',
        },
      },
    },
  });

  const htmlPath = path.join(OUT_DIR, 'index.html');
  let html = fs.readFileSync(htmlPath, 'utf8');

  // Collect and inline CSS files
  const cssRegex = /<link[^>]+rel=["']stylesheet["'][^>]+href=["']([^"']+)["'][^>]*>/gi;
  const cssMatches = [...html.matchAll(cssRegex)];
  for (const match of cssMatches) {
    const href = match[1];
    if (/^https?:\/\//i.test(href)) continue;
    const cssPath = path.join(OUT_DIR, href.replace(/^\.\//, ''));
    if (fs.existsSync(cssPath)) {
      const css = fs.readFileSync(cssPath, 'utf8');
      html = html.replace(match[0], () => `<style>${css}</style>`);
    }
  }

  // Collect and inline JS files
  const jsRegex = /<script[^>]+src=["']([^"']+)["'][^>]*><\/script>/gi;
  const jsMatches = [...html.matchAll(jsRegex)];
  let inlinedJs = '';
  for (const match of jsMatches) {
    const src = match[1];
    if (/^https?:\/\//i.test(src)) continue;
    const jsPath = path.join(OUT_DIR, src.replace(/^\.\//, ''));
    if (fs.existsSync(jsPath)) {
      inlinedJs += fs.readFileSync(jsPath, 'utf8') + '\n';
      html = html.replace(match[0], '');
    }
  }

  // Ensure standalone title & offline-safe font fallback
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    '<title>فروشگاه اینترنتی لباس کودک — کیدومی | طراح: علی گیم</title>',
  );

  // Strip any stray preview/iframe scripts just in case
  html = html.replace(/<script[^>]*_aistudio-iframe\.js[^>]*>[\s\S]*?<\/script>/gi, '');

  // Ensure Vazirmatn CDN font-face fallback is included too (works offline via Tahoma/Segoe UI)
  const fallbackStyle = `<style>
    html, body, input, button, textarea, select {
      font-family: 'Vazirmatn', Tahoma, 'Segoe UI', system-ui, sans-serif;
    }
  </style>`;

  html = html.replace('</head>', () => `${fallbackStyle}\n</head>`);

  // Inject standalone flag and compiled app bundle right before </body>
  const scriptBlock = `<script>window.__KIDOUMI_STANDALONE__ = true;</script>\n<script>${escapeClosingScript(inlinedJs)}</script>`;
  html = html.replace('</body>', () => `${scriptBlock}\n</body>`);

  fs.mkdirSync(path.dirname(TARGET_HTML), { recursive: true });
  fs.writeFileSync(TARGET_HTML, html, 'utf8');
  fs.rmSync(OUT_DIR, { recursive: true, force: true });

  const sizeMb = (fs.statSync(TARGET_HTML).size / (1024 * 1024)).toFixed(2);
  console.log(`Done! Generated ${TARGET_HTML} (${sizeMb} MB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
