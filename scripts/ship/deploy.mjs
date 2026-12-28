import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ASSETS, bin, fail, LIVE_DOMAIN, ROOT, walk, WORKER } from './lib.mjs';

export const VERSION = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const PREVIEW = new RegExp(`^https://${WORKER}\\.[a-z0-9-]+\\.workers\\.dev$`);
const PUBLISHED = path.join(ROOT, '.ship/published');
// Untracked: `published` is committed, and the preview URL stays off anything that could become public.
const PREVIEW_URL = path.join(ROOT, '.ship/preview-url');

const LIVE_ORIGIN = `https://${LIVE_DOMAIN}`;

/** Checked before anything uses it, so a hand-edited record can't put another name or a flag into a cf command. */
export function readPublished() {
  if (!fs.existsSync(PUBLISHED)) return null;
  let record;
  try {
    record = JSON.parse(fs.readFileSync(PUBLISHED, 'utf8'));
  } catch {
    fail(".ship/published isn't valid JSON.");
  }
  if (record.worker !== WORKER) fail(`.ship/published is for "${record.worker}", not ${WORKER}.`);
  for (const entry of [record, record.previous]) {
    if (entry?.workerVersion !== undefined && !VERSION.test(entry.workerVersion)) fail(`.ship/published holds "${entry.workerVersion}", which isn't a Worker version id.`);
  }
  return record;
}

export function writePublished(record) {
  const temporary = `${PUBLISHED}.tmp`;
  fs.writeFileSync(temporary, `${JSON.stringify(record, null, 2)}\n`);
  fs.renameSync(temporary, PUBLISHED);
}

export const readPreviewUrl = () => {
  const url = fs.existsSync(PREVIEW_URL) ? fs.readFileSync(PREVIEW_URL, 'utf8').trim() : '';
  return PREVIEW.test(url) || url === LIVE_ORIGIN ? url : null;
};

export const writePreviewUrl = (url) => fs.writeFileSync(PREVIEW_URL, `${url}\n`);

/** What was built, recorded beside the snapshot hash, so a rebuild from the saved file can be compared. */
export function hashBuild() {
  const client = path.join(ROOT, ASSETS);
  const hash = createHash('sha256');
  for (const file of walk(client).sort()) {
    hash.update(path.relative(client, file)).update(fs.readFileSync(file));
  }
  return hash.digest('hex');
}

/** The last stop before an upload. `--prebuilt` sends the checked files as they are, where a bare `cf deploy` would build again. */
export function uploadCommand(built) {
  console.log(`[worker] ${built.file} names: ${built.name}`);
  if (built.name !== WORKER) fail(`The built config names "${built.name}". Only "${WORKER}" may ship.`);
  return ['deploy', '--prebuilt'];
}

/**
 * Runs `cf deploy` and reads its own record of what it did. cf shares Wrangler's deploy code and still
 * writes that record to the file this variable names, but its docs don't list the variable: `rehearse`
 * proves it works before each upload.
 */
function deploy(command, env = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'openarabic-ship-'));
  const outputFile = path.join(dir, 'cf-output.ndjson');
  try {
    const result = bin('cf', command, { stdio: ['ignore', 'inherit', 'inherit'], env: { ...env, WRANGLER_OUTPUT_FILE_PATH: outputFile } });
    if (result.status !== 0) return { failed: `cf deploy exited with ${result.status ?? result.signal}` };
    const lines = fs.existsSync(outputFile) ? fs.readFileSync(outputFile, 'utf8').trim().split('\n') : [];
    const entry = lines.filter(Boolean).map((line) => JSON.parse(line)).findLast((line) => line.type === 'deploy');
    if (!entry) return { failed: 'cf deploy reported no deployment' };
    return { name: entry.worker_name, version: entry.version_id, targets: entry.targets ?? [] };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

/** The same command with --dry-run, a made-up token and an API address nobody answers on, so it can't upload even if the flag were ignored. */
export function rehearse(command) {
  const plan = deploy([...command, '--dry-run'], { CLOUDFLARE_API_BASE_URL: 'http://127.0.0.1:9', CLOUDFLARE_API_TOKEN: 'rehearsal' });
  if (plan.failed) fail(`The rehearsal failed: ${plan.failed}. An upload couldn't be checked afterwards.`);
  if (plan.name !== WORKER) fail(`cf would deploy "${plan.name}", not ${WORKER}. Look for a variable that overrides the name.`);
}

/** Returns { name, version, targets }. A failure here means nothing can be assumed live, and `published` stays as it was. */
export function upload(command) {
  const deployed = deploy(command);
  if (deployed.name === WORKER && !VERSION.test(deployed.version ?? '')) return { failed: `cf deploy reported version ${JSON.stringify(deployed.version)}, which isn't a version id` };
  return deployed;
}

const LIVE_TARGET = /^(https:\/\/)?openarabic\.io(\/?\*?| \(custom domain\))$/;

/** Where to check a new version. Under --production that is the live domain whenever it is attached; otherwise the one workers.dev URL. Any other target is refused. */
export const previewTarget = (targets, production = false) => {
  const preview = targets.filter((target) => PREVIEW.test(target));
  const live = targets.filter((target) => LIVE_TARGET.test(target));
  if (preview.length + live.length !== targets.length) return null;
  if (production && live.length === 1 && preview.length <= 1) return LIVE_ORIGIN;
  return live.length === 0 && preview.length === 1 ? preview[0] : null;
};

/** The name is this constant, in every caller. Never an argument. cf has no rollback command: sending all traffic to an old version is what Wrangler's did. */
const rollbackCommand = (target, reason) => {
  const body = { strategy: 'percentage', versions: [{ version_id: target.workerVersion, percentage: 100 }], annotations: { 'workers/message': reason } };
  return ['workers', 'deployments', 'create', '--worker', WORKER, '--body', JSON.stringify(body)];
};

/** True only when Cloudflare's answer names that version, alone and at 100%. The answer isn't printed: it holds the account's email. */
export function rollbackTo(target, reason) {
  const result = bin('cf', rollbackCommand(target, reason), { stdio: ['ignore', 'pipe', 'inherit'] });
  if (result.status !== 0) return false;
  try {
    const { versions } = JSON.parse(result.stdout);
    return versions.length === 1 && versions[0].version_id === target.workerVersion && versions[0].percentage === 100;
  } catch {
    return false;
  }
}

export const rollbackCommandText = (target, reason) => `cf ${rollbackCommand(target, reason).map((arg) => (/^[\w-]+$/.test(arg) ? arg : `'${arg}'`)).join(' ')}`;
