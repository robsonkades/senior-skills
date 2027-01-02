# Reconstruct deadlines and locate incident evidence

## Recalculate one task before reporting lateness

1. Read the effective task revision and the [SLA configuration](https://documentacao.senior.com.br/bpm/7.0.0/configuracoes/configurar-sla/).
   Record task start, expiration hours and advance notification hours
   separately. Both settings use whole hours. For dynamic expiration inspect
   the selected integer field and its actual value for this task.
2. Count only the configured working intervals, excluding configured holidays.
   A zero working-hours setting counts the full day. Record which intervals
   contributed to the total.
3. Inspect the current due date and any management adjustment in
   [Central de Tarefas](https://documentacao.senior.com.br/bpm/7.0.0/central-de-tarefas/).
   Changing one active deadline requires the applicable management permission.
   Changing the configured SLA for future requests requires process publication.
4. For role or group assignment, check the membership at notification time.
   Expiration notices can reach every member even before someone assumes the task.

**Control case from the SLA guide.** With Monday through Friday working hours
08:00–18:00 and no intervening holiday, eight hours starting Friday at 15:00
consume three hours Friday and five Monday. Expect Monday at 13:00. Recompute
with the tenant's actual calendar before applying this example.

## Locate the correct record

- Inspect [process health](https://documentacao.senior.com.br/bpm/7.0.0/processos/processos-habituais/)
  through `Ações > Eventos`. The indicator describes calls in the last seven
  days. Match process, activity, time and message to the affected request.
- [Gestão de Eventos](https://documentacao.senior.com.br/bpm/7.0.0/gestao-de-eventos/)
  requires `Visualizar` on `res://senior.com.br/platform/workflow/processes-errors-management`.
  Check the active and resolved views. `Ignorar` removes an item from the active
  list. **Stop before treating disappearance as proof of correction.** Verify
  the actual outcome before repeating any operation.
- Distinguish records from log detail. The [retention policy](https://documentacao.senior.com.br/bpm/7.0.0/politica-retencao/)
  specifies five years for tasks, processes, stages, documents and audit data,
  and seven days for external service, plugin and comparative stage logs.
  The [task center, section 4](https://documentacao.senior.com.br/bpm/7.0.0/central-de-tarefas/)
  cites 30 days for stage logs. The [plugin guide, section 6](https://documentacao.senior.com.br/bpm/7.0.0/conector/)
  also describes deletion of error logs after 30 days.
- [Process events](https://documentacao.senior.com.br/bpm/7.0.0/processos/)
  have a separate description of seven days of visibility, archival after
  30 days and eventual deletion. Preserve discrepancies. Request the record
  category, actual view and observed window before promising availability or
  recovery. Never infer the behavior of an undocumented interval.

## Guard the diagnosis

| Observable condition                                          | Suppress the finding when                                           | Minimum evidence                                          |
| ------------------------------------------------------------- | ------------------------------------------------------------------- | --------------------------------------------------------- |
| A task appears overdue                                        | The working calendar or authorized adjustment explains the due date | Start, hours or variable, calendar, due date and changes  |
| Someone who did not claim a task received an expiration alert | The recipient belonged to the assigned role or group                | Notification type, task assignment and membership         |
| A reported incident is absent from a green indicator          | It falls outside the indicator's window                             | Call timestamp, affected process and indicator period     |
| Stage detail is missing                                       | Access, filters or confirmed retention explain the missing view     | Actor, view, filters, date and applicable record category |

If evidence is incomplete, report the last verified state and identify the
single record that could distinguish a missed deadline, visibility issue or
unresolved incident.
