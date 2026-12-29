// Builds the site's front page from readme.md, so the list is only ever edited in one place.
import {readFileSync, writeFileSync} from 'node:fs';

const REPO = 'https://github.com/warwickbuilds/awesome-power-platform/blob/main/';
const root = new URL('../', import.meta.url);

// Relative links work on GitHub, but need to point at site pages (or back to GitHub) here.
function siteLink(target) {
  const [path, hash] = target.split('#');
  const anchor = hash ? `#${hash}` : '';
  const page = path.match(/^(?:docs\/(guides|notes)|(articles))(?:\/(.+?))?(?:\.md)?\/?$/);
  if (page && !(page[2] && page[3])) {
    const name = page[3] && page[3] !== 'index' ? `/${page[3]}` : '';
    return `/${page[1] ?? page[2]}${name}${anchor}`;
  }
  return REPO + path + anchor;
}

const body = readFileSync(new URL('readme.md', root), 'utf8')
  .replace(/\r\n/g, '\n')
  .replace(/^# .*$/m, '# Awesome Power Platform')
  // The site has its own table of contents.
  .replace(/^## Contents\n[\s\S]*?(?=^## )/m, '')
  .replace(/\]\((?![a-z]+:|#|\/)([^)\s]+)\)/gi, (_, target) => `](${siteLink(target)})`);

const frontMatter = `---
title: Awesome Power Platform
description: A curated list of Microsoft Power Platform resources and information
slug: /
---

`;

writeFileSync(new URL('docs/awesome-list.md', root), frontMatter + body);
