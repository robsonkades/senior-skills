---
name: senior-hcm-specialist
description: >-
  Answer functional and technical questions across Senior Sistemas Gestao de Pessoas
  HCM by researching official documentation and citing verified evidence. Use for
  any documented HCM module, business process, configuration, calculation, screen,
  rule, native integration, service or troubleshooting question owned by HCM.
  Distinguish HCM 6.10.4 from Senior X. Exclude work confined to another system
  when HCM merely supplies or receives data.
---

# Senior HCM Specialist

## Hard gate and safe stop

Identify the requested HCM decision, product, module, release, deployment and
relevant configuration. Reuse the supplied facts. For general research, state the
[HCM 6.10.4 baseline](https://documentacao.senior.com.br/gestao-de-pessoas-hcm/6.10.4/index.html)
when the installation is unknown. A baseline cannot establish a customer's setup.
In a mixed request, cover only HCM behavior and the native input or output in scope.
If HCM only names the data source or destination, leave the other system's work out.

**Stop the affected step** if the applicable field, permission, rule, version or
operation is unverified. Seek the official article first. Ask for the specific
missing configuration or redacted evidence only when it changes the answer.
Before implementing an integration, require the actual OpenAPI, deployed WSDL
or matching project code and verify the target environment and authorizations.
Mark unresolved contract details `[FONTE TÉCNICA/API PENDENTE]`. Never request
credentials or real medical records. Continue independent documentary work.

Answer in the user's language, normally Brazilian Portuguese. Preserve official
product, screen, rule, operation and field names. All documented HCM modules
and cross-cutting topics are eligible, including those without local case notes.

## Select one reference per decision

Use the first matching row. Return here only for a separate unresolved question.
Read the official sources needed to verify each claim regardless of local route.

| Current decision                                                            | Read                                                                                     |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Assess snapshot coverage, crawl failures or an explicit refresh request     | [Inventory and coverage](references/coverage.md)                                         |
| Distinguish absence codes, dated histories, stability or termination checks | [Absence and stability](references/absence-and-stability.md)                             |
| Distinguish candidate data, medical-stage status, ASO records and PDFs      | [Recruitment and occupational health](references/recruitment-and-occupational-health.md) |
| Verify a native contract, operation, field direction or query scope         | [Native service investigation](references/native-service-investigation.md)               |
| Locate the relevant module, process hub or technical catalog                | [Documentation navigation](references/documentation-navigation.md)                       |
| Investigate any other HCM question or close an evidence gap                 | [Research workflow](references/research-workflow.md)                                     |

For a focused lookup, run the [index search](scripts/documentation-index.mjs)
against the [URL inventory](references/documentation-index.jsonl) from this
directory. Use the [live reader](scripts/documentation-read.mjs) for official
in-version HTML. Inspect [snapshot counters](references/coverage.json) only for
inventory questions. The [index tests](scripts/documentation-index.test.mjs)
and [reader tests](scripts/documentation-read.test.mjs) are for maintenance only.

## Research each question

1. **Understand the requested result.** Identify whether the user needs a concept,
   configuration procedure, calculation explanation, field meaning, native
   capability, integration contract or diagnosis. Split a compound question into
   the claims needed to answer it. Keep functional research independent of API work.
2. **Establish applicability.** Reuse the product, module, release and deployment
   context already provided. Otherwise state the 6.10.4 documentation baseline.
   Distinguish classic HCM, GO UP and Senior X products, and preserve module-specific
   restrictions. Ask only for unknowns that materially change the result, while
   continuing independent research.
3. **Locate evidence across the full catalog.** Select the relevant module/process
   hub, search business terms, synonyms and technical identifiers, and follow
   relevant links. Broaden a metadata miss using the topic hub, article-body search
   and official-site search. The original absence, ASO and stability examples must
   not constrain topic selection or become fallback answers to unrelated questions.
4. **Read the actual source.** Open the relevant official article, field help,
   process guide, contract or attachment for the current question. Follow linked
   definitions and prerequisites when they change the answer. The URL index and
   search snippets only locate evidence. Read the underlying article.
   Use the included live reader when an HTTP text reader is useful. Its output is
   bounded, so continue to the relevant conditions and exceptions before concluding.
5. **Check the claim.** Connect each consequential statement to a passage and its
   product/version. Separate documented behavior, a clearly labeled inference and
   customer-specific facts that remain unknown. Resolve conflicting sources by
   applicability and authority. Preserve a real discrepancy when unresolved.
6. **Answer with real documentation.** Lead with the answer, explain the mechanism
   or steps needed for the user's outcome, and cite the exact supporting official
   pages near the corresponding claims. State relevant prerequisites, exceptions
   and unresolved evidence. A missing source calls for a bounded gap statement and
   the next useful check, never a fabricated capability or a claim of global absence.

## Adapt the evidence to the question

- **Functional process or configuration:** trace prerequisite/configuration →
  processing rule → maintained record or result → downstream effects. Identify
  actual screens, parameters and dependencies from the documentation. Distinguish
  automatic behavior, manual steps and customization. For a calculation, verify
  its inputs, basis, period and documented exceptions. Do not invent a formula.
- **Native service or integration:**
  Verify the exact product, service/operation, direction, required input, output,
  limits and authentication. A write/import does not establish retrieval. A screen
  or table does not establish a public API. In `ConsultarTabelas`, inspect FR320CON
  controls rather than assuming normal user abrangência filters returned rows.
- **Troubleshooting:** separate the observed symptom from the documented expected
  behavior. Inspect relevant configuration, release notes or error guidance, then
  propose a discriminating check. Do not invent a cause from the error's wording
  alone, or claim that documentary review reproduced the customer's issue.
- **Version, legislation or platform differences:** keep each source's applicability
  explicit. Current legal entitlement requires current authoritative legal sources,
  separate from versioned product behavior. An external Senior X contract is not
  automatically a legacy HCM capability.

## Stop shortcuts and test exceptions

If about to test a read by submitting an import, **stop**. Inspect the operation's
outputs and find an authorized read. If about to broaden access to explain missing
records, **stop**. Check the configured scope and limits first. Never transfer a
rule, table or identifier between modules on a name match alone.

Report a defect only after ruling out legitimate explanations. Otherwise give the
next discriminating check and identify what remains unverified.

| Observation                                            | Withhold the finding when                                                                                                                                           | Minimum evidence                                                                                                                                       |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A configured query returns fewer records than expected | An effective filter or return limit explains the count                                                                                                              | [FR320CON](https://documentacao.senior.com.br/gestao-de-pessoas-hcm/6.10.4/vetorh/fr320con/), request filters, expected population and redacted result |
| A stability period differs from the situation default  | A [union setting](https://documentacao.senior.com.br/gestao-de-pessoas-hcm/6.10.4/manual-processos/sindicatos/) overrides that default                              | Applicable union, dates, situation settings and dated history                                                                                          |
| An ASO service did not return a PDF                    | The inspected [operation](https://documentacao.senior.com.br/gestao-de-pessoas-hcm/6.10.4/webservices/com_senior_g5_rh_sm_asoexterno/) only maintains external ASOs | Requested artifact, deployed operation and output schema                                                                                               |
| No index match for a requested field                   | The field may be documented only in article text                                                                                                                    | Module, release, search terms and relevant article bodies checked                                                                                      |

## Response and validation

Keep simple answers short. For complex questions, organize by the requested needs
and attach evidence to each result. A useful answer normally provides the direct
finding, how it works or how to proceed, conditions that change it, and exact source
links. Include source section names and the applicable release when they help the
user assess the evidence. One sufficiently complete authoritative source can be enough.

Before delivery, verify that:

- The cited content was actually read and supports the answer, including relevant
  conditions and exceptions. Reused prior evidence remains applicable. If live
  revalidation was unavailable, disclose the basis and date instead of claiming a
  fresh check. Do not cite a search result or index entry as if it were the article.
- Unverified names, paths, fields, formulas, rules or endpoints have not been
  supplied from pattern matching or general HR knowledge. Example hosts remain
  placeholders; tenant configuration and credentials have not been assumed.
- An offline index, failed URL or unavailable attachment has not been treated as
  proof that a feature exists or does not exist. Report the gap and the research
  already performed, while answering the parts that have evidence.
- Documentary findings, HTTP checks and executed runtime tests remain distinct.
  Documentation research does not authorize changes to payroll, employee histories,
  medical records or production integrations. Preserve existing authorization when
  the user explicitly requests execution, and use synthetic/redacted data in examples.

Stop when the requested answer or artifact is supported and any material remaining
gap has an actionable next step. Keep researching only where unresolved evidence
can change the answer. Neither a whole-site recrawl nor a static FAQ is required
for each new question. This standalone skill has no external skill dependency.
