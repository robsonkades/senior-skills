# Reconcile execution before retrying

Treat acceptance, Connect completion and the destination effect as separate
observations. Start with one affected record. Keep the original run identifier,
time window, expected effect and sanitized correlation evidence together.

## Establish what ran

1. Identify the invocation mode. [Fluxo de Integração §§17–20](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/fluxo-de-integracao/)
   describes immediate HTTP 200 for asynchronous REST. A timeout or use of
   `Encerrar` also leaves prior external effects to be checked independently.
2. In [Monitoramento §§3.1–3.3](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/monitoramento/),
   open the integration's own list, filter by identifier, dates and status,
   then inspect start, finish, status and available lines. The general view
   covers the last ten executions. For a past flow, `Desenvolvedor` or
   `Supervisor` can use `Extrair Workflow` from the monitoring record.
   Request only a sanitized extract of the relevant actions.
3. Check the executed revision. For [Cloud versioning](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/versionamento/versionamento-de-integracoes/),
   `INFO:STAGING` marks development. Compare with the invocation and
   publication timeline. Keep the revision unresolved if records are partial.
4. Trace the last confirmed action and first unknown or failed action.
   Reconcile each affected destination record by the actual correlation or
   business identifier. For partial batches separate confirmed writes,
   confirmed omissions and unknown outcomes.

## Resolve gaps in the trace

- [Monitoramento §3.3.1](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/monitoramento/)
  describes routine removal of log lines while execution records remain.
  Up to two months is typical and can shrink under storage pressure.
- Check action-level `Desabilitar Logs` in [Fluxo de Integração §5](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/fluxo-de-integracao/)
  and subtenant [Parâmetros §4.1](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/parametros/).
  `ignoreDebug=S` is the default. `N` enables DEBUG. `ignoreInfo=S` suppresses
  INFO. Limit any authorized additional logging in duration and content, then
  restore prior settings. `dias.limpeza.logs` applies to On-Premise.
- For administrative changes, check [Histórico de Eventos](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/historico-de-eventos/).
  It requires `Supervisor`, has category-specific retention and exports only
  events loaded in the view.
- Distinguish an SMTP action from platform alerts. [Servidor de E-mail](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/servidor-de-email/)
  still describes failure notifications. [Notificações por E-mail](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/notificacoes-por-email/)
  reports that this alert configuration was discontinued in v1.6.0.
  Confirm the installed version, alert category and recipient before advising.

## Check for false positives

| Condition to investigate                      | Legitimate exception                                                 | Minimum evidence                                                      |
| --------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------- |
| HTTP 200 with no immediate destination record | Asynchronous processing may still be running                         | Invocation mode, matching run status and destination observation time |
| Execution appears without detailed messages   | Cleanup or suppressed logging                                        | Record date, status, action and subtenant logging settings            |
| Expected scheduled start is absent            | Active prior run at `Execuções Simultâneas` of one prevented overlap | Schedule, limit and previous start and finish                         |
| Missing alert despite a failed action         | Wrong alert mechanism or threshold for that release                  | Release, category, threshold, recipient and event window              |
| Retry proposed after timeout                  | The original write may already have succeeded                        | Correlated run, destination result and repeat policy                  |

## Decide whether to repeat

[Boas práticas](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/boas-praticas-em-integracoes-de-sistemas/)
recommends correlation, pending-item controls and delayed retries. Require proof
of the implemented controls before promising idempotency or automatic retries.

- **Already applied** — reconcile the existing result and skip that item.
- **Confirmed absent** — rule out pending execution, correct the cause, verify
  duplicate protection and authorization, then retry only the bounded set.
  Compare counts and identifiers before and after.
- **Unknown, partial or in progress** — withhold replay of unresolved items.
  Request the missing destination receipt, execution extract or contract.
  Never rerun the whole batch merely because its caller timed out.
