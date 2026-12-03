# Vendored Skills: Sources, Versions and Licenses

These skills were copied from public GitHub repos on 26 November and 3 December 2026, after a read-through for unsafe instructions, hooks and network calls. Each folder keeps its original LICENSE file.

| Skill folder(s) | Repo | Commit | License | Author |
| --- | --- | --- | --- | --- |
| `emil-design-eng`, `animate`, `animate-expo`, `animation-performance`, `animation-vocabulary`, `apple-design`, `ask-emil`, `ask-sonner`, `break-ui`, `choreograph`, `find-animation-opportunities`, `gestures`, `improve-animations`, `learn-taste`, `mobile-native`, `pick-ui-library`, `prototype`, `remove-animations`, `review-animations`, `write-swift` | [emilkowalski/skills](https://github.com/emilkowalski/skills) | `64eb3de` | MIT | Emil Kowalski |
| `impeccable` (plus `.claude/agents/impeccable-*.md`) | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `2fc5e14` | Apache 2.0 (see NOTICE.md) | Paul Bakaus |
| `design-taste-frontend` | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | `d1a2bb4` | MIT | Leonxlnx |
| `hallmark` | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | `04977e1` | MIT | Nutlope |
| `ui-ux-pro-max` | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | `9ef93c0` | MIT | nextlevelbuilder |
| `scroll-world` | [oso95/scroll-world](https://github.com/oso95/scroll-world) | `71cc36d` | MIT | oso95 |
| `diagram-design` | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | `8a6398c` | MIT | Cathryn Lavery |
| `frontend-slides` | [zarazhangrui/frontend-slides](https://github.com/zarazhangrui/frontend-slides) | `9906a34` | MIT | Zara Zhang |
| `clone-website` | [JCodesMore/ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) | `14085f8` | MIT | JCodesMore |
| `better-ui`, `better-typography`, `better-layout`, `better-colors`, `better-motion`, `better-writing`, `better-accessibility`, `better-interface`, `interface-review`, `explain-interface`, `break`, `variant`, `state-machine`, `build-design` | [jakubkrehel/skills](https://github.com/jakubkrehel/skills) | `672ae44` | MIT | Jakub Krehel |
| `unslop` | [heydamir/unslop](https://github.com/heydamir/unslop) | `620163e` | CC BY 4.0 | Damir Sokolovsky ([@heydamir](https://x.com/heydamir)) |

## What runs, and what doesn't

- **Impeccable:** `scripts/impeccable` downloads a checksum-verified engine binary from the repo's GitHub Releases on first run. The repo's auto-run hooks (`.claude/settings.json` in the source repo) were **not** copied, so nothing runs on edit or stop. Turn them on per project with `/impeccable hooks on`. If the binary can't run, the skill falls back to reading its `reference/` files.
- **Taste:** needs Node 22+ and Chromium (both present in cloud sessions). Its scripts run locally. `photos.mjs` and `icons.mjs` fetch public images and icons from Wikimedia Commons, jsDelivr and GitHub. The skill declares its own Stop hook that runs `scripts/gate.mjs` only while the skill is active and a `.taste-skill/` build exists.
- **Unslop:** `scripts/snapshot.mjs` loads the page you point it at (with Playwright) to save a copy. `story.mjs` uses ffmpeg for before/after videos.
- **Emil Kowalski:** instructions only, no scripts.

- **Hallmark:** `scripts/sloplint.mjs` runs locally. `scripts/imagegen.mjs` calls `api.together.xyz` only when `TOGETHER_API_KEY` is set. Its edit-time hook (`scripts/install-hook.mjs`) is opt-in and was not installed.
- **UI/UX Pro Max:** `scripts/search.py` is pure Python over the skill's own CSV database; no network.
- **Scroll World:** generates video through Higgsfield and Monid, which charge per clip; it interviews the user first. Its `allowed-tools: Bash, Read, Write, Edit, AskUserQuestion, Skill` line was removed from the installed copy so normal permission prompts stay on.
- **Frontend Slides:** asks before deploying to Vercel or exporting a PDF.
- **Diagram Design:** local Python scripts for export and checks; an optional MCP server that is not configured.
- **Jakub's skills, clone-website:** instructions only.

Not copied: Impeccable's builds for other editors (Cursor, Codex, Gemini...), the Taste repo's README images, and Unslop's `agents/openai.yaml`.

## Updating

Re-clone the repo, diff it against the folder here, and read the diff before copying it over. A skill is instructions future agents will follow, so never update one blind.

```bash
git clone --depth 1 https://github.com/emilkowalski/skills /tmp/emil
```

```bash
diff -r /tmp/emil/skills/emil-design-eng .claude/skills/emil-design-eng
```
