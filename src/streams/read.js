import { createReadStream } from 'fs';
import { pipeline } from 'stream/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const read = async () => {
  const filePath = join(__dirname, 'files', 'fileToRead.txt');

  try {
    await pipeline(
      createReadStream(filePath, { encoding: 'utf8' }),
      process.stdout
    );
  } catch {
    throw new Error('FS operation failed');
  }
};

await read();