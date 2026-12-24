import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMailtoHref, validateContactForm } from './validation';

test('validateContactForm rejects empty or invalid inputs', () => {
  const res = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    projectType: 'Full-Stack Web App',
    message: 'Short',
  });
  assert.equal(res.valid, false);
  assert.ok(res.errors.name);
  assert.ok(res.errors.email);
  assert.ok(res.errors.message);
});

test('validateContactForm accepts valid payload', () => {
  const res = validateContactForm({
    name: 'Jordan Lee',
    email: 'jordan@example.com',
    projectType: 'Full-Stack Web App',
    message: 'Looking to collaborate on a bold new web product.',
  });
  assert.equal(res.valid, true);
  assert.deepEqual(res.errors, {});
});

test('buildMailtoHref encodes subject and recipient', () => {
  const href = buildMailtoHref('hello@devmode.studio', {
    name: 'Jordan',
    email: 'jordan@example.com',
    projectType: 'Brand Website',
    message: 'Let us ship something sharp.',
  });
  assert.ok(href.startsWith('mailto:hello@devmode.studio?subject='));
  assert.match(href, /Jordan/);
});
