# Reconcile delivery, batches and signature counts

Start with the exact operation and a redacted time range. Separate envelope
creation, notification delivery, the recipient's action and the report that
counts it. Reconcile the affected items before proposing another send.

## Trace a missing notification

1. Check the original send and signer eligibility. In the
   [earlier Gestão de Envelope, sections 4.4–4.10](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/gestao-de-envelope/gestao-de-envelope/),
   use `Ações` → `Histórico`. A saved draft waits for sending. Background PDF
   validation can fail after saving and prevent signature notifications.
   `Reenviar Assinatura` applies only to pending signatures.
2. In [Nova Gestão de Envelopes](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/nova-gestao-envelopes/),
   inspect the participant's channel, jurisdiction and pending action. Verify
   that a valid phone is configured and the tenant service is enabled for SMS
   or WhatsApp. Recurring reminders apply to pending signing actions and end
   on completion, cancellation or expiration. Record only masked channel data.
3. For a contingency link, check the entry point. [Gerar Link](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/gestao-de-envelope/gerar-link/)
   distinguishes the requester or a person granted access to the envelope
   from the requester-only collection path. [Acompanhar Assinatura](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/acompanhar-assinatura/)
   additionally specifies a pending signature, an eligible access path and
   `Visualizar` on `Gerar URL para Assinar` for the tracking button.
   Do not escalate rights or expose the URL to demonstrate availability.

## Select the batch mechanism

| Operation                                                                                                                                                                      | Check before proceeding                                                                 | Verify afterwards                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| [Caixa de Entrada](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/caixa-de-entrada/)                                       | Internal signer, batch `Editar`, up to 50 signatures at once, validation of eligibility | Compare eligible, confirmed and blocked items. Cancellation at confirmation completes none                     |
| [Envelope em Lote](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/envelope-em-lote/envelope-em-lote/)                      | Inspect the plugin, assignment by file name and folder contents at creation             | Match actual envelopes to the initial files. Inspect the per-minute plugin call limit if only part was created |
| [Envelopes em Lote via Importação CSV](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/envelope-em-lote/envelope-lote-csv/) | Confirm pilot access, permissions, base document and input contacts                     | Match each contact to its individual envelope before repeating any creation                                    |

The plugin path has no scheduled batch send or automatic inclusion of later
files or versions. In the inbox, `Recusar em Lote` asks for a reason and has
distinct eligibility rules. Signatures still waiting on the flow cannot be
refused there. Never act for the signer.

## Guard findings

| Investigate when                         | Withhold the finding when                                                     | Minimum evidence                                                                  |
| ---------------------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| A requested notification is absent       | Draft, failed PDF validation, pending turn or a different channel explains it | Variant, send state, validation, signer action, channel and timeline              |
| The tracking link button is missing      | Signature is no longer pending, or access path or right differs               | Entry screen, actor, envelope access, action and status                           |
| A batch count is short                   | An inbox item was ineligible or a file arrived after plugin batch creation    | Mechanism, original item list, eligibility results, execution window and outcomes |
| A report appears to omit completed items | The selected report excludes the origin, or date and status filters differ    | Report name, dates, filters, item type and origin                                 |

[Gestão de Assinaturas, sections 2.3–2.4](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/gestao-de-assinaturas/)
limits these report windows to 31 days. `Envelopes Quantitativos` excludes
collections. `Documentos Quantitativos` includes qualifying documents from
both paths. Two collected documents and two envelopes containing one and
three documents yield six documents but only two counted envelopes under
matching filters.
