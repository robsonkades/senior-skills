# Trace a value through a Connect flow

Start with one sanitized record. Write down the trigger, selected path, value
producer, transformation, consumer and expected result. Compare the first
divergence before changing a mapping.

## Select the trigger and completion condition

Use [Fluxo de Integração §§4, 15, 17–19](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/fluxo-de-integracao/).

| Need                                | Inspect                                                                                    | Consequence                                                                    |
| ----------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| A caller needs the completed result | Synchronous REST URL, timeout in seconds and last action executed on each path             | The caller waits. A successful response can use that last value.               |
| A caller can reconcile later        | Asynchronous REST URL and correlation evidence                                             | The immediate HTTP 200 acknowledges the call. Establish completion separately. |
| Periodic processing                 | JOB, six scheduling parameters, configured time zone, duration and `Execuções Simultâneas` | At the default limit of one, an overlapping scheduled start is prevented.      |

Treat concurrency changes as a design decision. Before increasing the limit,
establish how overlapping runs select records and prevent duplicate effects.

## Follow the actual branch

1. Open `Mapa de Ações` to locate alternate branches and `Fluxo de Ações` to
   inspect order within a level. Check disabled actions and locate the producer
   by its configured name. For REST inputs, distinguish `body`, `headers`
   and `params`.
2. Trace `IfAction` both ways. True continues to the next action. False enters
   `Fluxo Alternativo` and normally ends the calling level when that branch
   finishes. Inside a `ForAction` this can skip the rest of one iteration.
   At the root it can end the flow. For an explicit `GoToAction`, check the
   named target, uniqueness and termination before recommending a jump.
3. Check whether the consumer expects text or an object. A text replacement
   between `#` delimiters can be empty when the action is missing or did not
   execute. In supported conditional inputs, `get(identificador)` retrieves
   the object. A text replacement cannot preserve a map as an object.
4. Record the expected output and actual last action for each reachable path
   before relying on any synchronous return value.

See [Fluxo de Integração §§5–11 and 13–15](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/fluxo-de-integracao/).

## Choose the mapping operation

- Check [De/Para](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/de-para/)
  and the specific [Ações](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/acoes/).
  `FromToAction` looks up a value by key. `FromToByValueAction` looks up a key
  by value. Verify collection and direction with one known pair. Do not infer
  uniqueness or missing-key behavior from the action name.
- For a shared dynamic value, check the [Parâmetros](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/parametros/)
  entry and its `#nome_do_parametro#` reference. Check other consumers before
  changing a shared setting. [Sequências](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/sequencias/)
  provide counters. Require separate proof for duplicate prevention.

## Check for false positives

| Condition to investigate                    | Legitimate exception                                       | Minimum evidence                                                             |
| ------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------- |
| A mapping returns a key instead of a value  | The configured lookup intentionally runs in reverse        | Action type, direction, known pair and expected destination field            |
| A mapped value is empty                     | Producer intentionally skipped on this branch              | Input, branch result, producer trace, expected pair and consumer requirement |
| An action following a condition did not run | False path ended that level                                | Action map, condition result, nesting level and jump targets                 |
| Successful response differs by branch       | Different last values are allowed by the caller's contract | Mode, contract, executed paths and redacted responses                        |

Validate a matching and a nonmatching record against the intended contract.
Keep test writes isolated and reconcile their effects before any rerun.
