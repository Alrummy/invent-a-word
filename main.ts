const fs = require('fs');
const path = require('path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
// The joke: "tabs" means browser tabs, so the doom is self-inflicted clutter you refuse to close.
const text = 'tabxiety (n.) \u2014 the low-grade dread of closing 47 tabs you swore you\'d read.';

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text + '\n', 'utf8');
