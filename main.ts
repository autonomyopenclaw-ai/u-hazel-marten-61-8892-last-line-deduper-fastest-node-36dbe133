import * as fs from 'node:fs';
import * as path from 'node:path';

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

  const names = fs.readdirSync(inputDir);
  for (const name of names) {
    if (!name.endsWith('.in')) continue;
    const id = name.slice(0, -3);
    const inputPath = path.join(inputDir, name);
    const outputPath = path.join(outputDir, id + '.out');

    const buf = fs.readFileSync(inputPath);
    const text = buf.toString('utf8');
    const lines = text.split('\n');
    // The file ends with LF, so the last element after split is ''.
    if (lines.length > 0 && lines[lines.length - 1] === '') lines.pop();

    const seen = new Set<string>();
    const kept: string[] = [];
    let k = 0;
    // Walk backwards: keep the last occurrence of each distinct line
    for (let i = lines.length - 1; i >= 0; i--) {
      const line = lines[i];
      if (!seen.has(line)) {
        seen.add(line);
        kept[k++] = line;
      }
    }
    // kept[0..k) contains lines in reverse order of last occurrence;
    // reverse to get the order of their last places, then join once
    kept.length = k;
    kept.reverse();
    const out = kept.length > 0 ? kept.join('\n') + '\n' : '';
    fs.writeFileSync(outputPath, out, { mode: 0o644 });
    fs.chmodSync(outputPath, 0o644);
  }
}

main();