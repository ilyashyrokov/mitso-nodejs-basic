import { access, cp } from 'fs/promises';
import { constants } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const copy = async () => {
  const sourcePath = join(__dirname, 'files');
  const destinationPath = join(__dirname, 'files_copy');

  try {
    await access(sourcePath, constants.F_OK);

    let destinationExists = true;
    try {
      await access(destinationPath, constants.F_OK);
    } catch {
      destinationExists = false;
    }

    if (destinationExists) {
      throw new Error();
    }

    await cp(sourcePath, destinationPath, { recursive: true });
  } catch {
    throw new Error('FS operation failed');
  }
};

await copy();