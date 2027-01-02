# Verify the interface before implementation

Identify the caller, Connect component, direction and receiving system.
For each hop, match the deployed contract or code to the environment and
revision. Keep authentication material and sensitive payload values redacted.

## Identify what the integration does

| Requested operation                           | Documented mechanism                                                                                                                                                    | Verify before building                                                                                      |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Expose a database query over REST             | [Consulta API](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/consulta-api/)                                       | Actual endpoint, authorized query, bound inputs, database permissions and approved result fields            |
| Periodically send a query result to a partner | [Envio de Dados via REST ou SOAP](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/envio-de-dados-via-rest-ou-soap/) | Schedule, query scope, encoding, destination authorization and acceptance criteria                          |
| Forward a REST request to a SOAP service      | [REST para SOAP](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/rest-to-soap/)                                     | Inbound method and authorization, XML template, target WSDL, outbound authentication and success/error tags |
| Process a sequence of actions on request      | [Fluxo de Integração](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/funcionalidades/fluxo-de-integracao/)                         | Actual flow URL, header overrides, execution mode, branch outputs and error behavior                        |

The manual's example addresses and payloads cannot identify a customer's
deployed route. An authorization on the incoming REST request establishes
no permission at the SOAP or database destination.

## Obtain the REST flow contract

Use [Ferramentas Autodocumentação §§2–4](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/auto-documentacao-para-integracoes/).
The documented prerequisites specify v1.7.0 and `Desenvolvedor` permission.
Check availability on the target release before giving these steps.

1. For one REST integration, obtain `Exportar OpenAPI` from its row. The top
   button exports all integrations. Keep the request scoped to the relevant one.
2. Inspect `Gerenciar Documentação` for body, URL parameters, headers, response
   codes, response bodies and schemas. `Extrair Documentação das Ações` finds
   inputs but requires the developer to complete types and requiredness.
3. Compare every consequential attribute with the active revision and both
   counterpart contracts. Record the origin, transformation, target, type,
   presence rule and disposition of an invalid value. Keep unknowns explicit.
4. Verify a valid input and an invalid one in an authorized isolated test.
   Confirm the observed response, error mapping and destination effects.
   `Executar Fluxo` can invoke an integration. Do not use it for inspection.

## Isolate a connectivity issue

In the [On-Premise deployment](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/infraestrutura/implantacao-onpremise/),
the backend runs on customer infrastructure and the interface remains in
Cloud CONNECT. Identify the machine initiating each connection. Check the
applicable [network direction](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/infraestrutura/liberacao-de-rede/),
DNS, allowed destination, HTTPS certificate and effective
[Truststore](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/senior-connect/gestao-da-colecao-de-certificados/).
Separate the backend domain certificate from trust in the destination's
certificate. Avoid blanket firewall changes or disabled TLS validation.

## Check for false positives

| Condition to investigate                               | Legitimate exception                                  | Minimum evidence                                                 |
| ------------------------------------------------------ | ----------------------------------------------------- | ---------------------------------------------------------------- |
| Extracted input has no type or required flag           | Extraction still needs manual completion              | Export revision, editor state and actual code or source contract |
| Browser succeeds while the flow cannot reach a service | Different origin, route or trust configuration        | Deployment, direction, backend observation and redacted error    |
| REST call reaches Connect but destination rejects it   | Separate destination authentication or SOAP error tag | Inbound result, outbound configuration, WSDL and redacted reply  |

**[FONTE TÉCNICA/API PENDENTE]** Stop implementation until applicable OpenAPI
or actual code is available. Ask for the missing contract fragment, WSDL,
authorized schema, event definition, error mapping or limit. Never fill a gap
with a guessed method, field, SDK, webhook or database table.
