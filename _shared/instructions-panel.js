/*
Instructions panel, shared by all prototypes: a floating note with things to try.
Press I to hide it or bring it back.

To use it in a prototype:
1. Add an instructions.js to the prototype's folder:
       window.PROTOTYPE_INSTRUCTIONS = {
           title: 'Things to try',            // optional
           steps: [
               { text: 'Click a thumbnail.', target: '.tile' },
               'A step without a target can be plain text.'
           ],
           author: { name: 'Jane Doe', url: 'https://...' },  // optional, url too
           basedOn: { name: 'An article', url: 'https://...' }  // optional
       };
   target (optional) is a CSS selector: the step's number turns green while the
   mouse is over a matching element. It can depend on the page's state, so that
   only the step that applies right now turns green. Near a target, the closest
   step's number gets a green ring that grows as the mouse approaches.
   Clicking the target checks the step off. If something else completes it, add
   done: another selector to click. One click checks off one step, the first
   unfinished one it fits, so two steps can use the same selector in turn.
   basedOn is a site, article or test that inspired it. For more than one, use a
   list: [{ ... }, { ... }]. Other prototypes don't go here but in prototypes.js.
   Optional: a variables.js, for a "Treatment variables" section that opens in
   place. It lists the choices in the design; the note shows the used values:
       window.PROTOTYPE_VARIABLES = [
           { "group": "Click", "name": "On a product", "values": ["Same tab", "New tab"], "used": "New tab" }
       ];
   group is optional: variables in a row with the same group get one heading.
2. Before </body> in its index.html:
       <script src="instructions.js"></script>
       <script src="variables.js"></script>
       <script src="../_shared/prototypes.js"></script>
       <script src="../_shared/instructions-panel.js"></script>
3. Add it to prototypes.js. From there come its name, its related prototypes (what it's a
   variation of, its own variations, and others of the same original) and its
   "A/B test this" link.

- Plain scripts rather than JSON, so it also works when opened from disk.
- Lives in a shadow root: its styles and the prototype's don't affect each other.
- Hidden or shown, and the steps checked off, are remembered per prototype, and shared between its open tabs.
- Hidden means nothing on screen, except on touch devices, which have no I key:
  a small "?" button stays there. Reloading the page brings the note back.
*/
(function () {
    'use strict';
    var data = window.PROTOTYPE_INSTRUCTIONS;
    if (!data || !data.steps || !data.steps.length) return;

    var REPO = 'https://github.com/linowski/goodui-prototypes';
    var HOME = new URL('../index.html', document.currentScript.src).href;
    var FOLDER = location.pathname.split('/').slice(-2)[0]; // this prototype's folder

    var PATH = location.pathname.replace(/[^/]*$/, '');
    var KEY = 'proto-instructions-hidden:' + PATH;
    var DONE_KEY = 'proto-instructions-done:' + PATH;
    var hidden = false;
    var done = []; // texts of the steps checked off, so that a rewritten step starts unchecked
    function load() {
        try {
            hidden = localStorage.getItem(KEY) === '1';
            done = JSON.parse(localStorage.getItem(DONE_KEY)) || [];
        } catch (e) {}
    }

    var host = document.createElement('div');
    var root = host.attachShadow({ mode: 'open' });
    // Yellow note: reads as a comment on the prototype, not as part of it.
    root.innerHTML =
        '<style>' +
        ':host { all: initial; }' +
        '* { box-sizing: border-box; }' +
        '[hidden] { display: none !important; }' +
        '.panel, .show { position: fixed; right: 20px; bottom: 20px; z-index: 2147483647; background: #fff3b8; color: #2d2814; box-shadow: 0 4px 18px rgba(0, 0, 0, .18); font: 14px/1.45 "Segoe UI", system-ui, -apple-system, sans-serif; }' +
        '.panel { width: 270px; max-width: calc(100vw - 40px); max-height: calc(100vh - 40px); overflow: auto; padding: 14px 16px; border-radius: 8px; }' +
        '.head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }' +
        '.name { color: #665c30; font-size: 12px; }' +
        '.try { display: flex; align-items: baseline; justify-content: space-between; margin-top: 6px; }' +
        'h2 { margin: 0; font-size: 14px; font-weight: 700; }' +
        'button { border: 0; color: inherit; font: inherit; cursor: pointer; }' +
        '.reset { padding: 0; background: none; font-size: 12px; text-decoration: underline; text-underline-offset: 2px; }' +
        // Keeps its space when there's nothing to reset, so nothing moves.
        '.reset[hidden] { display: block !important; visibility: hidden; }' +
        '.hide { display: flex; align-items: center; gap: 6px; height: 28px; margin: -4px -8px -4px 0; padding: 0 8px; border-radius: 6px; background: none; font-size: 20px; line-height: 1; }' +
        '.hide:hover { background: rgba(0, 0, 0, .08); }' +
        'button:focus-visible { outline: 2px solid #2d2814; outline-offset: 2px; }' +
        'ol { margin: 10px 0 12px; padding: 0; list-style: none; counter-reset: step; }' +
        'li { position: relative; padding-left: 32px; counter-increment: step; }' +
        'li + li { margin-top: 10px; }' +
        'li::before { content: counter(step); position: absolute; left: 0; top: -1px; width: 22px; height: 22px; border-radius: 50%; background: #fffbe6; transition: background-color .12s, box-shadow .12s; box-shadow: inset 0 0 0 1px #b9aa62, 0 0 0 var(--near, 0px) rgba(31, 122, 69, .35); font-size: 12px; font-weight: 700; line-height: 22px; text-align: center; }' +
        'li.is-done::before { content: ""; content: "" / "Done:"; background: #1f7a45; box-shadow: inset 0 0 0 1px #1f7a45, 0 0 0 var(--near, 0px) rgba(31, 122, 69, .35); }' +
        // The checkmark: two straight lines (the font's own is curvy).
        'li.is-done::after { content: ""; position: absolute; left: 8px; top: 2.5px; width: 4px; height: 9px; border: solid #fff; border-width: 0 2px 2px 0; transform: rotate(45deg); }' +
        'li.is-target::before { background: #1f7a45; box-shadow: inset 0 0 0 1px #1f7a45, 0 0 0 5px rgba(31, 122, 69, .35); color: #fff; }' +
        '.vars, .related, .links { padding-top: 10px; border-top: 1px solid #e0cf85; font-size: 12px; }' +
        '.vars { margin-bottom: 10px; }' +
        '.related { margin-top: 10px; }' +
        '.title { font-size: 14px; font-weight: 700; }' +
        '.vars .count, dt { color: #665c30; }' +
        // One grid for all groups, so their columns line up.
        '.list { display: grid; grid-template-columns: auto 1fr; gap: 5px 16px; margin-top: 8px; }' +
        'dl { display: contents; }' +
        'h3 { grid-column: 1 / -1; margin: 0; color: #665c30; font-size: 11px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; }' +
        'dl + h3 { margin-top: 7px; }' +
        'dd { margin: 0; font-weight: 600; }' +
        'summary { display: flex; align-items: baseline; gap: 8px; list-style: none; cursor: pointer; }' +
        'summary::-webkit-details-marker { display: none; }' +
        'summary:hover .title, summary:hover .peek, summary:hover .all { text-decoration: underline; text-underline-offset: 2px; }' +
        'summary:focus-visible { outline: 2px solid #2d2814; outline-offset: 2px; }' +
        '.peek { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }' +
        '.count { flex: none; margin-left: -4px; }' +
        // The arrow: two straight lines, pointing down, or up when open.
        'summary::after { content: ""; flex: none; align-self: center; width: 5px; height: 5px; margin: -3px 3px 0 auto; border: solid; border-width: 0 1.5px 1.5px 0; transform: rotate(45deg); }' +
        'details[open] summary::after { margin-top: 3px; transform: rotate(225deg); }' +
        'details[open] .peek, .related[open] .count, details:not([open]) .all { display: none; }' +
        '.proto { margin-top: 8px; }' +
        '.proto div { color: #665c30; }' +
        '.links div + div { margin-top: 4px; }' +
        'a { color: inherit; text-underline-offset: 2px; }' +
        'a:focus-visible { outline: 2px solid #2d2814; outline-offset: 2px; }' +
        'kbd { padding: 1px 6px; border: 1px solid #b9aa62; border-radius: 4px; background: #fffbe6; font: 700 12px/1.45 "Segoe UI", system-ui, -apple-system, sans-serif; }' +
        '.show { display: none; width: 44px; height: 44px; border-radius: 50%; font-size: 18px; font-weight: 700; }' +
        '@media (hover: none) { .show { display: block; } kbd { display: none; } }' +
        '@media print { .panel, .show { display: none; } }' +
        '</style>' +
        '<aside class="panel" aria-labelledby="title">' +
        '<div class="head"><span class="name"></span><button type="button" class="hide" aria-label="Hide instructions" aria-keyshortcuts="I" title="Press I to hide or show this note"><kbd>I</kbd>&times;</button></div>' +
        '<div class="try"><h2 id="title"></h2><button type="button" class="reset" aria-label="Reset checked steps">Reset</button></div>' +
        '<ol></ol>' +
        '<details class="vars" hidden><summary><span class="title">Treatment variables</span><span class="count"></span></summary><div class="list"></div></details>' +
        '<div class="links"><div class="by"></div><div class="based"></div><div class="more"></div></div>' +
        '<details class="related" hidden><summary><span class="peek"></span><span class="count"></span><span class="all">Related prototypes</span></summary></details>' +
        '</aside>' +
        '<button type="button" class="show" aria-label="Show instructions">?</button>';

    root.querySelector('h2').textContent = data.title || 'Things to try';
    // The links: "By Jane Doe · GoodUI", "Based on X, Y", "A/B test this · All prototypes · GitHub".
    function add(line, separator, source) {
        var box = root.querySelector(line), el = document.createElement(source.url ? 'a' : 'span');
        el.textContent = source.name;
        if (source.url) { el.href = source.url; el.target = '_blank'; el.rel = 'noopener'; }
        box.append(box.childNodes.length ? separator : '', el);
    }
    var DOT = ' \u00b7 ';
    root.querySelector('.by').append(data.author ? 'By ' : 'A prototype from ');
    if (data.author) add('.by', '', data.author);
    add('.by', data.author ? DOT : '', { name: 'GoodUI', url: 'https://goodui.org/' });
    if (data.basedOn) root.querySelector('.based').append('Based on ');
    [].concat(data.basedOn || []).forEach(function (source, i) { add('.based', i ? ', ' : '', source); });
    root.querySelector('.based').hidden = !data.basedOn;
    // Treatment variables, one per line: "Open in   New tab".
    var variables = window.PROTOTYPE_VARIABLES || [];
    root.querySelector('.vars').hidden = !variables.length;
    root.querySelector('.vars .count').textContent = variables.length;
    var list = root.querySelector('.list');
    variables.forEach(function (variable, i) {
        // A new group starts with its name; without groups it's one plain list.
        if (!i || variable.group !== variables[i - 1].group) {
            var heading = document.createElement('h3');
            heading.textContent = variable.group || '';
            if (variable.group) list.append(heading);
            list.append(document.createElement('dl'));
        }
        var dt = document.createElement('dt'), dd = document.createElement('dd');
        dt.textContent = variable.name;
        dd.textContent = variable.used;
        list.lastChild.append(dt, dd);
    });
    // Related prototypes, from prototypes.js: one line, "Related: 002 ... +1", that
    // opens to a list. The original first, then variations of this one, then the
    // original's other variations.
    var all = window.PROTOTYPES || [];
    var self = all.filter(function (p) { return p.folder === FOLDER; })[0] || {};
    function parents(p) { return [].concat(p.basedOn || []); }
    function number(folder) { return folder.split('-')[0]; }
    var related = [];
    function relate(test, label) {
        all.forEach(function (p) {
            if (p === self || !test(p) || related.some(function (r) { return r.p === p; })) return;
            related.push({ p: p, label: label(p) });
        });
    }
    function shared(p) { return parents(p).filter(function (f) { return parents(self).indexOf(f) >= 0; })[0]; }
    if (self.folder) {
        root.querySelector('.name').textContent = number(self.folder) + ' ' + self.name;
        relate(function (p) { return parents(self).indexOf(p.folder) >= 0; }, function () { return 'Original'; });
        relate(function (p) { return parents(p).indexOf(self.folder) >= 0; }, function () { return 'Variation'; });
        relate(shared, function (p) { return 'Variation of ' + number(shared(p)); });
    }
    if (related.length) {
        root.querySelector('.related').hidden = false;
        related.forEach(function (r, i) {
            var name = number(r.p.folder) + ' ' + r.p.name;
            if (!i) root.querySelector('.peek').textContent = 'Related: ' + name;
            var item = document.createElement('div'), about = document.createElement('div');
            item.className = 'proto proto' + i;
            root.querySelector('.related').append(item);
            add('.proto' + i, '', { name: name, url: new URL(r.p.folder + '/index.html', HOME).href });
            about.textContent = r.label + ': ' + r.p.about;
            item.append(about);
        });
        if (related.length > 1) root.querySelector('.related .count').textContent = '+' + (related.length - 1);
    }
    if (self.abTest) add('.more', '', { name: 'A/B test this', url: self.abTest });
    add('.more', DOT, { name: 'All prototypes', url: HOME });
    add('.more', DOT, { name: 'GitHub', url: REPO + '/tree/main/' + FOLDER });
    var items = data.steps.map(function (step) {
        var li = document.createElement('li');
        li.textContent = step.text || step;
        root.querySelector('ol').appendChild(li);
        return { li: li, text: step.text || step, target: step.target, done: step.done || step.target };
    });
    var MAX_RING = 5;  // px wide right next to the target; on it, the number fills green too

    // Pixels from the mouse to the nearest visible target of a step.
    function distance(item, x, y) {
        var nearest = Infinity;
        document.querySelectorAll(item.target).forEach(function (el) {
            var r = el.getBoundingClientRect();
            if (!r.width) return; // not on this page right now
            nearest = Math.min(nearest, Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom)));
        });
        return nearest;
    }
    // Full green on the steps whose target is under the mouse. If there are none,
    // a ring on the closest step. No event, or the mouse on the note: all off.
    function mark(e) {
        var on = !!e && !!e.target && !hidden && e.target !== host;
        // The ring starts one window height away, so it also works from mid-page on tall screens.
        var range = window.innerHeight;
        var hit = false, closest = null, best = range;
        items.forEach(function (item) {
            var over = !!(on && item.target && e.target.closest(item.target));
            hit = hit || over;
            item.li.classList.toggle('is-target', over);
            item.li.style.removeProperty('--near');
        });
        if (!on || hit) return;
        items.forEach(function (item) {
            var d = item.target ? distance(item, e.clientX, e.clientY) : Infinity;
            if (d < best) { best = d; closest = item; }
        });
        if (closest) closest.li.style.setProperty('--near', (MAX_RING * (1 - best / range)).toFixed(1) + 'px');
    }

    function draw() {
        root.querySelector('.panel').hidden = hidden;
        root.querySelector('.show').hidden = !hidden;
        items.forEach(function (item) { item.li.classList.toggle('is-done', done.indexOf(item.text) >= 0); });
        root.querySelector('.reset').hidden = !root.querySelector('.is-done');
    }
    function toggle() {
        hidden = !hidden;
        try {
            if (hidden) localStorage.setItem(KEY, '1');
            else localStorage.removeItem(KEY);
        } catch (e) {}
        draw();
    }

    function saveDone(texts) {
        done = texts;
        try { localStorage.setItem(DONE_KEY, JSON.stringify(done)); } catch (e) {}
        draw();
    }
    function check(e) {
        if (e.type === 'auxclick' && e.button !== 1) return; // middle-click opens links too
        load(); // so that steps checked off in other tabs aren't lost
        var item = items.filter(function (item) {
            return item.done && done.indexOf(item.text) < 0 && e.target.closest(item.done);
        })[0];
        if (item) saveDone(done.concat(item.text));
    }
    // Capture: before the prototype reacts and changes the page.
    document.addEventListener('click', check, true);
    document.addEventListener('auxclick', check, true);
    root.querySelector('.reset').addEventListener('click', function () { saveDone([]); });
    root.querySelector('.hide').addEventListener('click', toggle);
    root.querySelector('.show').addEventListener('click', toggle);
    document.addEventListener('keydown', function (e) {
        if (e.key.toLowerCase() !== 'i' || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.target.closest('input, textarea, select') || e.target.isContentEditable) return; // typing
        toggle();
    });
    var mouse = null; // last position in the window
    function follow(e) { mouse = { x: e.clientX, y: e.clientY }; mark(e); }
    document.addEventListener('mousemove', follow);
    document.addEventListener('mouseover', follow);
    // Scrolling moves the targets under a still mouse.
    window.addEventListener('scroll', function () {
        if (mouse) mark({ target: document.elementFromPoint(mouse.x, mouse.y), clientX: mouse.x, clientY: mouse.y });
    }, { passive: true });
    document.addEventListener('mouseout', function (e) { if (!e.relatedTarget) { mouse = null; mark(null); } }); // left the window
    // Changed in another tab: at once, and again when this tab comes back into view,
    // in case it was asleep.
    function refresh() { load(); draw(); }
    window.addEventListener('storage', refresh);
    window.addEventListener('focus', refresh);
    window.addEventListener('pageshow', refresh);
    document.addEventListener('visibilitychange', function () {
        if (document.hidden) { mouse = null; mark(null); } // no leftover ring
        else refresh();
    });

    load();
    // Reloading brings a hidden note back, for anyone who doesn't know the I key.
    // Not when the browser itself reloads a tab it had put to sleep.
    var visit = performance.getEntriesByType('navigation')[0];
    if (hidden && visit && visit.type === 'reload' && !document.wasDiscarded) toggle();
    draw();
    document.body.appendChild(host);
})();
