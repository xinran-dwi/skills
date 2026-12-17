---
name: mood-dial
description: Put one draggable dial on the user's own running page that moves the whole look between moods, such as quiet to loud and soft to sharp. Type, space, corners and colour change together in real time, and the chosen values copy back to Claude. Use when someone can feel that a design is wrong but can't name it: "make it feel calmer", "more playful", "bolder but not shouty", "something's off", or when they want to tune the look themselves without endless prompts. Also triggers on /mood-dial.
---

# Mood dial

"Make it calmer" takes ten rounds of prompting. This gives the user one dial instead, on their own page, and they stop when it feels right.

## How it works

`mood-dial.js` draws a square pad over the page. You design the four corners as four complete, good-looking moods. Every point between them is a blend, so dragging never lands somewhere broken.

## Steps

1. **Find the page and its controls.** Open the running page or file. List the CSS variables that shape the look. If sizes and colours are hard-coded, move 6 to 10 of them into variables first, without changing how the page looks, and tell the user you did.
2. **Choose two axes that fit the product.** The default is Quiet to Loud and Soft to Sharp. Others: Classic to Modern, Serious to Playful, Airy to Dense. Use everyday words.
3. **Design the four corners.** For each variable, set `corners: [top-left, top-right, bottom-left, bottom-right]`. Treat each corner as a design you'd be happy to ship. Include at least: headline size, weight, space, corner radius and one colour value. Express colour in oklch parts (lightness, chroma, hue) so blends stay clean. Choose hue corners within about 130 degrees of each other. Set `start: [x, y]` to the spot closest to how the page looks today. Nothing changes until the user moves the dial.
4. **Add it.** Set `window.MOOD_DIAL` (see the end of `template.html` for a full example), then load `mood-dial.js` after it. In a framework, load both in development only. To cover a whole site, put both in the shared layout so every page has the same dial. The position carries over from page to page until the tab is closed. Pages that don't share the same variables won't change, so connect them first.
5. **Check the corners.** Screenshot all four and the centre with `moodDial.set(x, y)`, using values from 0 to 1. Body text must keep a contrast of at least 4.5:1 and nothing may overflow. Also check 390px wide.
6. **Hand over.** Open the page. Tell the user: drag until it feels right, fine-tune single values if you like, then press "Copy for Claude" and paste.
7. **Apply.** When they paste the values back, write them to the source of the variables and remove the dial and its config.
