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
           basedOn: { name: '001 Embedded tab navigation', url: '../001-embedded-tab-navigation/index.html' },  // optional
           abTest: 'https://goodui.org/ab-test-this/...'  // optional
       };
   target (optional) is a CSS selector: the step's number turns green while the
   mouse is over a matching element. It can depend on the page's state, so that
   only the step that applies right now turns green. Near a target, the closest
   step's number gets a light green tint that grows as the mouse approaches.
   basedOn is what it builds on: another prototype, or a site or article that
   inspired it. For more than one, use a list: [{ ... }, { ... }].
   abTest (optional) is the prototype's page on GoodUI: the note's last line
   links there instead of to the GoodUI home page.
2. Before </body> in its index.html:
       <script src="instructions.js"></script>
       <script src="../_shared/instructions-panel.js"></script>

- Plain scripts rather than JSON, so it also works when opened from disk.
- Lives in a shadow root: its styles and the prototype's don't affect each other.
- Hidden or shown is remembered per prototype, and shared between its open tabs.
- Hidden means nothing on screen, except on touch devices, which have no I key:
  a small "?" button stays there.
*/
(function () {
    'use strict';
    var data = window.PROTOTYPE_INSTRUCTIONS;
    if (!data || !data.steps || !data.steps.length) return;

    var REPO = 'https://github.com/linowski/goodui-prototypes';
    var HOME = new URL('../index.html', document.currentScript.src).href;
    var FOLDER = location.pathname.split('/').slice(-2)[0]; // this prototype's folder

    var KEY = 'proto-instructions-hidden:' + location.pathname.replace(/[^/]*$/, '');
    var hidden = false;
    function load() { try { hidden = localStorage.getItem(KEY) === '1'; } catch (e) {} }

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
        'h2 { margin: 0; font-size: 14px; font-weight: 700; }' +
        'button { border: 0; color: inherit; font: inherit; cursor: pointer; }' +
        '.hide { width: 28px; height: 28px; margin: -4px -8px -4px 0; border-radius: 6px; background: none; font-size: 20px; line-height: 1; }' +
        '.hide:hover { background: rgba(0, 0, 0, .08); }' +
        'button:focus-visible { outline: 2px solid #2d2814; outline-offset: 2px; }' +
        'ol { margin: 10px 0 12px; padding: 0; list-style: none; counter-reset: step; }' +
        'li { position: relative; padding-left: 32px; counter-increment: step; }' +
        'li + li { margin-top: 10px; }' +
        'li::before { content: counter(step); position: absolute; left: 0; top: -1px; width: 22px; height: 22px; border-radius: 50%; background: color-mix(in srgb, #1f7a45 var(--near, 0%), #fffbe6); transition: background-color .12s, box-shadow .12s; box-shadow: inset 0 0 0 1px #b9aa62; font-size: 12px; font-weight: 700; line-height: 22px; text-align: center; }' +
        'li.is-target::before { background: #1f7a45; box-shadow: 0 0 0 3px rgba(31, 122, 69, .25); color: #fff; }' +
        'p { margin: 0; color: #665c30; font-size: 12px; }' +
        '.from { margin-top: 6px; font-size: 12px; }' +
        'a { color: inherit; text-underline-offset: 2px; }' +
        'a:focus-visible { outline: 2px solid #2d2814; outline-offset: 2px; }' +
        'kbd { padding: 1px 6px; border: 1px solid #b9aa62; border-radius: 4px; background: #fffbe6; font: inherit; font-weight: 700; }' +
        '.show { display: none; width: 44px; height: 44px; border-radius: 50%; font-size: 18px; font-weight: 700; }' +
        '@media (hover: none) { .show { display: block; } p { display: none; } }' +
        '@media print { .panel, .show { display: none; } }' +
        '</style>' +
        '<aside class="panel" aria-labelledby="title">' +
        '<div class="head"><h2 id="title"></h2><button type="button" class="hide" aria-label="Hide instructions">&times;</button></div>' +
        '<ol></ol>' +
        '<p>Press <kbd>I</kbd> to hide or show this note.</p>' +
        '<div class="from credits" hidden></div>' +
        '<div class="from">A prototype from <a href="https://goodui.org/" target="_blank" rel="noopener">GoodUI</a></div>' +
        '<div class="from"><a class="all" target="_blank" rel="noopener">All prototypes</a> &middot; <a class="code" target="_blank" rel="noopener">Code on GitHub</a></div>' +
        '</aside>' +
        '<button type="button" class="show" aria-label="Show instructions">?</button>';

    root.querySelector('h2').textContent = data.title || 'Things to try';
    root.querySelector('.all').href = HOME;
    root.querySelector('.code').href = REPO + '/tree/main/' + FOLDER;
    // "By Jane Doe · Based on X, Y": each part only if it's given.
    var credits = root.querySelector('.credits');
    function credit(label, sources) {
        if (!sources) return;
        credits.append((credits.hidden ? '' : ' \u00b7 ') + label + ' ');
        credits.hidden = false;
        [].concat(sources).forEach(function (source, i) {
            var el = document.createElement(source.url ? 'a' : 'span');
            el.textContent = source.name;
            if (source.url) { el.href = source.url; el.target = '_blank'; el.rel = 'noopener'; }
            credits.append(i ? ', ' : '', el);
        });
    }
    credit('By', data.author);
    credit('Based on', data.basedOn);
    if (data.abTest) {
        var from = root.querySelector('.from:not(.credits)'), link = from.querySelector('a');
        link.href = data.abTest;
        link.textContent = 'A/B test this idea on GoodUI';
        from.replaceChildren(link);
    }
    var items = data.steps.map(function (step) {
        var li = document.createElement('li');
        li.textContent = step.text || step;
        root.querySelector('ol').appendChild(li);
        return { li: li, target: step.target };
    });
    var RANGE = 160;   // px from a target where the tint starts
    var MAX_TINT = 45; // % green just before the target; the rest comes with the hover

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
    // a tint on the closest step. No event, or the mouse on the note: all off.
    function mark(e) {
        var on = !!e && !hidden && e.target !== host;
        var hit = false, closest = null, best = RANGE;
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
        if (closest) closest.li.style.setProperty('--near', Math.round(MAX_TINT * (1 - best / RANGE)) + '%');
    }

    function draw() {
        root.querySelector('.panel').hidden = hidden;
        root.querySelector('.show').hidden = !hidden;
    }
    function toggle() {
        hidden = !hidden;
        try {
            if (hidden) localStorage.setItem(KEY, '1');
            else localStorage.removeItem(KEY);
        } catch (e) {}
        draw();
    }

    root.querySelector('.hide').addEventListener('click', toggle);
    root.querySelector('.show').addEventListener('click', toggle);
    document.addEventListener('keydown', function (e) {
        if (e.key.toLowerCase() !== 'i' || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.target.closest('input, textarea, select') || e.target.isContentEditable) return; // typing
        toggle();
    });
    document.addEventListener('mousemove', mark);
    document.addEventListener('mouseover', mark); // also fires when the page scrolls under the mouse
    document.addEventListener('mouseout', function (e) { if (!e.relatedTarget) mark(null); }); // left the window
    window.addEventListener('storage', function () { load(); draw(); }); // toggled in another tab

    load();
    draw();
    document.body.appendChild(host);
})();
