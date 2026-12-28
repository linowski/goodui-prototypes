/*
All prototypes, in the order the home page lists them. The home page is built
from this, and so are the related prototypes in each prototype's note.

folder    the prototype's folder; the number in front is its ID
name      without the number
about     one line; for a variation, what's different
basedOn   the folder it's a variation of; for more than one: ['001-...', '002-...']
abTest    its page on GoodUI, once that's live
basedOn and abTest are optional.
*/
window.PROTOTYPES = [
    {
        folder: '001-opened-tabs-strip',
        name: 'Opened tabs strip',
        about: 'Products open in real browser tabs, and a strip on the page lets you jump between them.'
        // Not live yet. Once it is, uncomment this and add a comma to the line above.
        // abTest: 'https://goodui.org/ab-test-this/open-in-a-new-tab/'
    },
    {
        folder: '002-opened-tabs-with-prices',
        name: 'Opened tabs with prices',
        about: 'The same strip, with each product\'s price in it, so you can compare without switching tabs.',
        basedOn: '001-opened-tabs-strip'
    }
];
