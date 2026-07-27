import { readFileSync } from 'node:fs';

const packageJson = JSON.parse(readFileSync('package.json', 'utf8'));
const packageLock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
const tauriConfig = JSON.parse(
  readFileSync('src-tauri/tauri.conf.json', 'utf8')
);
const cargoToml = readFileSync('src-tauri/Cargo.toml', 'utf8');
const cargoLock = readFileSync('src-tauri/Cargo.lock', 'utf8');

const cargoVersion = cargoToml.match(/^version = "([^"]+)"/m)?.[1];
const cargoLockVersion = cargoLock.match(
  /name = "app"\nversion = "([^"]+)"/
)?.[1];

const versions = {
  'package.json': packageJson.version,
  'package-lock.json': packageLock.version,
  'package-lock.json packages[""]': packageLock.packages?.['']?.version,
  'src-tauri/Cargo.toml': cargoVersion,
  'src-tauri/Cargo.lock': cargoLockVersion,
  'src-tauri/tauri.conf.json': tauriConfig.version
};

const missing = Object.entries(versions).filter(([, version]) => !version);
const uniqueVersions = new Set(Object.values(versions));

if (missing.length > 0 || uniqueVersions.size !== 1) {
  console.error('版本不同步，停止建置：');
  for (const [source, version] of Object.entries(versions)) {
    console.error(`- ${source}: ${version ?? '找不到版本'}`);
  }
  process.exit(1);
}

console.log(`版本同步檢查通過：${packageJson.version}`);
