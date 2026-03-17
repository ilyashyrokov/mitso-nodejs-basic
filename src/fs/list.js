import { readdir } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const list = async () => {
  const folderPath = join(__dirname, 'files');

  try {
    const files = await readdir(folderPath);
    console.log(files);
  } catch {
    throw new Error('FS operation failed');
  }
};

await list();