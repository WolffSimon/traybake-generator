# The traybake generator

Endless nostalgia recipe posts, from a block of cream cheese to a casserole the whole church won't stop talking about.

> How old were you when you realised that if you took a block of cream cheese, the last Peperami, a squeeze of French's mustard, and a ladle of mealie pap, you could make a fluff your mother-in-law finally ate?
>
> **I bet you can't name a single dish that is better than this.**
>
> Sponsored · Brought to you by Abkhazia Online, the Abkhaz Internet Service Provider, for Abkhazia.

That is post `1x2y3z`. Every post is assembled at random from a recursive grammar of six imaginary pantries. All posts, people and sponsors are made up.

## Running it

Open `index.html` in a browser. It needs no server and no build step.

To put it on the web with GitHub Pages, push the repository to GitHub, then go to **Settings → Pages**, choose **Deploy from a branch**, and pick `main` and `/ (root)`. The site appears at `https://<your-user>.github.io/<repository>/`.

Each post has a code, which the page keeps in its address as `?p=...`. **Copy link** copies that address, so anyone who opens it sees the same post.

## Command line

The same generator runs in Node 18 or later, with no dependencies.

```
node bin/traybake.js            # one post
node bin/traybake.js -n 5       # five posts
node bin/traybake.js -s 1x2y3z  # the post with code 1x2y3z, as on the page
node bin/traybake.js --json     # the post as JSON
node bin/traybake.js --check    # check the grammar for mistakes
```

`npm link` installs it as a `traybake` command.

## Adding jokes

Everything the generator can say is in `grammar.js`. The engine, the page and the command line never need to change.

- **rules.** Each rule is a list of alternatives, and one is picked at random.
  - A string is printed as it is: `"a tin of sprats"`.
  - An array is a sequence. A piece that names another rule is expanded, and any other piece is printed as it is: `["C_UNIT", " ", "C_ITEM"]`.
  - `{ w: 3, v: ... }` gives an alternative three times the usual chance.
- **lists.** `LIST` builds the ingredients: at least `min` items, at most `max`, adding another with probability `more` each time, joined with commas and a final ", and".
- **post.** The rule that makes each part of a post: the question, the bait line and the sponsor.

Rule names are in capitals so that they can't be confused with text. Two examples:

- To add a sponsor, add a line to `SPONSOR`.
- To make sponsors occasional, add `{ w: 34, v: "" }` to `SPONSOR`. An empty sponsor is not shown, so with the 17 sponsor lines already there, one post in three would carry one.

`MM_TITLE` and `MM_TOPIC` are the same films written two ways, so a new film goes into both. A test checks they stay the same length.

## Tests

```
npm test        # the engine and the grammar
npm run check   # the grammar alone
```

The tests check that every rule name exists and is used, that 2,000 posts come out whole, and that a post's code always brings back the same post. GitHub Actions runs them on every push.

## Files

| File | Purpose |
| --- | --- |
| `grammar.js` | Every word the generator can say |
| `engine.js` | Expands the grammar into posts, from a seed |
| `index.html`, `styles.css`, `app.js` | The page |
| `bin/traybake.js` | The command line |
| `test/` | Tests for the engine and the grammar |

## Licence

MIT. See `LICENSE`.
