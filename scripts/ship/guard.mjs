import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ASSETS, BUILT_CONFIG, fail, LIVE_DOMAIN, LIVE_WORKER, OUTPUT, rel, ROOT, sha256, SOURCE_CONFIG, WORKER } from './lib.mjs';
import { NOINDEX_META } from './smoke.mjs';

// The one domain that may ever be attached, and only under --production. docs/site-plan.md Phase 6.
const LIVE_DOMAINS = JSON.stringify([LIVE_DOMAIN]);

const isPlain = (value) => value !== null && typeof value === 'object' && !Array.isArray(value) && typeof value.then !== 'function';

function* strings(value, trail = []) {
  if (typeof value === 'string') yield [trail, value];
  else if (value !== null && typeof value === 'object') for (const [key, child] of Object.entries(value)) yield* strings(child, [...trail, key]);
}

/** Shared by the source file and the built file, so neither can hold what the other can't. */
function checkWorker(worker, label, production) {
  if (worker.name !== WORKER) {
    fail(`${label} names the Worker "${worker.name}". Only "${WORKER}" may ship.`);
  }
  const domains = worker.domains ?? [];
  const live = production && JSON.stringify(domains) === LIVE_DOMAINS;
  // Off only once the live domain is what serves the site: otherwise the Worker would answer nowhere.
  if (worker.workersDev !== true && !(live && worker.workersDev === false)) {
    fail(`${label} has workersDev ${JSON.stringify(worker.workersDev)}. It may be off only under --production, with the live domain attached.`);
  }
  if (!live && JSON.stringify(domains) !== '[]') {
    fail(`${label} holds a domain: ${JSON.stringify(domains)}. Only ${LIVE_DOMAIN}, alone and under --production, may be there.`);
  }
  // A "fetch" trigger is a route. A schedule is the one kind that takes no traffic from anywhere.
  const route = (worker.triggers ?? []).find((trigger) => trigger?.type !== 'scheduled');
  if (route) fail(`${label} holds a route or another trigger: ${JSON.stringify(route)}. No routes.`);
  for (const [trail, value] of strings(worker)) {
    if (live && trail[0] === 'domains') continue;
    if (value.toLowerCase().includes(LIVE_DOMAIN)) {
      fail(`${label} mentions ${LIVE_DOMAIN} at ${trail.join('.')}. Nothing but the domain itself may point at the live site.`);
    }
    if (value === LIVE_WORKER) {
      fail(`${label} refers to the live Worker "${LIVE_WORKER}" at ${trail.join('.')}.`);
    }
  }
}

/** cloudflare.config.ts as the build loads it, so its comments may name the live site. Returns the Worker's part. */
export async function checkSourceConfig(root = ROOT, production = false) {
  const file = path.join(root, SOURCE_CONFIG);
  if (!fs.existsSync(file)) {
    fail(`${SOURCE_CONFIG} is missing. Without it the build names the Worker after the package or folder.`);
  }
  let config;
  try {
    // The hash makes a second look read the file again, not Node's memory of it.
    config = (await import(`${pathToFileURL(file).href}?${sha256(fs.readFileSync(file))}`)).default;
  } catch (error) {
    fail(`${SOURCE_CONFIG} doesn't load: ${String(error?.message ?? error).split('\n')[0]}`);
  }
  // A function can answer with another name or domain for each mode, and this check would see only one of them.
  if (!isPlain(config) || !isPlain(config.worker)) {
    fail(`${SOURCE_CONFIG} must export one plain object with a plain "worker" object, never a function or a promise.`);
  }
  checkWorker(config.worker, SOURCE_CONFIG, production);
  return config.worker;
}

function readBuilt(root, file) {
  try {
    const value = JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
    if (isPlain(value)) return value;
  } catch (error) {
    if (error.code === 'ENOENT') fail(`${file} is missing. The build must produce one.`);
  }
  return fail(`${file} isn't a JSON object.`);
}

const only = (root, dir, names) => {
  const extra = fs.readdirSync(path.join(root, dir)).filter((name) => !names.includes(name));
  if (extra.length > 0) fail(`${dir} also holds ${extra.join(', ')}. Only the one checked Worker may be in the build.`);
};

/** What `cf deploy --prebuilt` uploads: the Build Output, with one Worker in it and nothing beside it. */
export function checkBuiltConfig(root = ROOT, production = false) {
  const context = readBuilt(root, `${OUTPUT}/config.json`).buildContext;
  if (context?.isPreview !== false || context.mode !== 'production') fail(`${OUTPUT}/config.json says ${JSON.stringify(context)}, not a production build.`);
  const config = readBuilt(root, BUILT_CONFIG);
  only(root, path.dirname(OUTPUT), [path.basename(OUTPUT)]);
  only(root, OUTPUT, ['config.json', 'workers']);
  only(root, `${OUTPUT}/workers`, ['default']);
  checkWorker(config, `Built config ${BUILT_CONFIG}`, production);
  return { file: BUILT_CONFIG, name: config.name, domains: config.domains ?? [] };
}

/** The other direction, for --production: a noindex left on an indexable page would take it out of Google. */
export function checkIndexable(htmlFiles, root = ROOT) {
  const headers = fs.readFileSync(path.join(root, ASSETS, '_headers'), 'utf8');
  if (/X-Robots-Tag/i.test(headers)) fail('_headers still has X-Robots-Tag on a production build. It would take the site out of Google.');
  const allowed = new Set(['dictionary/search.html', 'analytics-choice.html']);
  for (const file of htmlFiles) {
    const name = path.relative(path.join(root, ASSETS), file);
    const hasMeta = NOINDEX_META.test(fs.readFileSync(file, 'utf8'));
    if (hasMeta !== allowed.has(name)) fail(`${rel(file)} ${hasMeta ? 'has a noindex meta on a production build' : 'should be noindex, and is not'}.`);
  }
}

/** Task 1.3's rule, already true: noindex by meta on every page and by header on every path. */
export function checkNoindex(htmlFiles, root = ROOT) {
  const headers = path.join(root, ASSETS, '_headers');
  const text = fs.existsSync(headers) ? fs.readFileSync(headers, 'utf8') : '';
  if (!/^\/\*[ \t\r]*\n(?:[ \t].*\n)*?[ \t]+X-Robots-Tag:\s*noindex/im.test(text)) {
    fail('_headers has no "X-Robots-Tag: noindex" on /*. A preview must not be indexed.');
  }
  for (const file of htmlFiles) {
    if (!NOINDEX_META.test(fs.readFileSync(file, 'utf8'))) {
      fail(`${rel(file)} has no noindex meta. A preview must not be indexed.`);
    }
  }
}
