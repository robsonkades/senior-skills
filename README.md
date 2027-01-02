# senior-skills

The catalog contains **five independent skills** for Senior HCM, GED, SIGN, Senior Connect
and BPM. Use them to investigate product behavior, verify configurations and troubleshoot
integrations using official documentation. The CLI installs them in Claude Code and Codex.

[npm package](https://www.npmjs.com/package/@senior-skills/cli) ·
[HCM business analysis guide](docs/hcm-business-analysis.md) ·
[Releases](https://github.com/robsonkades/senior-skills/releases)

## Requirements

- Node.js **22.18 or newer**, with npm.
- Git and access to the skill registry described below.
- Claude Code or Codex to use the installed skills.

## Install the CLI

```bash
npm install --global @senior-skills/cli
senior-skills --version
senior-skills --help
```

The package name is `@senior-skills/cli`; the executable is `senior-skills`. This step installs
the CLI. The next sections explain how to download skills into your project or user configuration.

You can also run it through npx:

```bash
npx --yes @senior-skills/cli --help
```

When using npx, replace `senior-skills` in the examples below with
`npx --yes @senior-skills/cli`.

### Access the skill catalog

The CLI package is public on npm. Its default `official` registry downloads skills from
`https://github.com/robsonkades/senior-skills.git`, which is currently private. Your GitHub
account needs access to that repository, and Git must be authenticated over HTTPS.

Check that your Git credentials can read it:

```bash
git ls-remote https://github.com/robsonkades/senior-skills.git HEAD
```

If access is denied, request repository access and configure your Git credentials. If you already
have an authorized checkout, you can use it as a [local registry](#run-from-source).

## Install your first skill

From your project's root directory, preview and install the HCM specialist for Codex.

```bash
senior-skills install senior-hcm-specialist --agent codex --project --dry-run
senior-skills install senior-hcm-specialist --agent codex --project
senior-skills list --agent codex --project
```

For Claude Code, use the same commands with `--agent claude`. Use `--agent all` to target both
supported agents. The five specialists have no dependencies or suggestions. To install all
five in a project, list them explicitly.

```bash
senior-skills install senior-hcm-specialist senior-ged senior-sign senior-connect senior-bpm --agent all --project
```

Choose the installation scope explicitly:

| Agent       | Project installation (`--project`) | Default user installation (`--global`) |
| ----------- | ---------------------------------- | -------------------------------------- |
| Codex       | `.agents/skills/`                  | `~/.codex/skills/`                     |
| Claude Code | `.claude/skills/`                  | `~/.claude/skills/`                    |

Project installations record resolved versions in `skills.lock`. If your working folder has no
project markers, add `--project-root .` to select it explicitly. To make a skill available across
your projects, replace `--project` with `--global`.

`CODEX_HOME` and `CLAUDE_CONFIG_DIR` override each agent's user configuration directory; global
skills go into its `skills/` subdirectory.

## Use a skill in your agent

Start an agent session in the project where you installed the skill and ask for it by name.
For example, provide your available customer notes and use this request:

```text
Use senior-hcm-specialist to investigate how absence history is recorded
in HCM 6.10.4. Check the official documentation for a native read operation.
Explain its prerequisites and any evidence still needed for this installation.
Respond in Brazilian Portuguese.
```

Skill instructions and templates are maintained in English; request the language you need for
your deliverables. Supply known products, modules, versions, source documents and the outcome
you want from the session. Unknown information can remain open for investigation.

### Choose an entry point

Install the skill that matches your current task, using its name in the installation command:

| What you need to do                                  | Start with                                                     |
| ---------------------------------------------------- | -------------------------------------------------------------- |
| Answer HCM questions from official documentation     | [senior-hcm-specialist](skills/senior-hcm-specialist/SKILL.md) |
| Check documents, access, versions or expiration      | [senior-ged](skills/senior-ged/SKILL.md)                       |
| Investigate envelopes, signers or signature evidence | [senior-sign](skills/senior-sign/SKILL.md)                     |
| Design or troubleshoot a Senior Connect flow         | [senior-connect](skills/senior-connect/SKILL.md)               |
| Model or diagnose a BPM 7.0.0 process or task        | [senior-bpm](skills/senior-bpm/SKILL.md)                       |

Choose the specialist that owns the requested action. For example, a mapping change in a Senior
Connect flow carrying HCM data needs only the Connect specialist. Add the HCM specialist when
the request also needs an HCM rule or native operation verified. Each specialist installs alone.
For integration implementation, provide the applicable contract or project code without secrets.
The [specialist review](docs/senior-specialists-review.md) includes routing cases and checks.

The [HCM guide](docs/hcm-business-analysis.md) shows how to split a request involving
multiple products and record the evidence for each decision.

### Search the manual and read a live article

Each specialist includes a local page index and an independent Node.js reader.
Search works offline. Reading an official HTML article needs HTTPS access to
`documentacao.senior.com.br`. No browser or tenant credentials are needed.
For example, run these commands from the GED package directory.

```bash
node scripts/documentation-index.mjs search "permissoes de acesso"
node scripts/documentation-index.mjs search "permissoes de acesso" --read
node scripts/documentation-read.mjs "https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/ged/utilizando-o-ged/permissoes/" --find "herança"
```

GED, SIGN, Connect and BPM support `--read` to open the first ranked result.
HCM uses separate search and read commands. On all five, check the section,
prerequisites and exceptions before citing the article. If a page is missing or
requires a diagram, review the official source directly or ask for the relevant
excerpt. A title or search result alone cannot establish behavior.

## Manage installed skills

Use the same agent and scope you selected when installing:

```bash
# Find skills and inspect their metadata.
senior-skills search senior
senior-skills info senior-hcm-specialist

# Preview an update, then apply it.
senior-skills update senior-hcm-specialist --agent codex --project --dry-run
senior-skills update senior-hcm-specialist --agent codex --project

# Remove the named skill when you no longer need it.
senior-skills uninstall senior-hcm-specialist --agent codex --project
```

`update` updates installed skills. To update the CLI itself, run
`npm install --global @senior-skills/cli@latest` if you installed it globally.

Use `senior-skills <command> --help` for command options. Authoring commands include `create`,
`validate` and `publish`; `registry` manages catalog sources.

### Configuration and troubleshooting

Configuration and caches live in `~/.senior-skills`; `SENIOR_SKILLS_HOME` overrides that location.
Disable update notices with `--no-update-check` or `SENIOR_SKILLS_NO_UPDATE_NOTIFIER=1`.

| Situation                               | Next step                                                                                                           |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| The official registry is unreachable    | Check [repository access](#access-the-skill-catalog), then run `senior-skills doctor`.                              |
| No agent is detected                    | Run `senior-skills agents`; use `--agent codex` or `--agent claude` to select your intended destination explicitly. |
| The CLI reports “Not inside a project”  | Run from your project root or pass `--project-root .` to select the current folder.                                 |
| You want to inspect local setup offline | Run `senior-skills doctor --offline` to skip registry connectivity checks.                                          |

## Run from source

With repository access configured:

```bash
git clone https://github.com/robsonkades/senior-skills.git
cd senior-skills
npm ci
npm run build
npm run senior-skills -- --help
```

To use the catalog from your checkout, register its **absolute path**. Replace the example path
below with yours, such as `C:/git/senior-skills` on Windows. Run these commands from the checkout:

```bash
npm run senior-skills -- registry add local "/absolute/path/to/senior-skills" --kind local
npm run senior-skills -- info senior-hcm-specialist --registry local
npm run senior-skills -- install senior-hcm-specialist --registry local --agent codex --project --dry-run
```

The last command previews an installation into the checkout itself. Select another destination
with `--project-root <path>`, and remove `--dry-run` when you are ready to install.

## Development and catalog maintenance

The seven packages under `packages/` provide the CLI, domain, infrastructure, registries,
installer and agent adapters. Run all required checks before delivering a change:

```bash
npm run verify
```

Skills live in `skills/<name>/`, with `SKILL.md`, `skill.yaml` and supporting resources.
Keep each skill's description equal in its entrypoint and manifest. When packaged skill content
changes, bump its version, regenerate the index and verify:

```bash
npm run registry:build
npm run verify
```

Follow [AGENTS.md](AGENTS.md) for development rules, the
[skill format](docs/skill-format.md) for manifests and the
[eight quality pillars](docs/skill-quality-pillars.md) for skill improvements. Adding a sixth
skill requires an explicit scope decision.

Licensed under [Apache-2.0](LICENSE).
