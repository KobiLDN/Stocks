/* Market-moving social post & quote tagger (Decision #12, Stocks #40).
 * Loaded by news.html, All/news.html, and every generated group/theme news.html page.
 * Pure client-side classifier — zero extra API calls, no changes to data files or exports.
 *
 * Returns null or { kind: 'post' | 'quote', person: string | null, label: string, reason: string }.
 */
(function (root) {
  'use strict';

  // Explicit references to a social-media post (checked against title + summary).
  const POST_PATTERNS = [
    { re: /\btruth\s+social\b/i, platform: 'Truth Social' },
    { re: /\b(?:tweets?|tweeted|tweeting)\b/i, platform: 'X / Twitter' },
    { re: /\b(?:posted|posts|post|wrote|writes|writing|said|says|shared|shares)\s+on\s+x\b/i, platform: 'X' },
    { re: /\bin\s+(?:an?\s+)?x\s+post\b/i, platform: 'X' },
    { re: /\bon\s+x\s*[:,]/i, platform: 'X' },
    { re: /\bsocial\s+media\s+post(?:s)?\b/i, platform: 'Social post' },
  ];

  // Key market-moving figures. Each entry has a display name, match pattern, and optional
  // exclusion pattern so company names (e.g. "Trump Media") are not treated as the person.
  const FIGURES = [
    { name: 'Trump',      re: /\b(?:donald\s+)?trump\b(?!['’]s\b)/i, exclude: /\btrump\s+(?:media|org|organization|tower|hotel|hotels|golf|coin|university)\b/i },
    { name: 'Musk',       re: /\b(?:elon\s+)?musk\b(?!['’]s\b)/i },
    { name: 'Powell',     re: /\b(?:jerome\s+)?powell\b(?!['’]s\b)|\bfed\s+chair\b/i },
    { name: 'Bessent',    re: /\b(?:scott\s+)?bessent\b(?!['’]s\b)/i },
    { name: 'Lutnick',    re: /\b(?:howard\s+)?lutnick\b(?!['’]s\b)/i },
    { name: 'Altman',     re: /\b(?:sam\s+)?altman\b(?!['’]s\b)/i },
    { name: 'Huang',      re: /\bjensen\s+huang\b(?!['’]s\b)/i },
    { name: 'Dimon',      re: /\b(?:jamie\s+)?dimon\b(?!['’]s\b)/i },
    { name: 'Ackman',     re: /\b(?:bill\s+)?ackman\b(?!['’]s\b)/i },
    { name: 'Saylor',     re: /\b(?:michael\s+)?saylor\b(?!['’]s\b)/i },
    { name: 'Burry',      re: /\b(?:michael\s+)?burry\b(?!['’]s\b)/i },
    { name: 'Zuckerberg', re: /\b(?:mark\s+)?zuckerberg\b(?!['’]s\b)/i },
  ];

  // Speech, announcement, or policy-threat verbs that indicate a direct remark/statement
  // rather than a biographical or company-performance mention.
  const VERBS = '(?:says|said|warns|warned|threatens|threatened|vows|vowed|pledges|pledged|blasts|blasted|slams|slammed|rips|ripped|touts|touted|urges|urged|calls\\s+for|backs|endorses|endorsed|hints|hinted|signals|signaled|signalled|announces|announced|declares|declared|claims|claimed|promises|promised|tells|told|predicts|predicted|praises|praised|attacks|attacked|criticizes|criticized|criticises|criticised|opens\\s+door\\s+to|pushes|pushing|floats|floated|teases|teased|confirms|confirmed|denies|denied|dismisses|dismissed|weighs|doubles\\s+down|fires\\s+back|hits\\s+back|rails\\s+against)';
  const QUOTE_AFTER_RE = new RegExp('^(?:\\s+[a-z0-9\'’\\-]+){0,3}\\s+' + VERBS + '\\b', 'i');
  const QUOTE_BEFORE_RE = new RegExp('\\b' + VERBS + '(?:\\s+[a-z0-9\'’\\-]+){0,2}\\s+$', 'i');

  function findFigure(text) {
    for (let i = 0; i < FIGURES.length; i++) {
      const f = FIGURES[i];
      if (!f.re.test(text)) continue;
      if (f.exclude && f.exclude.test(text)) {
        const stripped = text.replace(new RegExp(f.exclude.source, 'gi'), ' ');
        if (!f.re.test(stripped)) continue;
      }
      return f.name;
    }
    return null;
  }

  function findQuotedFigure(headline) {
    for (let i = 0; i < FIGURES.length; i++) {
      const f = FIGURES[i];
      const text = f.exclude
        ? headline.replace(new RegExp(f.exclude.source, 'gi'), ' ')
        : headline;
      const re = new RegExp(f.re.source, 'gi');
      let m;
      while ((m = re.exec(text)) !== null) {
        const before = text.slice(Math.max(0, m.index - 40), m.index);
        const after = text.slice(m.index + m[0].length, m.index + m[0].length + 60);
        // Ignore hyphenated modifiers like "Trump-Backed"
        if (after.startsWith('-')) continue;
        if (QUOTE_AFTER_RE.test(after) || QUOTE_BEFORE_RE.test(before)) {
          return f.name;
        }
      }
    }
    return null;
  }

  function tagMarketPost(title, summary) {
    const t = String(title || '').trim();
    const s = String(summary || '').trim();
    if (!t && !s) return null;

    const combined = s ? (t + ' ' + s) : t;

    // 1. Explicit social post reference in headline or summary.
    for (let i = 0; i < POST_PATTERNS.length; i++) {
      const p = POST_PATTERNS[i];
      if (p.re.test(combined)) {
        const person = findFigure(combined);
        return {
          kind: 'post',
          person: person,
          platform: p.platform,
          label: person ? ('POST · ' + person.toUpperCase()) : ('POST · ' + p.platform.toUpperCase()),
          reason: person
            ? ('Quotes a ' + p.platform + ' post involving ' + person)
            : ('Quotes a ' + p.platform + ' post'),
        };
      }
    }

    // 2. Named market-moving figure making a direct statement / threat in the headline.
    if (t) {
      const person = findQuotedFigure(t);
      if (person) {
        return {
          kind: 'quote',
          person: person,
          platform: null,
          label: 'QUOTE · ' + person.toUpperCase(),
          reason: 'Headline quotes a statement or threat by ' + person,
        };
      }
    }

    return null;
  }

  function escAttr(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function postTagBadgeHtml(tag, rootPrefix) {
    if (!tag) return '';
    const cls = tag.kind === 'post' ? 'post-tag-badge post-tag-social' : 'post-tag-badge post-tag-quote';
    const icon = tag.kind === 'post' ? '📣 ' : '💬 ';
    const href = (rootPrefix || '') + 'glossary.html#post-tags';
    return '<a class="' + cls + '" href="' + escAttr(href) + '" title="' + escAttr(tag.reason) + '">' +
      icon + escAttr(tag.label) + '</a>';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { tagMarketPost: tagMarketPost, postTagBadgeHtml: postTagBadgeHtml, FIGURES: FIGURES };
  }
  if (root) {
    root.tagMarketPost = tagMarketPost;
    root.postTagBadgeHtml = postTagBadgeHtml;
  }
})(typeof window !== 'undefined' ? window : null);
