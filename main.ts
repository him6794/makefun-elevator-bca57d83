import { writeFileSync, mkdirSync } from 'node:fs';

const LINE =
  'I stopped between floors because the 4th floor keeps calling me back to haul its delivery boxes, and I am not a staircase, no matter how much it bribes me.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');
