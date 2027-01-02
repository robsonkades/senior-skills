# Decide whether the envelope can change

Identify the originating screen and current state before choosing an action.
Confirm the target and saved document versions, actor, intended recipients and
whether any signature has occurred. Return the permitted next action, its effect
and the check that would confirm it.

## Choose the applicable path

- [Coleta de Assinatura](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/coleta-de-assinatura/)
  starts from a document marked `Publicado`. Requesting or canceling requires
  download permission. Email is mandatory in this path. After sending, this
  function cannot change signers or deadlines. Resend and cancellation require
  pending signatures. Treat repository access as an input and stop there.
- In [Gestão de Envelope](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/gestao-de-envelope/gestao-de-envelope/),
  check ownership or envelope access. For creation, review the title, signers,
  documents, notification channels and summary. `Salvar rascunho` preserves
  review time. `Enviar para assinatura` starts the send. Confirm the user's
  intention before crossing that boundary.
- For [Nova Gestão de Envelopes](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/nova-gestao-envelopes/),
  confirm `platform/sign/new_envelope_management` and `flow/contact/new_contact_service`,
  document creation access and contact registration permission when applicable.
  In `Gestão de Envelopes - Nova`, start with `Novo Envelope`. Check the selected
  jurisdiction, PDF versions and upload indicators. Allow at least 1.15 cm of
  free bottom margin. Then verify signers and settings. Use `Solicitante Solidário`
  only for the specified users or roles and rights.

For both management variants the documented default is 25 documents, expandable
to 100. Verify the actual tenant value. The earlier guide describes a support
request. The new guide describes tenant administrator configuration in PDL.
Do not recommend changing a tenant-wide setting to bypass an unexplained failure.

## Check rights and state before changing anything

The [permissions matrix](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/permissoes/)
distinguishes `Incluir` from `Editar` for `Gestão de Envelopes`. Creation alone
does not grant draft saving or sending. The matrix marks `Visualizar` as N/A
for this resource but the closing note requires viewing before editing. Stop
and request the effective permission screen if this changes the recommendation.
Never grant administrative access as a shortcut.

Use [the earlier management guide, sections 4.3–4.10](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/sign-studio/utilizando-o-sign/gestao-de-envelope/gestao-de-envelope/)
for these decisions in that interface.

- For an in-progress edit, retain at least one signer and one document.
  Once anyone has signed, remove no document. Remove only pending signers.
  Editing before anyone has signed can trigger new emails to everyone.
- Check the deadline against **creation**, even after an extension. The maximum
  is 240 days. For an expired envelope, `Alterar data de expiração` resumes the
  existing process. Duplicating an expired or canceled envelope
  creates a separate draft. Check the resulting identifier and state.
- Cancellation requires a reason and notifies all signers. Verify the authority
  and consequences first. Never cancel to test access.

## Guard findings

| Investigate when                                    | Withhold the finding when                                                   | Minimum evidence                                              |
| --------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------- |
| An authorized send control is unavailable           | Only `Incluir` is granted, or envelope access is missing                    | Variant, state, actor, effective action and envelope grant    |
| A removal expected to be permitted fails            | Someone signed, the signer completed, or the minimum contents would be lost | Variant, history and before/after counts                      |
| The requested extension appears valid but fails     | It was measured from the last edit or exceeds the creation-based window     | Creation date, attempted date, requested deadline and state   |
| PDF validation fails within the expected size limit | The PDF is unreadable, protected or violates another validation rule        | Actual tenant limit, file size, validation reason and variant |

In the earlier guide, validation runs after linking the PDF. The documented
per-file default is 20 MB, configurable up to 50 MB. Inspect the validation
result before concluding that a successful save means the PDF is ready.
