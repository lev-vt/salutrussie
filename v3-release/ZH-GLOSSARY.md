# ZH — стандарт и глоссарий SalutRussie

Дата начала: 06.12.2026. Ветка zh-development. Основа: проверенный исходный коммит пятиъязычного релиза 51b7d72598c7bd6b1c5061c25efdf601f9003152, использованный при формировании ES publication candidate. Публикация ES подтверждалась пользователем и отчётами Search Console; побайтовое равенство живого сайта и архива на этом этапе не проверялось.

## Стандарт
- Современный нейтральный письменный китайский, упрощённые иероглифы (简体中文), профессиональный регистр, 您 где естественно. Не обещать универсальную читаемость в регионах традиционной письменности. Не создавать отдельные zh-Hant и pinyin версии без согласования.
- Маршруты /zh/, HTML lang и hreflang zh-Hans, внутренний ключ zh. В интерфейсе 中文. Для браузерного locale — zh-CN как тестовый профиль, не географическое ограничение аудитории.
- RU — смысловой источник, ES/EN/FR/DE — контекст. Сохранять даты, условия, исключения, ссылки, суммы и степень уверенности. Правовую актуализацию проводить отдельно, не исправлять оригинал только в ZH. Не обещать решения государственных органов.
- Бренд SalutRussie, Lev Vtiurin, Innovative Legal Solutions LLC; официальные реквизиты без изменений. Не заявлять наличие китайскоговорящих специалистов, WeChat, новых каналов связи. Сохранить доступность подтверждённых каналов, отдельно проверить пригодность для аудитории материкового Китая.
- Не использовать удалённые шрифты; предусмотреть локальные системные CJK fallback и проверки переносов, меню, кнопок, поиска. Не изменять опубликованные языковые страницы до интеграции.
- Метаописания, title, OG, видимые тексты, aria/alt, Schema.org, интерфейсные строки и шаблоны контакта локализовать. Не транслитерировать названия российских документов без пояснения. Официальные идентификаторы Schema.org остаются общими.
- Все черновые страницы noindex,nofollow; действующая пятиъязычная сборка исключает /zh/. Интеграция шестого языка только после завершения и аудита всех 54 страниц.

## Термины (рабочий стандарт)
| RU | ZH |
|---|---|
| РВП | 临时居留许可（RVP） |
| ВНЖ | 居留许可（VNZh） |
| РВПО | 以接受教育为目的的临时居留许可（RVPO） |
| Указ Президента РФ № 702 | 俄罗斯联邦总统第702号令 |
| Указ 702 (кратко) | 第702号总统令 |
| Разделение ценностей | 认同共同价值观 |
| Традиционные российские духовно-нравственные ценности | 俄罗斯传统精神与道德价值观 |
| Специальная частная виза | 特别私人访问签证 |
| Миграционный учёт | 移民登记 |
| Уведомление о прибытии | 到达通知 |
| Ежегодное уведомление о проживании | 年度居住情况申报 |
| Миграционная карта | 移民卡 |
| Срок временного пребывания | 临时停留期限 |
| Гражданство России | 俄罗斯国籍 |
| МВД России | 俄罗斯联邦内务部（MVD） |
| ФНС России | 俄罗斯联邦税务局（FNS） |
| ИП | 个体经营者（IP） |
| ООО | 有限责任公司（俄罗斯 ООО） |
| ИНН | 纳税人识别号（INN） |
| ОГРН | 国家注册号（OGRN） |
| Апостиль | 附加证明书（Apostille） |
| Справка об отсутствии судимости | 无犯罪记录证明 |
| Административное выдворение | 行政驱逐出境 |
| Депортация | 遣返（депортация） |
| Запрет на въезд | 入境禁令 |
| Юрист | 法律顾问 / 法律专业人士（по контексту; не приписывать адвокатский статус） |
| Юридическое сопровождение | 法律支持 / 法律协助 |
| Юридическая проверка сделки | 交易法律尽职调查 |
| Оферта | 服务合同要约 |
| Политика обработки персональных данных | 个人数据处理政策 |

Словарь уточняется при переводе профильных страниц с сохранением юридических различий. Независимая проверка носителем языка и правовой актуальности пока не проведена.

## Инвентарь 54 маршрутов
- [x] /zh/
- [ ] /zh/about/
- [ ] /zh/business/
- [ ] /zh/business/company-registration/
- [ ] /zh/business/legal-support/
- [ ] /zh/business/tax-consulting/
- [ ] /zh/consultations/
- [ ] /zh/contacts/
- [ ] /zh/for-business/
- [ ] /zh/for-business/employers/
- [ ] /zh/for-business/foreign-companies/
- [ ] /zh/for-business/recruitment-partners/
- [ ] /zh/investments/
- [ ] /zh/investments/legal-due-diligence/
- [ ] /zh/investments/project-selection/
- [ ] /zh/investments/project-support/
- [ ] /zh/knowledge/
- [ ] /zh/knowledge/articles/foreign-citizen-register-ip/
- [ ] /zh/knowledge/articles/foreign-income-accounts-russia/
- [ ] /zh/knowledge/articles/how-to-choose-residence/
- [ ] /zh/knowledge/articles/hqs-dismissal-visa/
- [ ] /zh/knowledge/articles/ip-tax-regime-ausn-usn/
- [ ] /zh/knowledge/articles/registration-foreigner-landlord/
- [ ] /zh/knowledge/articles/renting-a-home/
- [ ] /zh/knowledge/articles/rvp-shared-values-702/
- [ ] /zh/knowledge/articles/starting-a-business/
- [ ] /zh/knowledge/articles/visa-expires-after-rvp-vnzh-filing/
- [ ] /zh/knowledge/articles/vnzh-annual-notification-2027/
- [ ] /zh/knowledge/articles/vnzh-red-diploma/
- [ ] /zh/legal/
- [ ] /zh/legal/disputes/
- [ ] /zh/legal/document-preparation/
- [ ] /zh/migration/
- [ ] /zh/migration/citizenship/
- [ ] /zh/migration/decree-702/
- [ ] /zh/migration/disputes/
- [ ] /zh/migration/family/
- [ ] /zh/migration/rvp/
- [ ] /zh/migration/students/
- [ ] /zh/migration/visas/
- [ ] /zh/migration/vnzh/
- [ ] /zh/offer/
- [ ] /zh/payment/
- [ ] /zh/pricing/
- [ ] /zh/privacy/
- [ ] /zh/real-estate/
- [ ] /zh/real-estate/buy/
- [ ] /zh/real-estate/legal-check/
- [ ] /zh/real-estate/rent/
- [ ] /zh/relocation/
- [ ] /zh/relocation/administrative-procedures/
- [ ] /zh/relocation/everyday-life/
- [ ] /zh/relocation/russian-language/
- [ ] /zh/services/

## Журнал
- Этап ZH 1: создана ветка, переведена главная /zh/ (79 уникальных русских видимых текстовых фрагментов, метаданные, accessibility, JSON-LD, 6 языковых ссылок, CJK fallback). Сохранены реквизиты, фото и юридические оговорки; кириллическая Р в официальном номере формы Р21001 намеренно сохранена. Название ссылки footer privacy соответствует целевой странице. Проверены один H1, noindex,nofollow, HTML lang, синтаксис JSON-LD, соответствие всех 19 уникальных внутренних ZH ссылок реестру RU; фактическое наличие дочерних ZH файлов ещё не ожидается. Браузерные проверки и локализация общего JS не проведены. Коммит главной 43252eab7fda0dc39017d565eef2b03c00b92f7b. Прогресс 1/54. Следующий этап: about, contacts, services, consultations. Сборка, релиз и публикация не выполнялись.
