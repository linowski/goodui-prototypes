# GoodUI prototypes

Small interactive prototypes of UI ideas, from [GoodUI](https://goodui.org/). Plain HTML, CSS and JavaScript, with no build step.

**Try them:** https://linowski.github.io/goodui-prototypes/

To run them on your computer, download the whole repo and open `index.html` in a browser.

## What's here

```
index.html                      home page, listing the prototypes
001-embedded-tab-navigation/    one folder per prototype
    index.html                  the prototype
    instructions.js             things to try, author and credits
_shared/
    wireframe.css               basic look: colours, buttons, product grid
    instructions-panel.js       the yellow note (press I to hide or show it)
```

## Add a prototype

1. Create a folder with the next number and a short name, such as `002-short-name`.
2. Add an `index.html` with the shared styles in its `<head>`, before its own `<style>`:
   ```html
   <link rel="stylesheet" href="../_shared/wireframe.css">
   ```
   and the note just before `</body>`:
   ```html
   <script src="instructions.js"></script>
   <script src="../_shared/instructions-panel.js"></script>
   ```
3. Add an `instructions.js`. Only `steps` is required:
   ```js
   window.PROTOTYPE_INSTRUCTIONS = {
       author: { name: 'Jane Doe', url: 'https://example.com/' },
       basedOn: { name: 'What inspired it', url: 'https://example.com/article' },
       steps: [
           { text: 'Click any thumbnail.', target: '.tile' },
           'A step can also be plain text.'
       ]
   };
   ```
   `target` is a CSS selector. The step's number turns green when the mouse is over a match. All options are described at the top of `_shared/instructions-panel.js`.
4. Add it to the list in the home page, `index.html`.

## Make a variation

Give it its own folder next to the original, with a letter after the number: `001b-short-name`, then `001c-...`. Leave the original as it is.

1. Copy the original's folder and rename it.
2. Say what you changed and why in the comment at the top of `index.html`.
3. In `instructions.js`, update the steps, put yourself as `author`, and link `basedOn` to the original:
   ```js
   basedOn: { name: '001 Embedded tab navigation', url: '../001-embedded-tab-navigation/index.html' }
   ```
   Remove `abTest` if the original has it, unless it applies to yours too.
4. If the original saves anything in the browser, change its key prefix. In 001 it's `oint-proto`, which also names the tabs. With the same prefix, the two versions would mix up each other's data.
5. Add it to the home page under the original.

## Contribute

Fork the repo, add your prototype or variation, and open a pull request. Contributions are published under the same MIT license. For bugs and suggestions, open an issue.

If you use one of these, a link to [GoodUI](https://goodui.org/) is appreciated.

## License

[MIT](LICENSE)
