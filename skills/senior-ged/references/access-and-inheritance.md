# Trace document and folder access

## Resolve the effective action

1. Identify the actor, role memberships, object and exact action. When configuring
   roles, confirm administrative authority. The [implementation checklist](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/ged/checklist/checklist-implantacao/)
   describes editable defaults `GED Administrador` and `GED Usuário` for tenants
   created after October 2021. Inspect the actual permissions even if names match.
2. Compare global role grants with the local user or role entries under
   `Permissões`. Global `Visualizar` for `Documento` and `Pasta` does not override
   local controls. Check separately for `Gestor de Documentos` combined with
   document and folder viewing. This combination bypasses local restrictions.
   Never grant it as a diagnostic shortcut.
3. Walk the complete path. Check access to each ancestor. Where
   `Usar permissões da pasta superior` is selected, follow parents until reaching
   the explicit settings. Newly published documents and newly created folders
   default to inheritance. Verify the current flag on every relevant item.
4. Match the local permission to the requested action. `Visualizar` allows viewing
   and creating a viewing link. `Download` also allows downloading. For a document,
   `Editar` includes creating versions and changing permissions. For a folder
   move, check `Editar` on the folder and every descendant unless the actor has
   the documented manager privilege.

See [Permissões de Acesso, sections 2–3](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/ged/utilizando-o-ged/permissoes/).

## Choose the narrowest change

- For a single exception, inspect the effect of disabling inheritance locally.
  Record the prior flags and grants. A change at the parent reaches all inheriting
  descendants. A role grant affects every member.
- For bulk changes, distinguish `Compartilhar permissões atuais`, which enables
  inheritance on immediate children, from replication on saving changes.
  [Sections 4–5](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/ged/utilizando-o-ged/permissoes/)
  mention a first-level restriction and also describe replication to all subitems.
  Do not promise a depth. Verify the operation and affected items in the tenant,
  wait for the replication notification and sample each relevant depth.
- For scanning, follow the [digitization checklist](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/ged/checklist/checklist-digitalizacao/).
  Check the destination taxonomy and local roles. Limit the dedicated account's
  active period to the scanning work. Keep secrets out of evidence.

## Test apparent violations

| Observation                                           | Withhold the finding when                                                          | Minimum evidence                                                         |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| An actor opens a file without a direct grant          | A role, inheritance or manager access explains it                                  | Memberships, global and local grants, ancestor flags and observed action |
| Viewing works but downloading fails                   | The actor only has viewing rights                                                  | Object, local action and effective grant                                 |
| A folder move fails despite edit rights on the folder | A descendant lacks edit rights and the manager exception does not apply            | Full subtree checks, actor and manager status                            |
| A deeper item retains old access                      | Only immediate children were targeted, inheritance stops or replication is pending | Selected action, prior flags, completion notification and depth sample   |
| A recipient cannot use a shared link                  | The recipient lacks access to the target or path                                   | Target path and recipient's effective permissions, never the live link   |

The [sharing procedure in section 4.3](https://documentacao.senior.com.br/seniorxplatform/manual-do-usuario/ged/utilizando-o-ged/gerenciar-documentos/)
requires access even though the sharing link has no scheduled expiration.
