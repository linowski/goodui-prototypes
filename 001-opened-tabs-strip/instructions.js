// Shown by ../_shared/instructions-panel.js
window.PROTOTYPE_INSTRUCTIONS = {
    author: { name: 'Jakub Linowski' },
    // Not live yet. Once it is, uncomment this and the matching link in ../index.html.
    // abTest: 'https://goodui.org/ab-test-this/open-in-a-new-tab/',
    steps: [
        {
            text: 'Click any thumbnail. The product opens in its own browser tab.',
            target: '.tile'
        },
        {
            text: 'Go back to the listing and click another one or two.',
            target: '#product .strip__back',
            done: '.tile' // the second click on a thumbnail; the first one completes step 1
        },
        {
            text: 'On a product page, click something in the "Opened today" strip to jump to its tab.',
            // Not the current tab's own pill: clicking that does nothing.
            target: '#product .pill:not(.is-current)'
        }
    ]
};
