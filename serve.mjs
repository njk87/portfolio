import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';

const port = Number(process.argv[2] ?? 4173);
const host = '127.0.0.1';

const files = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/style.css', ['style.css', 'text/css; charset=utf-8']],
  ['/viewer.js', ['viewer.js', 'text/javascript; charset=utf-8']],
  ['/readmes.js', ['readmes.js', 'text/javascript; charset=utf-8']],
  ['/assets/vendor/markdown-it.min.js', ['assets/vendor/markdown-it.min.js', 'text/javascript; charset=utf-8']],
  ['/assets/vendor/markdown-it.LICENSE', ['assets/vendor/markdown-it.LICENSE', 'text/plain; charset=utf-8']],
  ['/Nolan_Krukin_Resume_12_17_26.pdf', ['Nolan_Krukin_Resume_12_17_26.pdf', 'application/pdf']],
  ['/assets/arg27-telemetry-technical-report.pdf', ['assets/arg27-telemetry-technical-report.pdf', 'application/pdf']],
  ['/assets/fonts/P052-Roman.otf', ['assets/fonts/P052-Roman.otf', 'font/otf']],
  ['/assets/fonts/P052-Bold.otf', ['assets/fonts/P052-Bold.otf', 'font/otf']],
  ['/assets/fonts/P052-Italic.otf', ['assets/fonts/P052-Italic.otf', 'font/otf']],
  ['/assets/fonts/P052-BoldItalic.otf', ['assets/fonts/P052-BoldItalic.otf', 'font/otf']],
  ['/assets/fonts/LICENSE', ['assets/fonts/LICENSE', 'text/plain; charset=utf-8']],
  ['/assets/fonts/COPYING', ['assets/fonts/COPYING', 'text/plain; charset=utf-8']],
  ['/assets/flame-sense.png', ['assets/flame-sense.png', 'image/png']],
  ['/assets/ground-speed-top-traces.webp', ['assets/ground-speed-top-traces.webp', 'image/webp']],
  ['/assets/ground-speed-bottom-traces.webp', ['assets/ground-speed-bottom-traces.webp', 'image/webp']],
  ['/assets/flyback-top-traces.webp', ['assets/flyback-top-traces.webp', 'image/webp']],
  ['/assets/flyback-bottom-traces.webp', ['assets/flyback-bottom-traces.webp', 'image/webp']],
  ['/assets/ground-speed-copper.glb', ['assets/ground-speed-copper.glb', 'model/gltf-binary']],
  ['/assets/flyback-copper.glb', ['assets/flyback-copper.glb', 'model/gltf-binary']],
  ['/assets/ground-speed.glb', ['assets/ground-speed.glb', 'model/gltf-binary']],
  ['/assets/flyback-project-files.zip', ['assets/flyback-project-files.zip', 'application/zip']],
  ['/projects/Formula%20SAE/CURacingLogoWhiteCropped.png', ['projects/Formula SAE/CURacingLogoWhiteCropped.png', 'image/png']],
  ['/projects/Fulton%20Embedded%20Controls%20Internship/image.png', ['projects/Fulton Embedded Controls Internship/image.png', 'image/png']],
  ['/assets/flyback.glb', ['assets/flyback.glb', 'model/gltf-binary']],
  ['/assets/vendor/model-viewer.min.js', ['assets/vendor/model-viewer.min.js', 'text/javascript; charset=utf-8']],
  ['/assets/vendor/model-viewer.LICENSE', ['assets/vendor/model-viewer.LICENSE', 'text/plain; charset=utf-8']],
]);

const projectFolders = [
  'Formula SAE',
  'Fulton Embedded Controls Internship',
  'Portable Nintendo Wii',
  'Concrete Canoe Project Team',
  'Artwork',
];

for (const folder of projectFolders) {
  const route = `/projects/${encodeURIComponent(folder)}/README.md`;
  files.set(route, [`projects/${folder}/README.md`, 'text/plain; charset=utf-8']);
}

createServer(async (request, response) => {
  const pathname = request.url.split('?')[0];
  const resource = files.get(pathname);

  if (!resource) {
    response.writeHead(404).end('Not found');
    return;
  }

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  const [path, type] = resource;
  const file = new URL(path, import.meta.url);
  let size;
  try {
    ({ size } = await stat(file));
  } catch {
    response.writeHead(404).end('Not found');
    return;
  }

  response.writeHead(200, { 'Content-Type': type, 'Content-Length': size });
  if (request.method === 'HEAD') {
    response.end();
    return;
  }

  createReadStream(file).on('error', () => response.destroy()).pipe(response);
}).listen(port, host, () => {
  console.log(`Portfolio preview at http://${host}:${port}/`);
});
