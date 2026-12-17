# Claude Skills

A collection of custom skills (slash commands) for [Claude Code](https://claude.ai/code). Each skill is a specialized workflow that extends what Claude Code can do.

## What are skills?

Skills are modular instruction files that give Claude Code a focused capability, just like a receipe or mini playbook that you can reuse. It helps for repeatable workflows.

## Skills

| Skill | Command | Category | When to use | What it does |
|-------|---------|----------|-------------|--------------|
| [claude-code-status-line-setup](./claude-code-status-line-setup/) | `/claude-code-status-line-setup` | Admin | Setting up the Claude Code footer | Install a 4-line footer showing context window %, git branch, active model, and live 5h/7d plan usage bars with reset times. Runs once; works on macOS, Linux, and Windows. |
| [design-explore-canvas](./design-explore-canvas/) | `/design-explore-canvas` | Design | Exploring visual directions | Generate 4 distinct design directions from a base design (screenshot, Figma URL, or description). Interactive HTML viewer with rationale + a per-project canvas to track all explorations over time. |
| [design-exploration](./design-exploration/) | `/design-exploration` | Design | Running a research-grounded design sprint | Structured design sprint for a UI section, grounded in a PRD and user research. Produces N explorations (each addressing a different research cluster) with a live toggle UI. |
| [design-sandbox-setup](./design-sandbox-setup/) | `/design-sandbox-setup` | Design | Prototyping on your team's real design system | Scaffold a disposable app built on your actual design system, so an AI agent prototypes with real production components instead of lookalikes it invented. Builds a `COMPONENTS.md` index and a `CLAUDE.md` rules file, then recreates one real screen with fake data. |
| [design-sandbox-verify](./design-sandbox-verify/) | `/design-sandbox-verify` | Design | Checking a rebuilt screen against the real one | Render the real screen's current source live next to your rebuild — not a stale screenshot — and compare renders, styling, and measured geometry. Produces a `FIDELITY_REPORT.md` of concrete gaps and fixes the unambiguous ones. |
| [design-inspect](./design-inspect/) | `/design-inspect` | Design | Clicking an element to edit it | Click-to-edit overlay for your running Next.js app. Click any element, type a change, and Claude Code locates the exact JSX line and makes the edit. |
| [figma-to-claude-code](./figma-to-claude-code/) | `/figma-to-claude-code` | Design | Converting a Figma design to a live prototype | Reads a Figma frame via MCP, plans the implementation, builds a pixel-faithful Next.js + Tailwind CSS prototype, verifies it in the browser, then guides revision or new-page iteration. |
| [find-skills](./find-skills/) | `/find-skills` | Admin | Finding a skill that does X | Search the open skills ecosystem for a skill that matches what you need. |
| [images-to-video](./images-to-video/) | `/images-to-video` | Writing | Turning diagrams into an animated trailer | Assemble SVG scenes or images into a self-playing, looping HTML trailer in the monochrome hairline style — each element draws, fades, or pops in individually. Screen-record one loop to get a video or GIF. |
| [github-readme](./github-readme/) | `/github-readme` | Writing | Documenting a new skill | Write a README.md for a Claude Code skill in Xinran's standard format — creator header, What it is, When to use it, and step-by-step How to use it sections. |
| [handoff](./handoff/) | `/handoff` | Admin | Wrapping up or resuming a session | Save and restore project context between sessions. Writes a `HANDOFF.md` with current work, failed approaches, next steps, and key files. Starts your dev server automatically on resume. |
| [mood-dial](./mood-dial/) | `/mood-dial` | Design | Changing how a page feels when you can't name what's off | Drag one dot to change the mood of your whole page, from quiet to loud and soft to sharp, and stop when it feels right. Type, spacing, corners and color move together on your own page, then copy back to Claude to save. |
| [newsletter](./newsletter/) | `/newsletter` | Writing | Writing up something you built as a newsletter issue | Turn work you just did into a Design with AI article in your voice, pitched at designers who don't code. Ships as an HTML page with copy buttons that hand Substack clean markup, so headings, quotes, numbered steps and images survive the paste. Includes a script that reads real token and time cost from the session transcript. |
| [newsletter-diagram](./newsletter-diagram/) | `/newsletter-diagram` | Writing | Making a minimalist diagram or UI mockup | Create a clean monochrome hairline+monospace diagram — git/branch, timeline, flow, or UI mockup — and export it as a downloadable PNG. The opposite of the colorful pastel-pill "generated" look. |
| [idea-to-prototype](./idea-to-prototype/) | `/idea-to-prototype` | Design | Turning an idea into a prototype spec | Turn a rough product idea into a structured design spec ready to paste into a prototyping tool (Figma Make, v0, Stitch, etc.). |
| [parallel-projects](./parallel-projects/) | `/parallel-projects` | Admin | Running Claude Code on several projects at once | Stop hunting through terminal windows for the one that's paused. Sets up a single dashboard showing every session and which needs input, notifications when one needs approval or finishes, and phone access so you can approve and keep instructing after you step away. Uses built-in Claude Code features, plus a tested hooks setup for notifications because the built-in toggles don't fire. |
| [slide](./slide/) | `/slide` | Design | Turning content into a presentation | Turn any content into a polished presentation deck — a single self-contained HTML file in a Modern Swiss Editorial style, with live font, color, and transition toggles. |

## Installation

Install any skill:

```bash
git clone https://github.com/xinran-dwi/skills.git
mv skills/<skill-folder> ~/.claude/skills/
```

Then restart Claude Code and invoke with the slash command shown above.

See each skill's `README.md` for detailed usage instructions.

## Requirements

- [Claude Code](https://claude.ai/code) — CLI or desktop app
- Design skills (`design-exploration`, `design-inspect`) assume a **Next.js + Tailwind** project

## License

MIT
