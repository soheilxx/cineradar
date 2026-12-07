/** Check the actual HTTP HTML, without browser hydration or DOM repair.
 * Usage: npx tsx scripts/check-seo-head.ts http://127.0.0.1:3000 https://cineradar.tv
 * Optional third argument: a known indexable title path.
 */
const base = new URL(process.argv[2] || 'http://127.0.0.1:3000');
const canonicalOrigin = new URL(process.argv[3] || 'https://cineradar.tv');
const paths = [
  '/de/de/',
  '/de/de/filme/',
  process.argv[4] || '/de/de/serie/lucifer-63174/',
];
const agents = {
  browser:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  googlebot:
    'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
  inspection:
    'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Google-InspectionTool/1.0;)',
};
let failures = 0;
for (const path of paths) {
  for (const [agent, userAgent] of Object.entries(agents)) {
    const started = performance.now();
    try {
      const response = await fetch(new URL(path, base), {
        redirect: 'manual',
        signal: AbortSignal.timeout(30000),
        headers: { 'User-Agent': userAgent },
      });
      const headerMs = Math.round(performance.now() - started);
      const html = await response.text();
      const headEnd = html.indexOf('</head>');
      const head = headEnd >= 0 ? html.slice(0, headEnd) : '';
      const canonical = [
        ...html.matchAll(/<link\b[^>]*\brel="canonical"[^>]*>/g),
      ];
      const robots = head.match(
        /<meta\b[^>]*\bname="robots"[^>]*\bcontent="([^"]*)"/,
      );
      const problems: string[] = [];
      if (response.status !== 200) problems.push(`HTTP ${response.status}`);
      if (canonical.length !== 1 || canonical[0].index >= headEnd)
        problems.push('Expected exactly one canonical inside the initial head');
      if (
        canonical[0]?.[0].match(/\bhref="([^"]*)"/)?.[1] !==
        new URL(path, canonicalOrigin).href
      )
        problems.push('Unexpected canonical URL');
      if (!head.match(/<title>[^<]+<\/title>/))
        problems.push('Missing head title');
      if (!head.match(/<meta\b[^>]*\bname="description"[^>]*\bcontent="[^"]+"/))
        problems.push('Missing head description');
      if (!robots || !/^index(?:,|$)/.test(robots[1]))
        problems.push('Expected indexable robots metadata inside head');
      if (!head.includes('hrefLang=')) problems.push('Missing head hreflang');
      if (problems.length) failures++;
      console.log(
        JSON.stringify({
          path,
          agent,
          status: response.status,
          headerMs,
          totalMs: Math.round(performance.now() - started),
          canonicalInHead:
            canonical.length === 1 && canonical[0].index < headEnd,
          problems,
        }),
      );
    } catch (error) {
      failures++;
      console.log(
        JSON.stringify({
          path,
          agent,
          error: error instanceof Error ? error.message : 'Request failed',
        }),
      );
    }
  }
}
console.log(
  JSON.stringify({
    checks: paths.length * Object.keys(agents).length,
    failures,
  }),
);
if (failures) process.exitCode = 1;

export {};
