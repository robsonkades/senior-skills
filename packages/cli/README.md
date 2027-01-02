# senior-skills

Install and manage the five independent Senior specialists for Claude Code and Codex.

Package: `@senior-skills/cli`. Executable: `senior-skills`. Requires Node.js 22.18 or newer.

```bash
senior-skills --help
senior-skills search senior
senior-skills install senior-ged --agent all --project --dry-run
senior-skills install senior-ged --agent all --project
senior-skills info senior-connect
senior-skills list
```

Choose any combination of `senior-hcm-specialist`, `senior-ged`, `senior-sign`, `senior-connect`
and `senior-bpm`. Each installs independently. Use `--global` for user-wide installation or
`--project` for the current project.

Configuration lives in `~/.senior-skills`, or the directory set by `SENIOR_SKILLS_HOME`.
Use `--no-update-check` or `SENIOR_SKILLS_NO_UPDATE_NOTIFIER=1` to disable update notices.

Source and development instructions: [senior-skills](https://github.com/robsonkades/senior-skills).
