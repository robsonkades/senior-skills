# Trace a form field from configuration to the observed view

Establish the process revision, form identifier and version, task, actor, view
and actual field name. Treat form content, interface generation and executor
as separate facts. Use redacted values.

## Select the applicable form

| Evidence in the process                                                                             | Check                                                                                                                                                                                                         |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [ECM](https://documentacao.senior.com.br/bpm/7.0.0/processos/)                                      | Match the selected form and version across the tasks. Inspect the task's hidden, read-only and required settings. Flow settings take priority over consistency rules affecting visibility or required status. |
| [Interface WEB](https://documentacao.senior.com.br/bpm/7.0.0/configuracoes/execucao-interface-web/) | Check the process consultation URL separately from each task URL. Use HTTPS. The consultation view is read-only and may expose only information suitable for all its viewers.                                 |
| [Interface Web Hospedada](https://documentacao.senior.com.br/bpm/7.0.0/formulario-hospedado/)       | Confirm support activation and the form version selected at each step. Match process variable names exactly to HTML field names.                                                                              |

**Stop before changing a shared form.** The [ECM editor](https://documentacao.senior.com.br/bpm/7.0.0/configuracoes/formularios-ecm/)
can save and publish selected processes automatically during a form version
update. Identify every selected process and obtain authorization for that scope.
For section changes, review which tasks use the section and confirm republication
after adding a field.

The [new interface guide](https://documentacao.senior.com.br/bpm/7.0.0/nova-interface-do-formulario/)
announces loss of access to the earlier interface from 31 December 2024, while
its FAQ says older forms remain without updates. Preserve this discrepancy.
Obtain the active interface and executor from the tenant. An administrator's
confirmed interface upgrade is irreversible.

## Locate the first divergence

1. Compare the stored field name, type and value with the binding used by the
   active task. For an ECM object list inspect its child fields. Hiding all
   children can hide the entire list and the add control.
2. Check [variable order and visibility](https://documentacao.senior.com.br/bpm/7.0.0/configuracoes/variaveis-do-processo/).
   The default task summary shows the first three configured fields. Expand
   details and inspect the visibility options before claiming data loss.
3. Apply the [participant visibility policy](https://documentacao.senior.com.br/bpm/7.0.0/configuracoes/visibilidade-variaveis/).
   In the ECM participation-based mode, check fields visible in tasks the
   participant handled using the modeled hidden setting. Form visibility
   rules do not determine that policy.
4. For an [external data source](https://documentacao.senior.com.br/bpm/7.0.0/configuracoes/fonte-de-dados-externa/),
   verify the root object and mapped fields. Nested object fields cannot be
   extracted by this source. The 2,048-character limit applies to generated
   filters. For a [table source](https://documentacao.senior.com.br/bpm/7.0.0/configuracoes/fonte-de-dados-tabelas/)
   renamed after binding, remap references and republish within authorization.

## Guard the diagnosis

| Observable condition                    | Suppress the finding when                                         | Minimum evidence                                                            |
| --------------------------------------- | ----------------------------------------------------------------- | --------------------------------------------------------------------------- |
| A field is absent from the task summary | It appears under details or the visibility policy excludes it     | Actor, task, view, order and effective visibility                           |
| A form rule appears ignored             | The modeled task overrides that visibility or requirement         | Active form, rule, task setting and observed result                         |
| An ECM list cannot be seen              | All children were intentionally hidden                            | Child settings, task, form version and list binding                         |
| A second process changed with the form  | It was selected for automatic update and publication              | Selected processes, previous and current form revisions, publication record |
| A lookup returns no usable field        | The returned field is nested outside the source's supported shape | Redacted response shape, root, mapping and generated filter                 |

Verify with a newly opened request using the intended actor. Compare the same
field across input, task and resulting view before recommending a wider change.
