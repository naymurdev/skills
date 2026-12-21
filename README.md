# Linear

An independent Agent Skill for designing, building, and reviewing original web interfaces inspired by Linear's visual style.

## Install

Run this in your project and choose your agent when prompted.

```sh
npx skills add naymurdev/skills --skill linear
```

For Claude Code, target the agent directly with `-a claude-code`. For Codex, use `-a codex`. Add `-g` for a user-wide install.

## Use

In Claude Code, invoke `/linear`. In Codex, invoke `$linear`. You can also refer to the skill by name in a request.

> Use the Linear design skill to build a dark, compact dashboard for our incident tracker. Keep our current navigation and show working shortcuts on frequently used buttons.

> Use the Linear design skill to review our landing page. Check the feature layout, pill buttons, and small-screen typography.

[Read the full guide on skills.sh](https://skills.sh/naymurdev/skills/linear).

## UI Skill for Agents website

The SvelteKit app lives in [docs](docs/). The skill itself stays in [skills/linear](skills/linear/) and installs independently.

```sh
cd docs
npm ci
npm run dev -- --port 8317
```

Open [the directory](http://localhost:8317/) or [the Linear Taste playground](http://localhost:8317/linear/). Run `npm run check` to validate the components. Run `npm run build` followed by `npm run preview` to test the production site.

For static hosting, publish the generated `docs/build/` directory. Set `BASE_PATH=/skills` during the build if the site will live under `/skills/`.
