# Locate the authorization boundary

Identify the actor, environment, requested operation and last successful
step. Separate the user operating Connect, the caller invoking a REST flow
and the credential used by an action at its destination.

## Match the actor to the operation

- For interactive access, check [Usuários](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/usuarios/).
  User creation happens at the root tenant. Creating a subtenant requires
  `Supervisor` there. Inspect the actual assignment and the relevant permission
  matrix cell. Missing icons in a text extraction cannot prove a denial.
  Changed tenant assignments can require separate password resets, subject
  to the documented limit of three password changes per day.
- For interactive [MFA](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/mfa-multiplo-fator-autenticacao/),
  confirm the `Supervisor` configuration in `Ambiente de Gestão` and the user's
  registration status. Leave OTPs and enrollment material with the user.
- For inbound REST authorization, inspect `Tipo de Autorização do Serviço Web`
  and any `Nome do Cabeçalho` override in [Fluxo de Integração §4.1](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/fluxo-de-integracao/).
  Compare the configured header **name** and scheme with the sanitized request.
  Check the specific key mode below when selected.
- For outbound failures, identify the action, its [Credenciais](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/credenciais/)
  association and target permission. For [Cadastro DB](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/cadastro-db/),
  confirm the database registration and authorized operation separately.

## Trace a REST integration key

Apply [Chaves de Integração §§2–6](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/chaves-integracao/)
only to an existing REST flow using this mode.

1. Verify `Supervisor` or `Credenciador` for key administration, ownership,
   permitted subtenants and the key selected on the actual flow. Verify that
   the configuration took effect. The guide specifies `Salvar` then `Publicar`.
2. Distinguish token issuance from invocation. The documented invocation
   scheme is `CONNECT` in `Authorization` for this mode. Resolve any conflicting
   header configuration from the active contract before implementation.
3. Compare configured lifetime in seconds (maximum 24 hours) with the returned
   `expiresAt` in Unix milliseconds and the request time. Record times alone.
   A new issuance leaves the earlier token valid until expiry while the key
   remains active. Inactivation invalidates all its tokens immediately.
4. **Stop before key changes.** Inventory consumers and agree on recovery first.
   Deletion is irreversible. The creation screen displays Access Key and Secret
   once. Have the operator store them securely, outside code and chat.

## Check for false positives

| Condition to investigate                            | Legitimate exception                                        | Minimum evidence                                                        |
| --------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------- |
| An operator cannot edit a key                       | A subtenant may use a key shared by ROOT without editing it | Actor role, owner, scope and action                                     |
| Earlier token still works after replacement         | A fresh issuance alone leaves it valid                      | Auth mode, issue and expiry times, key state and test time              |
| Request omitted the usual token header              | A custom header is configured for this flow                 | Active revision, header configuration and redacted header names         |
| Downstream call denied after inbound authentication | The destination has its own credential and permissions      | Failing action, credential reference and sanitized destination response |

Report the narrowest verified correction and how to confirm it at the same
boundary. Never make the flow public or elevate a role to test a hypothesis.
