# Verify what crosses a BPM process boundary

Trace a single published step from configured input to observed outcome.
Keep external repository, envelope, personnel and integration platform
administration out of scope. Use only the relevant section below.

**Implementation gate.** Obtain the applicable OpenAPI or actual project code
before implementing an integration. Match the deployed operation, direction,
authentication, permissions, field types, errors and limits to the process
revision. Request redacted evidence of delivery, ordering, duplicate handling
and retries where relevant. Stop and mark missing evidence
`[FONTE TÉCNICA/API PENDENTE]`. Never infer endpoints or copy tokens from logs.

## Trace a document or signing handoff

1. In the [document integration](https://documentacao.senior.com.br/bpm/7.0.0/integracoes/integracao-ged/),
   inspect the enabled process setting, resolved destination and variables,
   author and viewing permissions. A new folder may appear only at integration
   time. Determine whether publication occurs at each handled activity or
   at request completion. Confirm the process was published for new requests.
2. For [signature steps](https://documentacao.senior.com.br/bpm/7.0.0/integracoes/integracao-sign/),
   verify both GED and SIGN integrations and `A cada atividade tratada`.
   Exclude WEB forms and application users for this integration. Require a PDF
   marked mandatory in the flow. An optional file, an attachment-tab file or a
   requirement imposed only by a consistency rule does not qualify.
3. Place the signing task immediately after the attachment step. Its responsible
   actor becomes the signer. Require the attachment field only at the intended
   creation step and keep it read-only or hidden afterward. Later edits cannot
   update the documents in the created envelope.
4. Inspect `Habilitar verificação de assinatura`. By default the process can
   advance without a signature. With verification enabled, completion releases
   the step even on refusal. **Stop before equating advancement with acceptance.**
   Compare the actual outcome against the business requirement. If acceptance
   is essential, require proof of how the process distinguishes refusal before
   recommending a downstream action.

## Match data direction to the component

| Boundary                                                                                                    | Evidence and decision                                                                                                                                                                                                                                                  |
| ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [External service](https://documentacao.senior.com.br/bpm/7.0.0/configuracoes/servicos-externos/)           | Require HTTPS and verify GET or POST against the provider contract. Match input and output fields. List and array responses are unsupported here.                                                                                                                      |
| [Object list sent outward](https://documentacao.senior.com.br/bpm/7.0.0/lista-de-objetos-em-integracoes/)   | Check whether this is an external service or a listed compatible plugin. External service list subfields cannot use constants or execution variables. Sending a list does not establish response support.                                                              |
| [Plugins](https://documentacao.senior.com.br/bpm/7.0.0/conector/)                                           | Identify the version and mode. Standard parameters are predefined, dynamic parameters configurable and asynchronous delivery proceeds without waiting for an immediate response. Check execution history before any replay.                                            |
| [Preconfigured personnel process](https://documentacao.senior.com.br/bpm/7.0.0/integracoes/integracao-hcm/) | For the documented HCM Senior X flow, verify the external form addresses and variables from deployment. The process editor cannot change these settings.                                                                                                               |
| [Webhook](https://documentacao.senior.com.br/bpm/7.0.0/webhooks/)                                           | Match the exact event and subscribed participant. A new request and a completed task have different events. Verify the event-specific fields and receiver evidence before claiming delivery.                                                                           |
| [Third-party task](https://documentacao.senior.com.br/bpm/7.0.0/integracoes/sistemas-terceiros/)            | Separate query by process key and status from the response to an external application task. The latter requires the application's key. Examples and descriptions alternate between `processInstanceID` and `processInstanceId`. Resolve casing from the real contract. |

For [updateSubjectsName](https://documentacao.senior.com.br/bpm/7.0.0/integracoes/api-bpm/),
verify two user records for the same person and permission on
`res://senior.com.br/platform/workflow/alter-subjects`. The documented operation
transfers requests and tasks, leaves substitute and copy fields unchanged and
limits the batch to 100 `subjects`. Do not use it as a general reassignment
shortcut. Validate one authorized case before considering a batch.

## Guard the diagnosis

| Observable condition                         | Suppress the finding when                                                    | Minimum evidence                                                            |
| -------------------------------------------- | ---------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Destination is absent                        | The configured publication point has not been reached                        | Process revision, path variables, publication mode and request state        |
| An attachment is missing from signing        | The file was optional, in the attachment tab or required only by a form rule | Field origin, PDF type, flow requirement and adjacent steps                 |
| Process advanced without a positive result   | Checking was off or refusal completed the envelope                           | Published setting, step history and correlated signing outcome              |
| No immediate response is visible             | The plugin is asynchronous                                                   | Plugin configuration, invocation trace and destination outcome before retry |
| A transferred user's copy assignment remains | The operation excludes that field                                            | Operation, original assignment type and before/after record                 |

For an authorized test, reconcile one expected outcome and one applicable
exception against the same request. Stop any replay until both the earlier
effect and the destination's duplicate protections have been established.
