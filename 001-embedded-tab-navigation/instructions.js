// Shown by ../_shared/instructions-panel.js
window.PROTOTYPE_INSTRUCTIONS = {
    steps: [
        {
            text: 'Click any thumbnail. The product opens in its own browser tab.',
            target: '.tile'
        },
        {
            text: 'Go back to the listing and click another one or two.',
            // Thumbnails count here too once one has been clicked (the strip is showing).
            target: '#product .strip__back, #clicked-strip:not([hidden]) ~ .grid .tile'
        },
        {
            text: 'On a product page, click something in the "Opened tabs" strip to jump to that tab.',
            // Not the current tab's own pill: clicking that does nothing.
            target: '#product .pill:not(.is-current)'
        }
    ]
};
