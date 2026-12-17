Creator: Xinran Ma

More resources like this on: designwithai.co

# mood-dial

![mood-dial demo](./demo.gif)

## What it is

Drag one dot to change the mood of your whole page, from quiet to loud and soft to sharp, and stop when it feels right. Type, spacing, corners and color all move together, on your own page, in real time. It replaces the long back-and-forth of "make it calmer", "no, a bit less" with one thing you can drag.

## When to use it

- You can feel that a design is off, but you can't say what's wrong with it
- You keep prompting "make it calmer", "more playful" or "bolder, but not shouty", and it never lands
- Your AI-built page works fine but looks generic, and you want to give it a personality
- You're with a client or teammate and want to agree on a direction by dragging, not debating adjectives
- You like the layout and the words, and only want to change how the page feels
- You want to fine-tune spacing, corners or color yourself without writing another prompt

## How to use it

### Install (one time)

```bash
git clone https://github.com/xinran-dwi/skills.git
mv skills/mood-dial ~/.claude/skills/
```

Restart Claude Code.

### Step by step

1. **Open your project** — start Claude Code in the folder of the page you want to change. It works on web pages and apps, not on Figma files or images.

2. **Run the skill** — type `/mood-dial`, or say "make this page feel calmer, and let me choose how calm".

3. **Let Claude set it up** — Claude designs four moods for your page, one for each corner of the dial. If your sizes and colors are written directly into the page, it tidies them into shared settings first.

4. **Drag the dot** — the dial sits in the bottom-right corner of your page. Nothing changes until you move it, and every spot is a blend of the four moods. Hold **Hold for original** to compare.

5. **Fine-tune** — open **Fine-tune one thing** to adjust a single setting, such as the headline size, and keep the rest. If your other pages have the dial too, click through to them and the mood comes along.

6. **Copy and paste** — press **Copy for Claude** and paste into Claude Code. Claude saves the mood into your design and removes the dial.

## Requirements

- [Claude Code](https://claude.ai/code)
- A web page or app you can open in your browser, with its code on your computer
