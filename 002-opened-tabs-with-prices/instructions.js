// Shown by ../_shared/instructions-panel.js
window.PROTOTYPE_INSTRUCTIONS = {
    author: { name: 'Jakub Linowski' },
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
            text: 'On a product page, compare prices in the "Opened today" strip, then click another product to jump to its tab.',
            // Not the current tab's own pill: clicking that does nothing.
            target: '#product .pill:not(.is-current)'
        }
    ]
};
