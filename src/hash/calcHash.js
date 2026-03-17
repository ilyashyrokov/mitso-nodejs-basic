import { readFile } from 'fs/promises';
import { createHash } from 'crypto';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const calculateHash = async () => {
  const filePath = join(__dirname, 'files', 'fileToCalculateHashFor.txt');

  const fileBuffer = await readFile(filePath);
  const hash = createHash('sha256').update(fileBuffer).digest('hex');

  console.log(hash);
};

await calculateHash();