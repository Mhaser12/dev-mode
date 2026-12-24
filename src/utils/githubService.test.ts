import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractLanguages,
  filterAndSortRepos,
  isCacheFresh,
  isSafeHttpUrl,
  sanitizeGithubUsername,
  type GithubRepo,
} from './githubService';

const REPOS: GithubRepo[] = [
  {
    id: 1,
    name: 'alpha-ui',
    description: 'Design system components',
    html_url: 'https://github.com/octocat/alpha-ui',
    language: 'TypeScript',
    stargazers_count: 12,
    forks_count: 2,
    updated_at: '2026-06-01T10:00:00Z',
    fork: false,
  },
  {
    id: 2,
    name: 'beta-api',
    description: 'Express REST server',
    html_url: 'https://github.com/octocat/beta-api',
    language: 'JavaScript',
    stargazers_count: 35,
    forks_count: 4,
    updated_at: '2026-10-01T10:00:00Z',
    fork: false,
  },
];

test('sanitizeGithubUsername allows valid handles and blocks injection characters', () => {
  assert.equal(sanitizeGithubUsername('octocat'), 'octocat');
  assert.equal(sanitizeGithubUsername('bad/user?x=1'), '');
  assert.equal(sanitizeGithubUsername(''), '');
});

test('isSafeHttpUrl blocks javascript and data URIs', () => {
  assert.equal(isSafeHttpUrl('https://github.com/octocat'), true);
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpUrl('data:text/html,hi'), false);
});

test('filterAndSortRepos filters language/query and sorts by stars or updated date', () => {
  assert.equal(filterAndSortRepos(REPOS, '', 'TypeScript', 'updated').length, 1);
  assert.equal(filterAndSortRepos(REPOS, 'express', 'All', 'updated')[0].name, 'beta-api');
  assert.equal(filterAndSortRepos(REPOS, '', 'All', 'stars')[0].name, 'beta-api');
  assert.deepEqual(extractLanguages(REPOS), ['All', 'JavaScript', 'TypeScript']);
});

test('isCacheFresh honors TTL window', () => {
  const payload = {
    fetchedAt: 1000,
    username: 'octocat',
    profile: {} as any,
    repos: [],
  };
  assert.equal(isCacheFresh(payload, 5000, 3000), true);
  assert.equal(isCacheFresh(payload, 5000, 7000), false);
});
