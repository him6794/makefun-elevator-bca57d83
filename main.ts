import { writeFileSync, mkdirSync } from 'node:fs';

const LINE =
  "I stopped between floors because the fourth-floor button has been glaring at me all week. Today, I glared back.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');
