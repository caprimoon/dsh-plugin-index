import fs from 'node:fs';

const validatorCandidates = [
  'D:/software/deepseek harness/resources/app/dsh/node_modules/@deepseek-ai/dsh-plugin-market-index/lib/index.js',
  'D:/software/deepseek harness/resources/app.asar/dsh/node_modules/@deepseek-ai/dsh-plugin-market-index/lib/index.js',
];
const validator = validatorCandidates.find((file) => fs.existsSync(file));
if (validator === undefined) throw new Error('validator not found');

const { parseMarketIndex, marketInstallTarget } = await import(`file:///${validator}`);
const raw = JSON.parse(fs.readFileSync('index.json', 'utf8'));
const parsed = parseMarketIndex(raw, 'https://example.com/dsh/index.json');
console.log('VALID: format', parsed.format, '| title', JSON.stringify(parsed.title));
console.log('plugins:', parsed.plugins.length);
for (const plugin of parsed.plugins) {
  const version = plugin.versions[0];
  const target = marketInstallTarget(plugin.name, version);
  console.log(`- ${plugin.name}@${version.version} -> ${target.spec}`);
}
