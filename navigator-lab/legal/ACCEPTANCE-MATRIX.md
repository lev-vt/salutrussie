# 0.58 — source-to-user-output acceptance matrix
As of 2026-12-07. Internal review aid, no independent re-verification of laws or legal approval. 0.57 full CI passed (47854325802).

130 canonical route records; 52 have a recorded targeted review; 78 inventory reference only. 61 candidate/roadmap references (static extraction includes conditional branches and mentions); 21 priority references lack a recorded targeted review. 33 exact contextual notice strings mapped to route/procedure/risk records. 1374 structural/source mapping assertions passed in V8. Sources are linked, not freshly fetched or certified. Reviewer decisions deliberately null; all release gates closed.

## Priority gaps
| Route | Legal provision | Source | Review |
|---|---|---|---|
| rvp:rvp.quota | ст. 6 п. 1–2 | [law6](https://www.consultant.ru/document/cons_doc_LAW_37868/c9b9574537c49598dac3a13845550e8995a3f405/) | Pending |
| rvp:rvp.kzmdua | ст. 6 п. 3 подп. 11 | [law6](https://www.consultant.ru/document/cons_doc_LAW_37868/c9b9574537c49598dac3a13845550e8995a3f405/) | Pending |
| vnzh:vnzh.former_citizen | 115-ФЗ ст. 8 п. 2 подп. 12 | [law8](https://klerk.systems/docs/fz_115_2002/article/8/date20261025/); [law8second](https://www.consultant.ru/document/cons_doc_LAW_37868/cd5e24d0cd9cb837fa7a84e8f45ab9df1a3dbbbb/); [law138](https://www.consultant.ru/document/cons_doc_LAW_445998/); [decree821](https://sudact.ru/law/ukaz-prezidenta-rf-ot-05112025-n-821/) | Pending |
| vnzh:vnzh.kzmdua | 115-ФЗ ст. 8 п. 2 подп. 18 | [law8](https://klerk.systems/docs/fz_115_2002/article/8/date20261025/); [law8second](https://www.consultant.ru/document/cons_doc_LAW_37868/cd5e24d0cd9cb837fa7a84e8f45ab9df1a3dbbbb/) | Pending |
| vnzh:vnzh.general_rvp | ст. 8 п. 1, 5 | [law8](https://klerk.systems/docs/fz_115_2002/article/8/date20261025/); [decree821](https://sudact.ru/law/ukaz-prezidenta-rf-ot-05112025-n-821/) | Pending |
| vnzh:vnzh.belarus | Соглашение 24.01.2006 ст. 4 | [belarus](https://base.garant.ru/1157097/1b93c134b90c6071b4dc3f495464b753/) | Pending |
| citizenship:cit.general | ст. 15 ч. 1 | [a15](https://www.consultant.ru/document/cons_doc_LAW_445998/e18ce69fce5689aa6c3adaf317fab6fb0a85ab49/) | Pending |
| citizenship:cit.former_minor | ст. 16 ч. 7 | [a16](https://www.consultant.ru/document/cons_doc_LAW_445998/5050313ec016b284e360d8585518f78bce9c9a3a/) | Pending |
| citizenship:cit.exceptional_interest | ст. 17 п. 2 | [a17](https://www.consultant.ru/document/cons_doc_LAW_445998/4301d51e853da1ac1d9c2d7c80f99a3576e01398/) | Pending |
| citizenship:cit.d962_by | Указ 962 п. 1–2 | [d962](https://base.garant.ru/408224221/) | Pending |
| citizenship:cit.d962_kz_md | Указ 962 п. 1–3 | [d962](https://base.garant.ru/408224221/) | Pending |
| citizenship:cit.treaty1999 | Соглашение ст. 1–2 | [treaty](https://base.garant.ru/1155105/) | Pending |
| entry-work-stay:entry.tourist | 114-ФЗ ст. 25.6 | [visa](https://www.consultant.ru/document/cons_doc_LAW_11376/f1df719153107e81746f458f47990210abe2035b/); [consular](https://www.kdmid.ru/cons/visas/) | Pending |
| entry-work-stay:entry.private | 114-ФЗ ст. 25.6 | [visa](https://www.consultant.ru/document/cons_doc_LAW_11376/f1df719153107e81746f458f47990210abe2035b/); [visaReg](https://www.consultant.ru/document/cons_doc_LAW_42658/f3eb9a39d256788dbc26954ca3b9f451d6714e10/) | Pending |
| entry-work-stay:entry.private_family | 114-ФЗ ст. 25.6 | [visa](https://www.consultant.ru/document/cons_doc_LAW_11376/f1df719153107e81746f458f47990210abe2035b/); [visaReg](https://www.consultant.ru/document/cons_doc_LAW_42658/f3eb9a39d256788dbc26954ca3b9f451d6714e10/) | Pending |
| entry-work-stay:entry.business | 114-ФЗ ст. 25.6 | [visa](https://www.consultant.ru/document/cons_doc_LAW_11376/f1df719153107e81746f458f47990210abe2035b/); [visaReg](https://www.consultant.ru/document/cons_doc_LAW_42658/f3eb9a39d256788dbc26954ca3b9f451d6714e10/) | Pending |
| entry-work-stay:entry.study | 114-ФЗ ст. 25.6 | [visa](https://www.consultant.ru/document/cons_doc_LAW_11376/f1df719153107e81746f458f47990210abe2035b/); [visaReg](https://www.consultant.ru/document/cons_doc_LAW_42658/f3eb9a39d256788dbc26954ca3b9f451d6714e10/) | Pending |
| entry-work-stay:entry.work | 114-ФЗ ст. 25.6 | [visa](https://www.consultant.ru/document/cons_doc_LAW_11376/f1df719153107e81746f458f47990210abe2035b/); [visaReg](https://www.consultant.ru/document/cons_doc_LAW_42658/f3eb9a39d256788dbc26954ca3b9f451d6714e10/) | Pending |
| entry-work-stay:work.permit | 115-ФЗ ст. 13, 18 | [work](https://base.garant.ru/184755/4d6cc5b8235f826b2c67847b967f8695/) | Pending |
| entry-work-stay:work.resident | 115-ФЗ ст. 13 п. 4 | [work](https://base.garant.ru/184755/4d6cc5b8235f826b2c67847b967f8695/) | Pending |
| entry-work-stay:stay.study | 115-ФЗ ст. 5 п. 7 | [stay](https://www.consultant.ru/document/cons_doc_LAW_37868/e9d581e7e11d7901295efd89c869ae044dd3d20f/); [order926](https://base.garant.ru/403255272/53f89421bbdaf741eb2d1ecc4ddb4c33/) | Pending |

## Acceptance instructions
For each visible claim: inspect current authoritative text and operative date; check conditions, exceptions and factual triggers; compare actual EN and all localized wording; record reviewer decision and evidence. Inventory-only references require manual review before any production promotion; this matrix does not change runtime ranking or claim approval. Future law, decree 821, exact country/treaty coverage and individual documents must remain distinguishable. Further map roadmap step prose, guide document guidance, pending-application safety, service links and privacy wording. 0.59: targeted closure of prioritized source gaps, beginning with core RVP/VNZh/citizenship pathways; avoid expanding questionnaire. Then language/link and privacy staging review. No production release without explicit owner approval.
