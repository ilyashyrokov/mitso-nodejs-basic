import { createReadStream, createWriteStream } from 'fs';
import { createGzip } from 'zlib';
import { pipeline } from 'stream/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compress = async () => {
  const sourcePath = join(__dirname, 'files', 'fileToCompress.txt');
  const destinationPath = join(__dirname, 'files', 'archive.gz');

  try {
    await pipeline(
      createReadStream(sourcePath),
      createGzip(),
      createWriteStream(destinationPath)
    );
  } catch {
    throw new Error('FS operation failed');
  }
};

await compress();