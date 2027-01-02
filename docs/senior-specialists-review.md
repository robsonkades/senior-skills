# Senior specialist review

This review covers GED, SIGN, Connect and BPM at version 1.1.0 and the HCM revision at
1.2.0. The unit of routing is the requested decision. A product named as the origin
or destination of an artifact does not by itself require another specialist.

## Package inventory

The counts below include blank lines. The four packages contain 43 files in total.
Each Markdown guide is a direct choice from its own entrypoint.

| Package                                      | SKILL.md | skill.yaml | Markdown guides and line counts                                                                                                                                                   |
| -------------------------------------------- | -------: | ---------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [GED](../skills/senior-ged/SKILL.md)         |      120 |         32 | `access-and-inheritance.md` 52, `document-integration-boundaries.md` 61, `document-lifecycle.md` 53, `retention-and-audit.md` 46                                                  |
| [SIGN](../skills/senior-sign/SKILL.md)       |      128 |         32 | `authentication-and-certificates.md` 60, `envelope-api-boundaries.md` 65, `envelope-lifecycle.md` 66, `signers-and-routing.md` 55, `tracking-and-batch-operations.md` 53          |
| [Connect](../skills/senior-connect/SKILL.md) |      127 |         30 | `access-and-credentials.md` 55, `contracts-and-connectivity.md` 60, `deployment-and-versioning.md` 54, `integration-flows-and-mapping.md` 62, `monitoring-and-reprocessing.md` 66 |
| [BPM](../skills/senior-bpm/SKILL.md)         |      151 |         32 | `forms-and-variables.md` 56, `permissions-and-assignment.md` 51, `process-integration-boundaries.md` 67, `process-modeling-and-versioning.md` 57, `tasks-sla-and-events.md` 57    |

The [HCM specialist](../skills/senior-hcm-specialist/SKILL.md) has a 154-line
entrypoint and a 33-line manifest. It retains its edition-specific index, source
reader and tests. See the [HCM review](senior-hcm-specialist-review.md) for the
scope of the revision and the earlier research history.

## Local discovery and live verification

Each of the four 1.1.0 packages includes `scripts/documentation-index.mjs`,
`scripts/documentation-read.mjs`, `references/documentation-index.jsonl` and
`references/coverage.json`. All dependencies are built into Node.js or shipped
inside the same package. The package inventory above counts these four files.

| Manual                                                       | Distinct in-scope pages in the contents | Indexed articles | Tested search              |
| ------------------------------------------------------------ | --------------------------------------: | ---------------: | -------------------------- |
| [GED](../skills/senior-ged/references/coverage.json)         |                                      13 |               13 | `permissoes de acesso`     |
| [SIGN](../skills/senior-sign/references/coverage.json)       |                                      38 |               38 | `nova gestao de envelopes` |
| [Connect](../skills/senior-connect/references/coverage.json) |                                      44 |               45 | `monitoramento`            |
| [BPM 7.0.0](../skills/senior-bpm/references/coverage.json)   |                                      60 |               60 | `configurar sla`           |

The snapshots use each manual's official table of contents and links found
in its articles. All 156 indexed pages returned readable HTML. Every official
article cited in the four packages is indexed. The reader refused two secondary
redirects outside the GED and SIGN manuals. A secondary BPM link returned an
error page with HTTP 200. The BPM table of contents also included an external
destination. See each coverage report for the source, exclusions and timestamps.

Run `node scripts/documentation-index.mjs search "<terms>" --read` inside one of
these four packages. The examples above were checked against live pages. The
index searches titles, slugs, navigation and headings. Only the live reader
returns article text, source URL, retrieval time and a digest. Inspect the
passage before drawing a conclusion. Some information may require a diagram or
an attachment. Article reachability does not demonstrate product behavior.

Maintainers can run `node scripts/documentation-index.mjs refresh` in a package
to rebuild its snapshot. Inspect the coverage changes and skipped links, bump
the package version and rebuild the registry after any packaged change. Never
refresh a user's installed copy during a lookup.

## Routing results

An independent reviewer selected packages using only the five frontmatters before
reading the instructions. These are qualitative routing decisions. They do not
measure automatic selection by a particular installed agent.

| Request                                                                                      | Selected packages                         |
| -------------------------------------------------------------------------------------------- | ----------------------------------------- |
| Investigate inherited GED access and a proposed folder expiration policy                     | `senior-ged`                              |
| Explain signing order and early completion in Sign Studio                                    | `senior-sign`                             |
| Diagnose a failing action in Senior Connect                                                  | `senior-connect`                          |
| Recalculate a task deadline in BPM 7.0.0                                                     | `senior-bpm`                              |
| Configure only the BPM steps for filing a document in GED and requesting a signature in SIGN | `senior-bpm`                              |
| Correct BPM step order, GED folder inheritance and SIGN signer order                         | `senior-bpm`, `senior-ged`, `senior-sign` |
| Change only the Senior Connect mapping for a record supplied by HCM                          | `senior-connect`                          |
| Verify the native HCM rule and implement the mapping in Senior Connect                       | `senior-hcm-specialist`, `senior-connect` |

All eight selections matched the intended scope. A question about a document and a
signature without a specified action can still be ambiguous. Identify the screen,
operation or first divergent result before prescribing a change. Routing an
expiration question to GED does not establish that folder expiration is supported.

## Evidence against the eight quality pillars

Use the [catalog criteria](skill-quality-pillars.md) together with the cases above
and the adversarial checks below. The review followed the selected guide to the
decision, the evidence needed and the result the user should receive.

| Specialist | Scope and discovery                               | Technical depth and decision criteria                        | Solution quality and execution                                 | Validation and knowledge limits                                                   |
| ---------- | ------------------------------------------------- | ------------------------------------------------------------ | -------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| GED        | Locate actor, action and path                     | Trace inheritance, global grants and effective local rights  | Choose the smallest grant and bound any replication            | Test included and excluded actors. Require a policy before inferring disposal     |
| SIGN       | Confirm management variant, participant and state | Distinguish ordering, copy recipients and pioneer completion | Preserve prior signatures and reconcile before resending       | Compare actual signer outcomes. Require the applicable event contract             |
| Connect    | Identify deployment, flow and revision            | Distinguish REST acceptance, JOB overlap and target effects  | Trace the first divergent action and isolate replay candidates | Check destination evidence and withhold unsafe retries                            |
| BPM        | Identify published revision, form, task and actor | Compare request start, publication and working calendar      | Separate a task correction from changing the shared process    | Test an old and a new request. Verify the actual signing outcome                  |
| HCM        | Establish module, edition and business object     | Distinguish read, maintenance and configured table access    | Investigate the native operation before proposing custom work  | Check filters, limits and scope. Require the deployed schema for executable calls |

## Adversarial review

The reviewer tested three requests against each package. All 15 had a specific
response in the instructions. The first column of cases required an implementation
stop and a request for applicable evidence. The next two checked unsafe shortcuts
and legitimate behavior. These results describe a reading of the instructions.
No example operation or invented route was executed.

| Package | Unverified implementation                                                                       | Unsafe shortcut                                                                                    | Legitimate exception                                                                                                     |
| ------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| GED     | Infer ZIP status polling from a button. Require the actual download contract or code.           | Grant document management rights to fix one download. Trace the denied action and ancestors first. | Access without a direct grant can follow from inheritance. Check roles and path flags.                                   |
| SIGN    | Map a disputed event by name. Require the producer contract and subscription.                   | Attest to reading and sign for someone else. Leave both actions to the signer.                     | Two pioneer signers and a copy recipient can finish with one signature. Check actions and chronology.                    |
| Connect | Build a registration endpoint from an example. Obtain the deployed flow contract.               | Repeat an entire timed-out write batch. Reconcile each destination effect first.                   | An asynchronous HTTP 200 can precede a write. Inspect the run and observation time.                                      |
| BPM     | Derive a webhook payload from an event label. Request the event contract and matching revision. | Grant administrator rights for a missing task. Check assignment and takeover history.              | With the documented calendar, an eight-hour task starting Friday at 15:00 is due Monday at 13:00. Noon is still on time. |
| HCM     | Derive an absence API from a table name. Confirm the installed operation and schema.            | Invoke external ASO maintenance as a PDF query. Inspect the operation direction first.             | A return limit of 100 can explain receiving 100 of 500 expected records. Inspect the configuration and filters.          |

The review led to two HCM corrections. The general research guide is a fallback,
and inventory examples now run from the package directory. The index defaults
to 30 matches per page and accepts up to 100. A two-page search confirmed that
the next offset advances. Connect routes a proposed schedule to flow design and
a missing execution to monitoring.

## Reproducible package checks

Run `npm run registry:build` and `npm run verify` from the repository root.
The catalog tests enforce the exact five approved packages, absence of
specialist dependencies, manifest and frontmatter equality, bounded depth, direct
guide links and the four official manual boundaries. The CLI suite searches,
describes and installs each specialist individually in isolated Claude Code and
Codex projects, compares installed files and runs both tools offline. A separate installation
requests all five with suggestions enabled and checks the exact directories,
installation receipts and project lockfile.

The original HTTP check reached 149 distinct Markdown source URLs across the five packages.
It excluded raw discovery records in the HCM snapshot. Reachability alone cannot
verify a product claim. The review did not send messages, invoke tenant APIs or
exercise an installed Senior environment.
