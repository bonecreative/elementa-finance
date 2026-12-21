/* The repo root is the published site (GitHub Pages, branch root).
   Vite builds from index.src.html and emits index.src.html + assets/;
   this step renames the page to index.html so the root is the site.
   (The source entry is restored afterwards so repeat builds work.) */
import { copyFile, rename, unlink } from 'node:fs/promises';

await rename('index.src.html', 'index.html');
await copyFile('index.html', 'index.src.html');
