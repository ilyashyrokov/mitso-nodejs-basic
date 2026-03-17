import { createWriteStream } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const write = async () => {
  const filePath = join(__dirname, 'files', 'fileToWrite.txt');
  const writeStream = createWriteStream(filePath, { flags: 'a' });

  process.stdin.on('data', (chunk) => {
    writeStream.write(chunk);
  });

  process.stdin.on('end', () => {
    writeStream.end();
  });

  writeStream.on('error', () => {
    throw new Error('FS operation failed');
  });
};

await write();