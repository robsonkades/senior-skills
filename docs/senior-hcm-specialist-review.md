# Senior HCM specialist review

The [HCM specialist](../skills/senior-hcm-specialist/SKILL.md) at **1.2.0** covers
functional and technical questions about HCM. It uses the 6.10.4 baseline and
distinguishes Senior X products. Answers follow the user's language and preserve
Portuguese labels from official sources. The [catalog tests](../scripts/specialist-catalog.test.mjs)
check that the specialist remains independent.

## Product boundaries and evidence checks (1.2.0)

The trigger covers HCM-owned decisions and excludes changes confined to an external
system carrying HCM data. The entrypoint routes each decision directly to one guide,
including inventory maintenance. It separates functional research from implementation
and requires the applicable contract or project code before implementation.

The review checked three diagnostic exceptions against the official articles. A configured
return limit can explain a short query result, a union setting may override the situation
default, and a maintenance operation for an external ASO cannot prove PDF retrieval.
The inventory, reader and their tests remain available for research across modules.

## Research evidence

The module map and ranked inventory help locate relevant articles. The reader
retrieves one approved article at a time, with numbered excerpts and continuation
support. Before relying on a result, check the product, edition, article content
and applicability to the environment. An inventory match alone cannot establish
a product rule.

Earlier checks covered vacation management, training and bank-hours closing.
Those checks establish coverage of the retrieval workflow for the sampled topics.
A missing inventory match warrants a broader search of official sources. Treat a
missing or inaccessible contract as an implementation blocker.

## Reproduce the checks

Run `node --test "skills/senior-hcm-specialist/scripts/*.test.mjs"` from the repository
root. The tests cover inventory navigation, reader limits, redirects and out-of-scope
URLs. The [catalog review](senior-specialists-review.md) records the routing cases,
adversarial checks and limits of the results across all five packages.
