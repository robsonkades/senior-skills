# Trace a document from upload to publication

Start in `Senior Flow > GED > Documentos`. For the relevant version, record
the state, intended destination, reviewer and permitted audience. Follow
[Gerenciar Documentos, sections 3.3–3.13](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/ged/utilizando-o-ged/gerenciar-documentos/).

## Choose the next transition

1. **Upload.** Check the 100 MB limit, extension and title. The article excludes
   `.exe`, `.bat`, extensionless files and titles containing `°`, `%`, `#` or `+`.
   A completed upload leaves the item `Pendente`.
2. **Publish.** Use `Resolver pendências`. Check title, responsible person,
   subject, unique text in `Versão` and permissions. Inspect `Necessita revisão`
   and the publisher's authority to change the review setting. The article
   describes a default reviewer and an exception for authorized publishers.
3. **Review.** When required, identify the assigned reviewer and use
   `Enviar para revisão`. Only that reviewer can approve publication. Check
   whether corrections and resubmission are possible before rejection.
   `Reprovar` prevents updating the rejected version and the manual directs its
   deletion. Stop before either action without authorization for its consequences.
4. **Version.** To replace content on the same document, use `Criar nova versão`
   with a distinct identifier and verify the approval result. After approval
   the previous version is view-only. Check `Histórico de versões` for the
   version being inspected.
5. **Copy or move.** For a separate item, verify editing rights and destination
   inheritance. [Cópia de Pastas e Arquivos](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/ged/utilizando-o-ged/copia-pastas-arquivos/)
   describes the suffix `— Cópia` for documents signed or undergoing signature.
   Unsigned copies retain the name. A move may cause users to lose access at
   the destination. Test the intended audience there.

## Verify delivery

- For preview, check PDF, DOCX or TXT and the 20 MB ceiling. The
  [GED concept article](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/ged/utilizando-o-ged/conceito/)
  also describes restrictions on password- and permission-protected files.
  Offer an authorized download only when allowed. Never bypass file protection.
- For grouped UI download, verify download permission and the notification.
  The ZIP is available for up to two hours from generation. After expiration
  request a fresh download if authorized. Check tenant enablement before
  expecting `Adicionar à Lista` or `Gerenciador de Downloads`. The latter also
  requires an administrator or access to `res://senior.com.br/platform/ecm_ged/manager`.
  See [sections 3.5 and 3.7](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/ged/utilizando-o-ged/gerenciar-documentos/).

## Test apparent failures

| Observation                                    | Withhold the finding when                                   | Minimum evidence                                                 |
| ---------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------- |
| Uploaded item is absent from published results | Pending properties, permissions or review explain the state | Version, upload outcome, current status and reviewer             |
| An editor cannot approve                       | Another person is the assigned reviewer                     | Actor, version, assignment and state                             |
| The previous version cannot be edited          | A newer version was approved                                | Version history and approval result                              |
| A 25 MB PDF uploads but has no preview         | The preview limit is exceeded                               | Size, format, protection and attempted operation                 |
| A grouped ZIP is unavailable                   | The UI availability window elapsed                          | Channel, generation time, notification and attempted access time |
| Only some files were approved in bulk          | Ineligible items were listed before confirmation            | Selected set, eligibility reasons and outcomes per item          |
