import test from 'node:test';
import assert from 'node:assert/strict';

import {
  analyze,
  levenshtein,
  normalizeHomoglyphs,
  parseSubmittedUrl,
  splitHost,
  verdictFor,
} from '../worker/scan.js';

const DAY = 86400000;

function deps(overrides = {}) {
  return {
    resolveAddress: async () => ({ status: 'ok', ip: '104.21.10.20' }),
    lookupRegistration: async () => ({
      status: 'ok',
      createdAt: new Date(Date.now() - 400 * DAY).toISOString(),
      registrar: 'Test Registrar, Inc.',
    }),
    lookupNetwork: async () => ({ status: 'ok', name: 'CLOUDFLARENET', country: 'US' }),
    ...overrides,
  };
}

test('levenshtein counts edits', () => {
  assert.equal(levenshtein('paypal', 'paypal'), 0);
  assert.equal(levenshtein('paypal', 'paypa1'), 1);
  assert.equal(levenshtein('vodafone', 'vodafon'), 1);
  assert.equal(levenshtein('', 'abc'), 3);
});

test('homoglyph normalisation folds digit lookalikes', () => {
  assert.equal(normalizeHomoglyphs('paypa1'), 'paypal');
  assert.equal(normalizeHomoglyphs('v0dafone'), 'vodafone');
});

test('splitHost understands multi label suffixes', () => {
  assert.deepEqual(splitHost('www.paypal.com'), {
    host: 'www.paypal.com', suffix: 'com', registrable: 'paypal.com', label: 'paypal', subdomain: 'www',
  });
  assert.equal(splitHost('login.jumia.com.eg').registrable, 'jumia.com.eg');
  assert.equal(splitHost('login.jumia.com.eg').subdomain, 'login');
  assert.equal(splitHost('shop.example.co.uk').registrable, 'example.co.uk');
});

test('parseSubmittedUrl accepts bare domains and rejects junk', () => {
  assert.equal(parseSubmittedUrl('example.com').url.href, 'https://example.com/');
  assert.equal(parseSubmittedUrl('  https://a.b/c  ').url.hostname, 'a.b');
  assert.equal(parseSubmittedUrl('ftp://example.com').error, 'scheme');
  assert.equal(parseSubmittedUrl('').error, 'empty');
  assert.equal(parseSubmittedUrl('javascript:alert(1)').error, 'scheme');
  assert.equal(parseSubmittedUrl('not a url').error, 'invalid');
});

test('official brand domain scores clean on similarity', async () => {
  const report = await analyze('https://www.paypal.com/signin', deps());
  const typosquat = report.signals.find((s) => s.id === 'typosquat');
  assert.equal(typosquat.points, 0);
  assert.equal(typosquat.status, 'ok');
});

test('brand name inside a different domain is a strong hit', async () => {
  const report = await analyze('https://paypal-secure-login.xyz/verify', deps());
  const typosquat = report.signals.find((s) => s.id === 'typosquat');
  assert.equal(typosquat.points, 30);
  assert.ok(report.score >= 55, `expected a suspicious score, got ${report.score}`);
  assert.equal(report.verdict.key, 'suspicious');
});

test('brand in a subdomain of an unrelated domain is caught', async () => {
  const report = await analyze('https://vodafone.cash-update.top/login', deps());
  const typosquat = report.signals.find((s) => s.id === 'typosquat');
  assert.equal(typosquat.points, 30);
});

test('one character off a known brand is caught', async () => {
  const report = await analyze('https://faceb00k.com/', deps());
  const typosquat = report.signals.find((s) => s.id === 'typosquat');
  assert.ok(typosquat.points >= 24);
});

test('a fresh domain raises the age signal', async () => {
  const report = await analyze('https://new-shop.com/', deps({
    lookupRegistration: async () => ({
      status: 'ok',
      createdAt: new Date(Date.now() - 5 * DAY).toISOString(),
      registrar: 'Cheap Registrar',
    }),
  }));
  const age = report.signals.find((s) => s.id === 'age');
  assert.equal(age.points, 26);
  assert.equal(age.status, 'bad');
  assert.equal(report.verdict.key, 'caution');
});

test('an old domain adds no age points', async () => {
  const report = await analyze('https://example.com/', deps());
  const age = report.signals.find((s) => s.id === 'age');
  assert.equal(age.points, 0);
  assert.equal(report.verdict.key, 'clear');
});

test('missing registry data is reported as unknown, never as safe', async () => {
  const report = await analyze('https://example.eg/', deps({
    lookupRegistration: async () => ({ status: 'unsupported' }),
  }));
  const age = report.signals.find((s) => s.id === 'age');
  assert.equal(age.status, 'unknown');
  assert.equal(age.points, 0);
  assert.equal(report.confidence.partial, true);
  assert.deepEqual(report.confidence.missing, ['عمر الدومين']);
});

test('an unregistered domain that does not resolve is flagged', async () => {
  const report = await analyze('https://ghost-shop-9931.com/', deps({
    resolveAddress: async () => ({ status: 'nxdomain' }),
    lookupRegistration: async () => ({ status: 'not_found' }),
  }));
  const age = report.signals.find((s) => s.id === 'age');
  assert.equal(age.points, 30);
});

test('shorteners are flagged and never expanded', async () => {
  const report = await analyze('https://bit.ly/3xYz', deps());
  const shortener = report.signals.find((s) => s.id === 'shortener');
  assert.equal(shortener.points, 18);
  assert.equal(report.host, 'bit.ly');
});

test('suspicious path words and files add up', async () => {
  const report = await analyze('https://some-site.com/login/verify-account', deps());
  const path = report.signals.find((s) => s.id === 'path');
  assert.ok(path.points >= 8);

  const apk = await analyze('https://some-site.com/app.apk', deps());
  assert.ok(apk.signals.find((s) => s.id === 'path').points >= 12);
});

test('IP address hosts and punycode are caught', async () => {
  const ip = await analyze('http://185.199.108.153/login', deps());
  assert.ok(ip.signals.find((s) => s.id === 'path').points >= 12);

  const puny = await analyze('https://xn--pypal-4ve.com/', deps());
  assert.ok(puny.signals.find((s) => s.id === 'path').points >= 12);
});

test('free hosting is called out, ordinary hosting is not', async () => {
  const free = await analyze('https://something.pages.dev/', deps({
    lookupNetwork: async () => ({ status: 'ok', name: 'CLOUDFLARENET', country: 'US' }),
  }));
  assert.equal(free.signals.find((s) => s.id === 'hosting').points, 12);

  const cheap = await analyze('https://example.com/', deps({
    lookupNetwork: async () => ({ status: 'ok', name: 'DIGITALOCEAN-ASN', country: 'US' }),
  }));
  assert.equal(cheap.signals.find((s) => s.id === 'hosting').points, 6);
});

test('verdict bands are stable', () => {
  assert.equal(verdictFor(0).key, 'clear');
  assert.equal(verdictFor(14).key, 'clear');
  assert.equal(verdictFor(15).key, 'caution');
  assert.equal(verdictFor(37).key, 'caution');
  assert.equal(verdictFor(38).key, 'suspicious');
  assert.equal(verdictFor(69).key, 'suspicious');
  assert.equal(verdictFor(70).key, 'danger');
  assert.equal(verdictFor(100).key, 'danger');
});

test('a full report always carries five weighted signals', async () => {
  const report = await analyze('https://paypal-secure.top/login', deps());
  assert.equal(report.signals.length, 5);
  assert.deepEqual(
    report.signals.map((s) => s.id),
    ['age', 'typosquat', 'hosting', 'shortener', 'path'],
  );
  for (const signal of report.signals) {
    assert.ok(signal.points <= signal.max, `${signal.id} exceeded its weight`);
    assert.ok(signal.headline.length > 0);
  }
  assert.ok(report.score <= 100);
});

test('three letter bank brands match as whole tokens only', async () => {
  const hit = await analyze('https://nbe-egypt.online/login', deps());
  assert.equal(hit.signals.find((s) => s.id === 'typosquat').points, 30);

  const miss = await analyze('https://cibersecurity-blog.com/', deps());
  assert.equal(miss.signals.find((s) => s.id === 'typosquat').points, 0);
});
