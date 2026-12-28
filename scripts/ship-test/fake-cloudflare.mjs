// A stand-in for the few Cloudflare API answers `cf deploy` and a rollback need, on this machine only. Started by scripts/test-ship-e2e.mjs.
// Prints its port, then writes every request it gets to cloudflare-api.log. An address it doesn't know is a 404, so a cf that asks for more fails the test.
import fs from 'node:fs';
import http from 'node:http';

const VERSION = process.argv[2];
const SCRIPT = '/accounts/fake/workers/scripts/openarabic-site';
const ANSWERS = {
  [`GET ${SCRIPT}/deployments`]: { deployments: [] },
  'GET /accounts/fake/workers/services/openarabic-site': { default_environment: { environment: 'production', script: { tag: 'tag', tags: [], last_deployed_from: 'cf_cli' } } },
  [`GET ${SCRIPT}/settings`]: {},
  'GET /accounts/fake/workers/workers/openarabic-site': { id: 'id', name: 'openarabic-site', subdomain: { enabled: false, previews_enabled: false }, references: { domains: [] } },
  // No buckets: every asset is already there, so none is sent.
  [`POST ${SCRIPT}/assets-upload-session`]: { jwt: 'a.b.c', buckets: [] },
  [`POST ${SCRIPT}/versions`]: { id: VERSION, startup_time_ms: 1, metadata: {}, resources: { script: { etag: 'e' }, bindings: [] } },
  [`POST ${SCRIPT}/subdomain`]: { enabled: false, previews_enabled: false },
  [`POST ${SCRIPT}/domains/changeset`]: { added: [], removed: [], updated: [], conflicting: [] },
  [`PATCH ${SCRIPT}/script-settings`]: {},
  [`PUT ${SCRIPT}/domains/records`]: [],
};

const server = http.createServer((request, response) => {
  const chunks = [];
  request.on('data', (chunk) => chunks.push(chunk));
  request.on('end', () => {
    const body = Buffer.concat(chunks).toString('utf8');
    const name = `${request.method} ${request.url.split('?')[0]}`;
    fs.appendFileSync('cloudflare-api.log', `${JSON.stringify({ name, body })}\n`);
    // Cloudflare answers a new deployment with that deployment.
    const result = name === `POST ${SCRIPT}/deployments` ? { id: 'id', ...JSON.parse(body) } : ANSWERS[name];
    response.writeHead(result ? 200 : 404, { 'content-type': 'application/json' });
    response.end(JSON.stringify(result ? { success: true, errors: [], messages: [], result } : { success: false, errors: [{ code: 404, message: `No stand-in answer for ${name}` }], messages: [], result: null }));
  });
});
server.listen(0, '127.0.0.1', () => console.log(server.address().port));
