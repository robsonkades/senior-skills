# Resolve effective authority and task assignment

Identify the precise operation, actor, tenant, process ID and task. Keep the
right to initiate or edit separate from assignment of a particular task.

## Check authorization

1. Inspect [configured roles](https://documentacao.senior.com.br/bpm/7.0.0/configuracoes/permissoes/).
   `BPM Usuário` handles tasks. `BPM Solicitante de Processos` can also open
   requests. `BPM Administrador` has broad access. **Stop before granting
   administration as a workaround.** Check the exact action and resource first.
2. For a [published process](https://documentacao.senior.com.br/bpm/7.0.0/permissoes-novo/),
   locate `res://workflow.com.br/custom/workflow/process/{ID}` with the actual
   process ID. Inspect the actor's effective action there. A process owner
   retains the ability to start and edit that process independently of role
   grants.
3. On a shared or imported process, also inspect [ownership restrictions](https://documentacao.senior.com.br/bpm/7.0.0/configuracoes/proprietario-do-processo/)
   imposed by the originating tenant before proposing edits or transfer.

## Predict the next responsible actor

Use the [assignment mechanism](https://documentacao.senior.com.br/bpm/7.0.0/configuracoes/mecanismo-atribuicao/)
on the actual task. Reconstruct the handoff from the preceding task.

| Mechanism                                  | Expected behavior and check                                                                                                                     |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `Usuários do papel` or `Usuários do grupo` | The preceding actor selects an eligible person. Check the recorded selection.                                                                   |
| `Papel` or `Grupo`                         | The role or group receives the task. Check membership and who first assumed it.                                                                 |
| Process variable                           | Use its value sent to the form. A later form edit can differ. Variables bound to a `Lista de objetos` cannot serve as the assignment mechanism. |
| `Usuário Aplicação Externa`                | The application must respond. Do not bypass the assignment with a manual response.                                                              |

For [shared tasks](https://documentacao.senior.com.br/bpm/7.0.0/tarefas-em-espera/),
look in `Tarefas em Espera` before takeover and the claimant's pending tasks
afterward. For [additional participants](https://documentacao.senior.com.br/bpm/7.0.0/processos/participantes-das-solicitacoes/),
choose one supported arrangement. `Usuário em Cópia` can assume the responsible
actor's task. `Usuário Substituto` can act when the task returns to the requester.
The two settings cannot be enabled together. After takeover check any process
input that depends on the responsible actor's identity.

## Test the suspected mismatch

| Observable condition                        | Suppress the finding when                                    | Minimum evidence                                           |
| ------------------------------------------- | ------------------------------------------------------------ | ---------------------------------------------------------- |
| A user edits despite no apparent role grant | They own the process                                         | Process ID, owner, effective action and actor              |
| An eligible member sees no waiting task     | The mechanism selected an individual or the task was claimed | Assignment, membership, preceding choice and history       |
| A substitute can view but cannot assume     | The current step belongs to someone other than the requester | Participant setting, requester and current task assignment |
| A manual response is unavailable            | The designated actor is an external application              | Published mechanism and task actor                         |

For any proposed access change, specify the smallest proven action. Verify the
intended actor and an excluded actor with authorized test identities. Record
expected and observed access separately.
