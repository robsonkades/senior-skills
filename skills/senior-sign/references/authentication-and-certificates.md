# Decide which signing prerequisite applies

Identify the participant's action, signing method, jurisdiction, channel and
session. Use the signer's own redacted observations. Never ask for a PIN, token,
signing URL, photo, certificate file, identity document or private key.

## Check eligibility before changing authentication

1. Check [Leitura Obrigatória](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/leitura-obrigatoria/).
   When enabled, the signer must open and traverse all pages and confirm
   reading for each required document. Both signing and refusal can remain
   disabled until those confirmations are complete.
2. Inspect the fields assigned to this participant in the
   [Editor de Campos](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/assinatura-de-documento/editor-de-campos-de-assinatura/).
   Check required values without collecting their contents. For the individual
   [Assinatura de Documento](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/assinatura-de-documento/assinatura-de-documento/)
   path, verify any required additional fields before signing or refusing.
   The refusal screen asks for a reason and applies the appropriate authentication.
3. Check the configured method. In the documented electronic token path a code
   lasts 30 minutes. For an internal signer already logged in to Senior X in
   the same browser, the token can be omitted. Certificate signing dispenses
   with email token confirmation. For an external signer in the token path,
   inspect the configured notification channels and issuance time.

## Resolve feature availability

- [Nova Gestão de Envelopes](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/nova-gestao-envelopes/)
  describes A1 only, while [Certificado Digital](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/certificado-digital/certificado-digital/)
  documents an A3 pilot requiring an active `Agente Desktop`. Confirm the
  tenant release, enrollment, valid certificate type and local agent status.
  If unresolved, stop before recommending either method as available.
- [Assinatura com Certificado Digital](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/certificado-digital/assinatura-com-certificado-digital/)
  requires the individual signing link. Certificate signing is unavailable
  through the inbox batch action described there. Preserve the required
  authentication method when choosing the path.
- For `Reconhecimento Facial`, check tenant enablement, photo registration
  status, envelope method and jurisdiction. [Agenda de Contatos](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/agenda-de-contatos/)
  limits this option to Brazil in multi-jurisdiction environments. The new
  management guide lists a login prerequisite, while the
  [facial recognition guide](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/reconhecimento-facial/)
  ties login to Senior X notifications. Request the redacted channel, active
  variant and observed requirement before treating a missing login as a cause.

## Guard findings

| Investigate when                                              | Withhold the finding when                                                              | Minimum evidence                                                     |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| A signer cannot act despite eligibility                       | A document still needs reading confirmation or a mandatory field is empty              | Individual path, method, per-document confirmations and field states |
| A token was expected but never prompted                       | Same-browser internal session, certificate or configured facial authentication applies | Actor type, session, method and channel                              |
| A3 is missing despite a request for digital signing           | Pilot or environment availability is unconfirmed, or a batch action was used           | Variant, pilot evidence, link path and agent status                  |
| An authentication step appears to require an unexpected login | The channel requires login or the applicable guides conflict                           | Variant, method, channel and sanitized prompt                        |

## Verify only the claim requested

The [Verificador de Autenticidade](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/verificador-de-autenticidade/)
uses the process ID for SIGN electronic signatures. Compare the actual documents,
participants and statuses. Refused processes are also retrievable. For Brazilian
certificate signatures the guide specifies a government validator. State the
documented route without uploading a user's document. Report a validation
result only from matching evidence. Leave legal conclusions outside this check.
