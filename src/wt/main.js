import { Worker } from 'worker_threads';
import { cpus } from 'os';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const performCalculations = async () => {
  const cpuCount = cpus().length;
  const workerPath = join(__dirname, 'worker.js');

  const workerPromises = Array.from({ length: cpuCount }, (_, index) => {
    return new Promise((resolve) => {
      const worker = new Worker(workerPath, {
        workerData: 10 + index,
      });

      let isSettled = false;

      worker.on('message', (result) => {
        if (!isSettled) {
          isSettled = true;
          resolve({
            status: 'resolved',
            data: result,
          });
        }
      });

      worker.on('error', () => {
        if (!isSettled) {
          isSettled = true;
          resolve({
            status: 'error',
            data: null,
          });
        }
      });

      worker.on('exit', (code) => {
        if (code !== 0 && !isSettled) {
          isSettled = true;
          resolve({
            status: 'error',
            data: null,
          });
        }
      });
    });
  });

  const results = await Promise.all(workerPromises);
  console.log(results);
};

await performCalculations();