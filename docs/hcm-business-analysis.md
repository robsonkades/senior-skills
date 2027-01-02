# Investigating an HCM request

Start with the business outcome, the relevant HCM product and release, and the evidence
already available. For an incident, preserve a redacted example, its effective date and
what the user observed. Ask only for facts that would change the next decision.

## Choose the specialist for each decision

| Question to resolve                                              | Specialist                                          | Evidence to bring back                                                   |
| ---------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------------ |
| Which HCM rule, record, calculation or native operation applies? | [HCM](../skills/senior-hcm-specialist/SKILL.md)     | Module, release, official article and applicable settings                |
| Which integration action or mapping ran?                         | [Senior Connect](../skills/senior-connect/SKILL.md) | Flow revision, input, branch, output and observed destination result     |
| Which process task or form was active?                           | [BPM](../skills/senior-bpm/SKILL.md)                | Process version, request start, form version, actor and task history     |
| Who can access the document and which version is published?      | [GED](../skills/senior-ged/SKILL.md)                | Document state, role, folder path and effective permissions              |
| Which participants actually signed or refused?                   | [SIGN](../skills/senior-sign/SKILL.md)              | Management variant, assigned actions, chronological evidence and outcome |

For a change confined to a Connect mapping, use Connect alone even when the record comes
from HCM. If the underlying employee rule is disputed, investigate it separately in HCM.
Pass only the relevant confirmed facts between investigations. Each package works independently.

## Example requests

```text
Use $senior-hcm-specialist to check whether the native operation we found can
read the requested employee history in HCM 6.10.4. Identify the documented
outputs, prerequisites and the evidence needed from this installation.

Use $senior-connect to trace one anonymized record through the published flow.
Compare the expected mapping with the executed actions and identify what must
be verified at the destination before retrying.
```

## Record the result

Keep one working document in the team's preferred format. Record the requested outcome,
applicable product version, confirmed behavior, exact sources and remaining decisions.
Distinguish the person from the employment relationship, the effective date from the
processing date, and receipt from completion. Record any exception that changes the finding.

For implementation, verify the applicable OpenAPI, deployed WSDL or actual code against
the target environment. Require the appropriate contract for each interface. Keep secrets
and personal data out of examples. Record checks actually performed, what remains untested
and the next evidence needed to resolve any discrepancy.

The [specialist review](senior-specialists-review.md) covers decision boundaries and
adversarial examples. The [HCM review](senior-hcm-specialist-review.md) explains the
documentation inventory and research limits.
