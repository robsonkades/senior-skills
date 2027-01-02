# Investigate expiration, removal and recovery

## Separate the clock from the action

Identify the object and the event being investigated. A document property,
notification, deletion request, recovery attempt and permanent disposal require
different evidence. Preserve a redacted timeline before suggesting a change.

1. Inspect the document's `Expiração` and `Obsolescência` dates and when they
   were entered. Do not extrapolate a folder retention rule from a document date.
2. Compare [Gerenciar Documentos, sections 3.6 and 7](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/ged/utilizando-o-ged/gerenciar-documentos/).
   Section 3.6 suggests removal at expiration. Section 7 explicitly requires
   manual intervention for expiration and obsolescence. Do not promise automatic
   removal or execute deletion based on either date. Ask for the actual policy
   and evidence of any separate automation if the tenant expects disposal.
3. Check notification timing independently. The daily check uses dates matching
   the current day. Retroactive dates are skipped. The documented recipients
   are the author and creator, via the platform and email.
4. For a requested deletion, check the completion notification. Section 4.7
   describes a shared queue processing 14 items every 30 minutes in arrival
   order. Queue position affects completion. Never use the interval as a deadline
   or submit duplicate deletions to test progress.
5. For document recovery, inspect `Senior Flow > GED > Lixeira` only with
   authorized access to `res://senior.com.br/platform/ecm_ged/entities/documentsTrash`.
   Section 5 describes a tenant-wide listing and document restoration. Minimize
   evidence to the requested item. Verify its identity, destination and intended
   access before and after an authorized restore.

The [GED lifecycle description](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/ged/utilizando-o-ged/conceito/)
describes storage without a predefined expiry and the possibility of permanent
deletion after an unspecified period. Preserve that uncertainty. Do not assign
a universal recovery window or certify LGPD compliance from product behavior.

## Test apparent failures

| Observation                                     | Withhold the finding when                                                        | Minimum evidence                                            |
| ----------------------------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| A document remains accessible after its date    | Only the properties were set and no manual disposition occurred                  | Object, date, authorized policy and action history          |
| A notification is missing                       | The date was entered retroactively or the observer is neither author nor creator | Date set, entry time, recipient role and checked channels   |
| An item remains after deletion was requested    | Completion is pending in the shared queue                                        | Item, request time, completion notice or current state      |
| A removed document cannot be found in the trash | The observer lacks the required access or removal is incomplete                  | Item identity, deletion evidence and effective trash access |

For an audit, inspect `Histórico de ações` on the document. [Section 8](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/ged/utilizando-o-ged/gerenciar-documentos/)
lists editing, viewing, downloading and deletion. Record the observed action,
available actor and time evidence, and any gaps. Do not infer a complete chain
of custody, retention period or permanent erasure from an absent entry.
