// Treatment variables: the choices in this design, and which one it uses.
// JSON after the "=", shown by ../_shared/instructions-panel.js
window.PROTOTYPE_VARIABLES = [
    {
        "group": "Content",
        "name": "Price in the strip",
        "values": ["No", "Yes"],
        "used": "Yes"
    },
    {
        "group": "Content",
        "name": "Strip shows",
        "values": ["Only open tabs", "All opened today"],
        "used": "All opened today"
    },
    {
        "group": "Content",
        "name": "Strip order",
        "values": ["Newest first", "Oldest first"],
        "used": "Newest first"
    },
    {
        "group": "Content",
        "name": "Too many to fit",
        "values": ["Show all", "Scroll sideways", "Two rows, +N more"],
        "used": "Two rows, +N more"
    },
    {
        "group": "Click",
        "name": "On a product",
        "values": ["Same tab", "New tab, in the background", "New tab, focused"],
        "used": "New tab, focused"
    },
    {
        "group": "Click",
        "name": "On a strip item",
        "values": ["Opens in the same tab", "Switches to its tab"],
        "used": "Switches to its tab"
    },
    {
        "group": "Design",
        "name": "Strip position",
        "values": ["Top of product pages", "Top of both pages"],
        "used": "Top of both pages"
    },
    {
        "group": "Design",
        "name": "Selected state",
        "values": ["Subtle", "High contrast"],
        "used": "High contrast"
    },
    {
        "group": "Design",
        "name": "Strip updates",
        "values": ["On page load", "On tab focus", "Right away"],
        "used": "Right away"
    }
];
