# Identify and promote the intended revision

Establish deployment type, tenant, flow, intended revision and consumers.
[Versionamento de Integrações §§1–4](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/versionamento/versionamento-de-integracoes/)
documents this lifecycle for Cloud and excludes On-Premise standalone. For a
standalone environment, obtain the actual deployment and recovery procedure
before advising a change.

## Predict the affected revision

| Operation in Cloud           | Result                                                                          | Check before proceeding                                                            |
| ---------------------------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `Salvar`                     | Updates `staging` and leaves `main` in use                                      | Verify the development changes against the published flow                          |
| `Publicar`                   | Replaces `main` with `staging` and keeps the previous publication in `historic` | Confirm tested revision, affected endpoints, scheduled consumers and authorization |
| `Restaurar Versão Publicada` | Replaces `staging` with `main`                                                  | Preserve any development work that would be overwritten                            |
| `Restaurar` from history     | Replaces `staging` with the selected historical version                         | Compare and retest before a separate publication decision                          |

1. Use [Diferenças entre versões](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/versionamento/diferencas-entre-versoes/)
   to inspect changed actions, additions and removals. Check references to
   target credentials, endpoints and parameters independently.
2. Identify what actually ran. A scheduled JOB uses `main`. A REST call can
   select the development or published URL. In the matching monitoring view,
   `INFO:STAGING` identifies development. Verify a complete record before
   interpreting an absent indicator as publication.
3. Test changed paths with isolated destinations. A development revision
   alone provides no evidence of destination isolation.
4. After an authorized publication, check history, message, actor and date.
   Compare a representative new execution with the tested result. If recovery
   is needed, inspect the chosen prior revision, restore into development and
   verify before publishing. Reconcile prior writes separately.

## Move records between environments

[Exportação e Importação de Registros](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/exportacao-e-importacao-de-registros/)
describes individual and grouped exports. Related records are excluded.
Imports create missing records and replace existing ones.

- Inventory target conflicts and preserve the existing configuration securely.
  Keep exports containing credentials out of chat and source control.
- Resolve prerequisites in the documented suggested order, starting with
  credentials, then servers, parameters, mappings, sequences and integrations.
  Reuse verified target dependencies where appropriate.
- Compare associations after import. The documented email server example
  leaves the credential blank when it is missing on the target. Verify each
  binding before the first run. Stop before any unapproved overwrite.

## Check for false positives

| Condition to investigate                              | Legitimate exception                                | Minimum evidence                                                |
| ----------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------------------- |
| Saved edits are absent from a scheduled run           | JOB still uses the published version                | Deployment, diff, publication time and execution time           |
| Restored behavior is absent from a published endpoint | Restoration changed only development                | Selected history entry, staging comparison and invoked revision |
| A version selector is unavailable                     | Documented Cloud feature on a standalone deployment | Deployment type, installed release and screen                   |
| A dependency is absent from an export                 | The export contains only the selected record        | Export scope, required associations and destination inventory   |
