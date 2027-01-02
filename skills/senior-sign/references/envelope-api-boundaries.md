# Verify an envelope integration before implementation

**[FONTE TÉCNICA/API PENDENTE]** Request the applicable OpenAPI or actual project
code for the target revision before implementation. Stop if unavailable or
incomplete for the requested action. Use the manual to identify the documented
operation and ask a specific question. Never manufacture a route, parameter,
event subscription, retry rule or success response.

## Identify the operation and side effect

Check the caller, tenant, active management variant, operation version and
intended result. Compare the redacted request with the
[API guide for Nova Gestão de Envelopes, sections 3–6](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/gestao-de-envelope/apis-nova-gestao-envelopes/).
The guide dates `newEnvelope` v1 deprecation to 12 September 2025. Version 2
requires `Accept: application/json;seniorx.version=2`. Verify the actual header
before applying these distinctions.

| Intended v2 operation           | Documented decision                                          | Verify                                                                         |
| ------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| Review before sending           | `newEnvelope` defaults to `draft: true` when omitted         | `DRAFT`, no signing flow and no signer notifications                           |
| Create and send immediately     | `newEnvelope` with `draft: false` needs no existing ID       | Confirm authorization for immediate contact and reconcile the created envelope |
| Send a saved draft              | Supply its existing `id` and `draft: false` to `newEnvelope` | Follow that same envelope and check the resulting history                      |
| Change an already sent envelope | Check the permitted changes under `editEnvelope` v2          | Confirm the targeted ID and preserve signers who have signed                   |

Before the send, compare the intended document version and ordering against
`documentsVersions`. Each document entry uses `documentVersionId` and
`envelopePosition` starting at 1. Signer sequencing uses `orderSign`.
A document can be added after draft creation. Recheck it before sending.
A valid `contactUserId` causes saved contact data to override manually supplied
signer details. Resolve discrepancies before reaching a real recipient.

For [the earlier management API](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/gestao-de-envelope/apis-gestao-envelopes/),
`addEnvelopeResponsible` requires tenant ADMIN and `Editar` on
`res://senior.com.br/platform/ecm_ged/add_envelope_responsible`. Verify the
current responsible user and access to each target envelope. Do not transfer
these privileges to other operations or elevate a caller to make a call pass.

## Block unsafe migration and replay

- The [migration table in section 8](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/nova-gestao-envelopes/)
  lists `documentBatchFinished` as both unchanged and excluded from migration.
  It also maps the earlier `envelopeSigned` to `envelopeFinished` and
  `userSignedEnvelope` to `envelopeSigned`. Stop before mapping a consumer
  by name. Require the deployed producer version, actual event contract,
  redacted sample and subscription configuration.
- Confirm the base URL, authentication and scopes, request and response
  schemas, required fields, errors, quotas and applicable delivery, ordering,
  deduplication and retry guarantees. Treat unknown guarantees as unresolved.
- On timeout, inspect the original request evidence and resulting envelopes.
  Never issue a second creation until the first effect and safe replay
  conditions are established. Reconcile recipients and history after any
  authorized test using synthetic data.

## Guard findings

| Investigate when                                       | Withhold the finding when                                    | Minimum evidence                                                            |
| ------------------------------------------------------ | ------------------------------------------------------------ | --------------------------------------------------------------------------- |
| A caller expected sending but no notification followed | The v2 call created a draft or delivery is still unverified  | Version header, draft setting, ID presence, returned state and history      |
| A signer differs from manual input                     | A referenced contact supplied the effective values           | Redacted contact reference, supplied fields and effective contact data      |
| A consumer reports a missing event                     | Variant, migration mapping or subscription remains uncertain | Producer revision, event contract, subscription and correlated observations |
| A request appears to have failed                       | The caller timed out before observing a possible effect      | Request trace, matching envelope history and target-side result             |

Report the supported operation, observed difference and next verification.
Preserve the technical gap label for every missing artifact. Reviewing a
contract or example supplies no evidence that a live call succeeded.
