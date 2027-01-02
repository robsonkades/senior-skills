# Reconstruct the intended signing sequence

Build a redacted list of each participant's assigned action, order, eligibility
and recorded outcome. Ask whether the intended result requires every listed
signer or the first qualifying signature. Preserve that requirement when
proposing a change.

## Choose participants and sequence

1. Confirm the envelope's jurisdiction. [Multijurisdição](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/assinatura-de-documento/multijurisdicao/)
   describes Brazil and Colombia in a shared tenant. Each envelope uses one
   jurisdiction. Only compatible contacts and options apply. Check the accepted
   identification types without collecting the identifiers.
2. For [Agenda de Contatos](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/agenda-de-contatos/),
   confirm the new management pilot, feature availability and access. A group
   can contain contacts from multiple jurisdictions. Inspect the actual
   envelope selection before claiming that a contact record disappeared.
   For [Sincronização Foundation](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/sincronizacao-foundation/),
   verify pilot availability, Brazilian jurisdiction and the record's validation
   result. Limit the investigation to the SIGN contact received.
3. In [Nova Gestão de Envelopes, section 5.2](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/nova-gestao-envelopes/),
   check `Fluxo de Assinatura` and the action assigned to each participant.
   Keep notification and permission settings separate from the order.

| Intended participation                          | Decision in the new interface                                                                                                                     |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Signature, representative, witness or validator | With the flow enabled, review `Ordem` for each participant who signs                                                                              |
| `Receber em cópia`                              | Expect a copy after completion and no signing position                                                                                            |
| `Receber em cópia - antes de assinar`           | Expect a copy before signing starts and no signing position                                                                                       |
| `Assinar pioneiramente`                         | With at least two signers, the first signature can finish the envelope. Ordering pioneers requires at least two participants assigned this action |

For the [earlier management interface, section 4.1.1](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/gestao-de-envelope/gestao-de-envelope/),
an enabled sequential flow permits repeated order values. Preserve intentionally
shared positions. Do not infer the same behavior for another variant.

## Test the outcome before reporting a defect

| Investigate when                                    | Withhold the finding when                                      | Minimum evidence                                                     |
| --------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------- |
| A group member expected to sign is missing          | The contact is incompatible with the chosen jurisdiction       | Group membership, applicable document type and envelope jurisdiction |
| The order control is disabled for a supposed signer | Flow disabled, copy action, or only one pioneer in that action | Screen, flow setting, assigned actions and counts                    |
| Two participants share an order value               | The earlier interface allows the intended shared position      | Variant, actual values and requested sequence                        |
| The envelope finished before everyone signed        | Pioneer completion applies or a participant refused            | Participant count, actions, chronological outcomes and final state   |

For example, two pioneers and a copy recipient can yield one signature and a
finished envelope. Verify the first signer and the copy action. If the business
requires both signatures, report the mismatch between the configuration and
that requirement separately from any product defect.

Use [Consulta de Documentos Assinados](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/consulta-documentos-assinados/)
to distinguish `Pioneiro - Não assinado`, `Pioneiro - Assinado`, refusal and
copy results by process ID. Confirm `Visualizar` on
`res://senior.com.br/platform/ecm_ged/consult_signed_documents`. A
[refusal can close the process](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/assinatura-de-documento/assinatura-de-documento/).
Record which people actually signed before claiming agreement.
