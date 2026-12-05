'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { tagMarketPost, postTagBadgeHtml } = require('./post-tags.js');

test('tags explicit social media post references', () => {
  const cases = [
    ['Trump blasts Fed in Truth Social post', '', 'post', 'Trump'],
    ['Elon Musk tweets about Starship launch timeline', '', 'post', 'Musk'],
    ['Nvidia CEO responds after Trump posted on X about tariffs', '', 'post', 'Trump'],
    ['Market rattles after viral social media post from billionaire', '', 'post', null],
    ['Tariffs rattle automakers', 'The president wrote on Truth Social that levies start Monday.', 'post', null],
  ];
  for (const [title, summary, kind, person] of cases) {
    const got = tagMarketPost(title, summary);
    assert.ok(got, `expected match for: ${title}`);
    assert.equal(got.kind, kind);
    assert.equal(got.person, person);
  }
});

test('tags direct market-moving quotes and threats in headlines', () => {
  const cases = [
    ["Trump Just Threatened a 'Tremendous Tax' on Data Centers Built Overseas", 'Trump'],
    ['Musk Says Grok Bot Is Great at Finding You the Best Deals', 'Musk'],
    ['Tesla Has 1.7 Million Paid FSD Customers, Musk Says', 'Musk'],
    ['Powell warns inflation fight is not over', 'Powell'],
    ['Saylor Says There Is No Credible Quantum Computer', 'Saylor'],
    ['Jensen Huang says AI chips were smuggled into China', 'Huang'],
  ];
  for (const [title, person] of cases) {
    const got = tagMarketPost(title);
    assert.ok(got, `expected quote match for: ${title}`);
    assert.equal(got.kind, 'quote');
    assert.equal(got.person, person);
  }
});

test('excludes company names, hyphenated modifiers, possessives, and unrelated headlines', () => {
  const negatives = [
    ["Trump Media Is the Real Loser of Bitcoin's Slide Below $50K", ''],
    ['Trump-Backed World Liberty WLFI Crashes 52%', ''],
    ["Musk's Terafab Could Need 100 EUV Machines", ''],
    ["Mark Zuckerberg's Meta Stake Has Lost $52 Billion Since September", ''],
    ['Suspected China spy asked Jensen Huang for Nvidia job, says lawmaker', ''],
    ['Warren Buffett dies at 96: What the greatest investor taught us', ''],
    ['Apple beats Q4 revenue expectations on strong iPhone demand', ''],
    ['', ''],
  ];
  for (const [title, summary] of negatives) {
    const got = tagMarketPost(title, summary);
    assert.equal(got, null, `unexpected match for ${title}: ${JSON.stringify(got)}`);
  }
});

test('renders escaped badge HTML with glossary deep link', () => {
  const tag = tagMarketPost('Trump threatens 25% tariffs on imports');
  assert.equal(tag.label, 'QUOTE · TRUMP');
  const html = postTagBadgeHtml(tag, '../../');
  assert.match(html, /href="\.\.\/\.\.\/glossary\.html#post-tags"/);
  assert.match(html, /post-tag-quote/);
  assert.match(html, /QUOTE · TRUMP/);
});
