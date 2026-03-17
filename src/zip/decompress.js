import { createReadStream, createWriteStream } from 'fs';
import { createGunzip } from 'zlib';
import { pipeline } from 'stream/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const decompress = async () => {
  const sourcePath = join(__dirname, 'files', 'archive.gz');
  const destinationPath = join(__dirname, 'files', 'fileToCompress.txt');

  try {
    await pipeline(
      createReadStream(sourcePath),
      createGunzip(),
      createWriteStream(destinationPath)
    );
  } catch {
    throw new Error('FS operation failed');
  }
};

await decompress();