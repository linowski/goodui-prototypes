# GoodUI prototypes

Small interactive prototypes of UI ideas, from [GoodUI](https://goodui.org/). Plain HTML, CSS and JavaScript, with no build step.

**Try them:** https://linowski.github.io/goodui-prototypes/

To run them on your computer, download the whole repo and open `index.html` in a browser.

## What's here

```
index.html                      home page, listing the prototypes
001-opened-tabs-strip/          one folder per prototype
    index.html                  the prototype
    instructions.js             things to try, author and credits
    variables.js                treatment variables: the design's choices, and what it uses
_shared/
    wireframe.css               basic look: colours, buttons, product grid
    prototypes.js               the list of prototypes, for the home page and the note
    instructions-panel.js       the yellow note (press I to hide or show it; reloading shows it)
    favicon.svg                 GoodUI icon for the browser tab
```

## Add a prototype

1. Create a folder with the next number and a short name, such as `002-short-name`.
2. Add an `index.html` with the shared icon and styles in its `<head>`, before its own `<style>`:
   ```html
   <link rel="icon" href="../_shared/favicon.svg">
   <link rel="stylesheet" href="../_shared/wireframe.css">
   ```
   and the note just before `</body>`:
   ```html
   <script src="instructions.js"></script>
   <script src="variables.js"></script>
   <script src="../_shared/prototypes.js"></script>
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
   `target` is a CSS selector. The step's number turns green when the mouse is over a match, and clicking it checks the step off. All options are described at the top of `_shared/instructions-panel.js`.
   Add a `variables.js` too, with the choices in your design (or leave out its `<script>`):
   ```js
   window.PROTOTYPE_VARIABLES = [
       { "group": "Click", "name": "On a product", "values": ["Same tab", "New tab"], "used": "New tab" }
   ];
   ```
   `group` is optional: variables in a row with the same group get one heading.
4. Add it to `_shared/prototypes.js`. That puts it on the home page.

## Make a variation

A variation is a prototype like any other: it gets its own folder with the next free number, whatever it's based on. Leave the original as it is. `basedOn` in `_shared/prototypes.js` records where it came from, so a variation can have variations of its own:

```
001-opened-tabs-strip/
002-tabs-in-sidebar/            based on 001
003-something-else/             a new idea
004-sidebar-with-thumbnails/    based on 002
```

Numbers are only IDs, so don't reuse or change them: they're part of the web address. If someone else takes your number before your pull request is merged, move to the next free one.

1. Copy the folder of the prototype you're starting from and rename it.
2. Say what you changed and why in the comment at the top of `index.html`.
3. In `instructions.js`, update the steps and put yourself as `author`. In `variables.js`, put what you changed first.
4. If the original saves anything in the browser, change its key prefix. In 001 it's `oint-proto`, which also names the tabs. With the same prefix, the two versions would mix up each other's data.
5. Add it to `_shared/prototypes.js`, with the folder you started from as `basedOn`:
   ```js
   {
       folder: '002-short-name',
       name: 'Short name',
       about: 'One line on what\'s different.',
       basedOn: '001-opened-tabs-strip'
   }
   ```
   The notes of both prototypes then list each other as related.

## Contribute

Fork the repo, add your prototype or variation, and open a pull request. Contributions are published under the same MIT license. For bugs and suggestions, open an issue.

If you use one of these, a link to [GoodUI](https://goodui.org/) is appreciated.

## License

[MIT](LICENSE)
