# Verify the document side of an integration

## Locate an incoming attachment

Use the [GED attachment integration article](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/ged/utilizando-o-ged/recursos/)
to reconcile an expected document with the repository.

1. Obtain evidence of the published configuration and a new request using it.
   Resolve destination variables for that request. A target folder may be
   created only when integration occurs.
2. Verify `Assunto`, `Publicar Documento`, `Autor` and `Permissão para visualizar`.
   For visibility, the article labels a choice `Informar usuário` but describes
   selecting a role. Check the actual tenant control and selected principal
   before deciding who should see the document.
3. With `A cada atividade tratada`, changes and removals at successive steps
   can propagate to GED. With `Na conclusão da solicitação`, expect the files
   only at the final step. Compare the resulting item and visibility at the
   applicable time. Leave process design outside this investigation.

## Check a signature request initiated in GED

For [Coleta de Assinatura](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/ged/utilizando-o-ged/coleta-de-assinatura/),
check `Publicado` and download permission before `Coletar Assinaturas`. Verify
the required email before sending. This action cannot subsequently change
signers or deadlines. Reissuing a notification or canceling requires a pending
signature. Cancellation also requires download permission. Verify authorization
and the exact document before any external send or cancellation.

For [Fluxo de Assinatura](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/ged/utilizando-o-ged/fluxo-de-assinatura/),
verify the GED tracking entry point, pending signature and `Visualizar` on
`Gerar URL para Assinar` before expecting `Gerar Link`. Keep live links out of
evidence. Stop at the document-side result, without managing the envelope.

## Distinguish versioned download contracts

[APIs de Download](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/ged/api-download/)
documents two `ecm_ged` operations using `documentVersionId`. Check whether the
[separate certificate PDF](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/ged/novo-certificado-assinatura/)
is deployed. Never include presigned URLs in the report.

| Need                                     | Documented operation                | Conditions to verify                                                                                                 |
| ---------------------------------------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Individual file                          | `requestDocumentVersionDownload`    | `downloadUrl` for the document. Optional `downloadSummaryUrl` requires a signed document and completed envelope.     |
| Signed document and certificate together | `requestDocumentVersionDownloadZip` | Permissions, PDF, `SIGNED` or `DIGITAL_SIGNATURE` and completed process. The `downloadZipUrl` is valid for 24 hours. |

The ZIP article calls the action asynchronous and describes synchronous creation.
Preserve both statements. Do not infer polling, callbacks or retry semantics.
The [API overview](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/ged/utilizando-o-ged/informacoes-apis/)
points to additional documentation. Before implementing, require the deployed
OpenAPI or actual project code. Mark unverified routes, authentication, schemas,
limits, errors and delivery guarantees `[FONTE TÉCNICA/API PENDENTE]`.

## Test apparent failures

| Observation                            | Withhold the finding when                                                                      | Minimum evidence                                                   |
| -------------------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Destination or document missing        | The configured publication point has not been reached or the actor lacks visibility            | Published revision, request start, stage, resolved path and viewer |
| Cancellation unavailable               | No signature is pending or the actor lacks download rights                                     | Document, actor, permission and pending status                     |
| No signing link action                 | The entry point, permission or pending condition is missing                                    | Screen, actor, action grant and status                             |
| No certificate URL                     | The document is unsigned, the envelope is incomplete or the separate PDF change is unconfirmed | Version, rollout evidence, both statuses and sanitized response    |
| ZIP duration differs from expectations | The observation concerns grouped UI downloads instead of the versioned operation               | Channel, operation, timestamps and redacted result                 |
