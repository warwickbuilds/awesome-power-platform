# Contribution Guidelines

Please note that this project is released with a
[Contributor Code of Conduct](code-of-conduct.md). By participating in this
project you agree to abide by its terms.

## Add a link to the awesome list

The list lives in [`readme.md`](readme.md). The front page of the site is built
from that file, so it is the only place you need to edit.

- Use this format: `- [Name](https://example.com) - Short description.`
- Put it in the section that fits best, in alphabetical order.
- Search the list first so the same link isn't added twice.
- Only add resources that anyone can open and that are still maintained.
- Say what the resource is, not how good it is. End with a full stop.
- If you add a section, add it to **Contents** too.

## Add a guide, article or note

| Type | Use it for | Folder | Start from |
| --- | --- | --- | --- |
| Guide | How to do something, kept up to date | `docs/guides/` | [`templates/guide.md`](templates/guide.md) |
| Article | A dated post or opinion | `articles/` | [`templates/article.md`](templates/article.md) |
| Note | A quick tip, snippet or gotcha | `docs/notes/` | [`templates/note.md`](templates/note.md) |

Copy the template into the folder and rename it. Article file names start with
the date, such as `2026-12-29-my-article.md`. New pages appear in the site menus
on their own. Put images next to the page that uses them.

## Preview the site

You need Node.js 22 or later.

```
npm ci
npm start
```

Restart `npm start` to see changes to `readme.md`. Run `npm run build` before
opening a pull request, because it fails on broken internal links.

Merging to `main` publishes the site.
