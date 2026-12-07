import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { PGlite } from '@electric-sql/pglite';
import { serveSitemap } from '../seo/sitemap-response';
import { sitemapIndex } from '../seo/sitemap-xml';
import type { Database } from '../data/db';

const saved = { ...process.env };
const origin = 'https://cineradar.test';
const pg = new PGlite();
const database: Database = { query: (sql, params) => pg.query(sql, params) };
const artifact = (section: string, page: number, hash = 'a'.repeat(20)) => ({
  name: `sitemap-${section}-${String(page).padStart(4, '0')}-${hash}.xml`,
  lastmod: '2026-12-07T10:27:37.995Z',
});
const manifest = [
  artifact('movies-de-de', 2),
  artifact('series-de-de', 1),
  artifact('movies-en-us', 1),
  artifact('movies-de-de', 1),
  artifact('calendars-de', 1),
];
const master = sitemapIndex(manifest, origin);
const request = (section?: string, headers?: HeadersInit) =>
  new Request(
    origin +
      '/sitemap.xml' +
      (section === undefined ? '' : `?section=${encodeURIComponent(section)}`),
    { headers },
  );

before(async () => {
  Object.assign(process.env, {
    APP_MODE: 'live',
    DEPLOYMENT_ENV: 'production',
    SITE_URL: origin,
    DATABASE_URL: 'postgres://must-not-connect',
    TMDB_READ_ACCESS_TOKEN: 'test',
    SAA_ACCESS_MODE: 'direct',
    SAA_API_KEY: 'test',
    SESSION_SECRET: 's'.repeat(32),
    ADMIN_KEY: 'a'.repeat(32),
    OPERATOR_NAME: 'Test',
    OPERATOR_ADDRESS: 'Test',
    CONTACT_EMAIL: 'test@example.com',
    LEGAL_APPROVED: 'true',
    LICENSES_CONFIRMED: 'true',
  });
  await pg.exec(`CREATE TABLE seo_sitemap_generations(id text PRIMARY KEY,manifest jsonb,index_xml text,created_at timestamptz);
    CREATE TABLE seo_sitemap_state(id integer PRIMARY KEY,current_generation text);`);
  await pg.query('INSERT INTO seo_sitemap_generations VALUES($1,$2,$3,$4)', [
    'published',
    JSON.stringify(manifest),
    master,
    '2026-12-07T10:27:37.995Z',
  ]);
  await pg.query('INSERT INTO seo_sitemap_generations VALUES($1,$2,$3,$4)', [
    'unpublished',
    JSON.stringify([artifact('movies-de-de', 99)]),
    'must never be served',
    '2026-12-07T11:00:00Z',
  ]);
  await pg.exec("INSERT INTO seo_sitemap_state VALUES(1,'published')");
});
after(async () => {
  for (const key of Object.keys(process.env))
    if (!(key in saved)) delete process.env[key];
  Object.assign(process.env, saved);
  await pg.close();
});

test('Section index contains only its published children and leaves the master unchanged', async () => {
  const response = await serveSitemap(
    request('movies-de-de'),
    undefined,
    database,
  );
  assert.equal(response.status, 200);
  const xml = await response.text();
  assert.equal(
    xml,
    sitemapIndex(
      [artifact('movies-de-de', 1), artifact('movies-de-de', 2)],
      origin,
    ),
  );
  assert.doesNotMatch(xml, /00000099|0099|section=|series|en-us/);
  assert.equal(
    response.headers.get('content-type'),
    'application/xml; charset=utf-8',
  );
  assert.doesNotMatch(response.headers.get('cache-control')!, /immutable/);
  assert.equal(
    await (await serveSitemap(request(), undefined, database)).text(),
    master,
  );
  assert.equal(
    await (
      await serveSitemap(
        new Request(origin + '/sitemap.xml?version=20261207'),
        undefined,
        database,
      )
    ).text(),
    master,
  );
  const calendar = await serveSitemap(
    request('calendars-de'),
    undefined,
    database,
  );
  assert.equal(
    await calendar.text(),
    sitemapIndex([artifact('calendars-de', 1)], origin),
  );
});

test('Invalid and absent sections never return a misleading successful empty index', async () => {
  for (const section of [
    '',
    'movies',
    'movies-de',
    'movies-de-de%',
    '../movies-de-de',
    'movies-zz-zz',
  ]) {
    const response = await serveSitemap(request(section), undefined, database);
    assert.equal(response.status, 404, section);
    assert.equal(response.headers.get('cache-control'), 'no-store');
  }
});

test('Conditional section responses change when the published generation changes', async () => {
  const first = await serveSitemap(
    request('movies-de-de'),
    undefined,
    database,
  );
  const etag = first.headers.get('etag')!;
  const cached = await serveSitemap(
    request('movies-de-de', { 'if-none-match': etag }),
    undefined,
    database,
  );
  assert.equal(cached.status, 304);
  assert.equal(await cached.text(), '');
  await pg.exec(
    "UPDATE seo_sitemap_state SET current_generation='unpublished' WHERE id=1",
  );
  try {
    const changed = await serveSitemap(
      request('movies-de-de', { 'if-none-match': etag }),
      undefined,
      database,
    );
    assert.equal(changed.status, 200);
    assert.notEqual(changed.headers.get('etag'), etag);
    assert.match(await changed.text(), /0099/);
  } finally {
    await pg.exec(
      "UPDATE seo_sitemap_state SET current_generation='published' WHERE id=1",
    );
  }
});
