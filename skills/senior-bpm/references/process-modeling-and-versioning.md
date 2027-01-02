# Select the process model and verify the active revision

Identify the request to compare before opening the editor. Keep the saved
definition, published definition, attached form version and revision used by the
request separate. Retain a sanitized before-state for any authorized change.

## Trace one path

1. In [Primeiros passos](https://documentacao.senior.com.br/bpm/7.0.0/getting-started/),
   start from `Senior Flow > BPM > Processos`. For a new process check whether a
   template fits. `BPM em branco` requires a title and category.
2. Choose the [simplified model](https://documentacao.senior.com.br/bpm/7.0.0/processos/simplificado/)
   for sequential forward/backward steps only. If a choice changes the path,
   use the BPM model. Draw one `Início`, connect each `Atividade` and represent
   every required terminal path with `Fim`. Multiple endings are allowed.
3. At each [Decisão](https://documentacao.senior.com.br/bpm/7.0.0/processos/),
   record the user choice or process variable, its observed value and the next
   activity. For each alternative give the actor, input and expected successor.
   Use an actual flow export and a specific source for any claim about parallel
   paths, joins or ordering. The article alone does not establish a BPMN gateway
   taxonomy.
4. Verify who may start the published process. For each branch, compare an
   authorized test request's recorded path against the expected successor.
   Check one terminal state and one alternate path when applicable.

## Decide what will change

- [Salvar and Publicar](https://documentacao.senior.com.br/bpm/7.0.0/processos/)
  have different effects. Save to preserve edits without exposing them in
  operation. Publishing saves outstanding edits and applies the definition to
  new requests. Review the entire pending change before publication. Running
  requests keep the version in force at their start.
- **Stop before converting.** [Converter para BPM](https://documentacao.senior.com.br/bpm/7.0.0/processos/simplificado/)
  cannot be reversed. Verify the need for branching, the source model and
  authorization. After conversion save the flow, update the form version to
  the latest listed version in the process information, save, then publish and
  save the flow within the approved scope.
- For [import conflicts](https://documentacao.senior.com.br/bpm/7.0.0/configuracoes/importar-processo/),
  compare each existing data source, external service and plugin configuration
  with its incoming definition. Record whether to ignore a conflict, create a
  version or overwrite. Preserve existing settings when replacement is unproven.
  Check assignment substitutions separately. A replacement user must belong to
  the same tenant.

## Decide whether to report a defect

| Observable condition                      | Suppress the finding when                                                         | Minimum evidence                                                        |
| ----------------------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| A changed path is missing in operation    | Only saved, or the request started before publication                             | Saved and published revisions, publication time, request start and path |
| A branch appears to select the wrong task | The effective user choice or variable selects that task under the active revision | Decision definition, value at decision time and recorded successor      |
| The editor lacks branching controls       | The flow uses the sequential simplified model                                     | Process type and required path                                          |
| Imported settings differ from the file    | The recorded conflict decision retained the existing setting                      | Import preview, conflict choice and resulting definition                |

For example, after publication compare one request opened earlier and one
opened later with the same decision input. A split along that time boundary
is expected. Investigate the published definition if the later request still
takes an unexplained path.
