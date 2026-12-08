"use strict";
// Generated from question-registry.json; UI subset uses only question definitions.
const NavigatorQuestionData=[
  {
    "id": "primaryGoal",
    "stage": "start",
    "en": "What is your main goal?",
    "ru": "Какова ваша основная цель?",
    "type": "single",
    "options": [],
    "when": "always",
    "notes": "Reuse the seven existing primary groups from goals.js. Do not ask again.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "goalDetail",
    "stage": "clarify",
    "en": "Which option best describes your plans?",
    "ru": "Какой вариант лучше описывает ваши планы?",
    "type": "single",
    "options": [],
    "when": "existingGoalsNeedsDetail",
    "notes": "Reuse goals.js group-specific choices; skip when already clear.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "horizon",
    "stage": "clarify",
    "en": "How long would you like to live in Russia?",
    "ru": "Как долго вы хотите жить в России?",
    "type": "single",
    "options": [],
    "when": "existingGoalsNeedsHorizon",
    "notes": "Reuse goals.js; avoid redundant outcome questions.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "citizenships",
    "stage": "core",
    "en": "What citizenships do you hold?",
    "ru": "Гражданство каких государств у вас есть?",
    "type": "country_multi",
    "options": [],
    "when": "always",
    "notes": "All current citizenships; stateless, unknown and private are distinct exclusive states. No passport number.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "location",
    "stage": "core",
    "en": "Where are you currently?",
    "ru": "Где вы сейчас находитесь?",
    "type": "single",
    "options": [
      {
        "id": "ru",
        "en": "In Russia",
        "ru": "В России"
      },
      {
        "id": "abroad",
        "en": "Outside Russia",
        "ru": "За пределами России"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "always",
    "notes": "Actual location, not nationality or permanent residence.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "currentCountry",
    "stage": "clarify",
    "en": "Which country are you currently in?",
    "ru": "В какой стране вы сейчас находитесь?",
    "type": "country_single",
    "options": [],
    "when": "location=abroad AND country matters",
    "notes": "Do not equate physical presence with residence rights.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "permanentResidence",
    "stage": "core",
    "en": "Do you have the right to live permanently in another country?",
    "ru": "Есть ли у вас право постоянного проживания в другой стране?",
    "type": "country_multi_optional",
    "options": [],
    "when": "residence routes or entry/document checks relevant",
    "notes": "All foreign permanent residence rights; distinguish none, unknown and private; current country not auto-filled as permanent residence.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "ageBand",
    "stage": "core",
    "en": "What is your age group?",
    "ru": "К какой возрастной группе вы относитесь?",
    "type": "single",
    "options": [
      {
        "id": "under14",
        "en": "Under 14",
        "ru": "До 14 лет"
      },
      {
        "id": "14_17",
        "en": "14–17",
        "ru": "14–17 лет"
      },
      {
        "id": "18_64",
        "en": "18–64",
        "ru": "18–64 года"
      },
      {
        "id": "65",
        "en": "65",
        "ru": "65 лет"
      },
      {
        "id": "66_69",
        "en": "66–69",
        "ru": "66–69 лет"
      },
      {
        "id": "70plus",
        "en": "70 or older",
        "ru": "70 лет и старше"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "age-sensitive route relevant",
    "notes": "Age of applicant, not respondent. No exact birth date unless private legal review. 65 kept separate to avoid boundary assumption.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "russiaHistory",
    "stage": "core",
    "en": "Have you ever been to Russia or applied for a Russian immigration status?",
    "ru": "Бывали ли вы в России или подавали заявления на российский миграционный статус?",
    "type": "single",
    "options": [
      {
        "id": "yes",
        "en": "Yes",
        "ru": "Да"
      },
      {
        "id": "no",
        "en": "No",
        "ru": "Нет"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "location!=ru AND not already established",
    "notes": "Yes includes prior applications from abroad; no does not exclude official restrictions.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "riskScreen",
    "stage": "core",
    "en": "Have you had any immigration problems in Russia?",
    "ru": "Были ли у вас проблемы с миграционным статусом в России?",
    "type": "single",
    "options": [
      {
        "id": "current",
        "en": "Yes, I have a current problem",
        "ru": "Да, есть проблема сейчас"
      },
      {
        "id": "past",
        "en": "Yes, in the past",
        "ru": "Да, были раньше"
      },
      {
        "id": "no_known",
        "en": "No, as far as I know",
        "ru": "Нет, насколько мне известно"
      },
      {
        "id": "unknown",
        "en": "I am not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "current or past Russia connection OR status goal OR known problem",
    "notes": "Unknown/private retained. Urgent known issue takes precedence even if other answers incomplete.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "riskTypes",
    "stage": "clarify",
    "en": "What kind of problem?",
    "ru": "С какой проблемой вы столкнулись?",
    "type": "multi",
    "options": [
      {
        "id": "detained",
        "en": "Detention",
        "ru": "Задержание"
      },
      {
        "id": "removal",
        "en": "Expulsion or deportation",
        "ru": "Выдворение или депортация"
      },
      {
        "id": "ban",
        "en": "Entry ban or undesirability decision",
        "ru": "Запрет на въезд или нежелательность пребывания"
      },
      {
        "id": "register",
        "en": "Register of controlled persons",
        "ru": "Реестр контролируемых лиц"
      },
      {
        "id": "expiry",
        "en": "Expired or shortened stay / documents",
        "ru": "Истечение или сокращение срока пребывания / документов"
      },
      {
        "id": "refusal",
        "en": "Refusal or cancellation",
        "ru": "Отказ или аннулирование"
      },
      {
        "id": "registration",
        "en": "Registration issue",
        "ru": "Миграционный учёт"
      },
      {
        "id": "other",
        "en": "Other issue",
        "ru": "Другая проблема"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "riskScreen=current OR past OR known problem",
    "notes": "Multi-select. For medical, criminal-record or other sensitive matters choose Other or Prefer to discuss privately; no details requested. Legal risk inventory unchanged. No payment gate on urgent guidance.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "riskNotice",
    "stage": "clarify",
    "en": "Have you received a written decision or notice?",
    "ru": "Получали ли вы письменное решение или уведомление?",
    "type": "single",
    "options": [
      {
        "id": "yes",
        "en": "Yes",
        "ru": "Да"
      },
      {
        "id": "no",
        "en": "No",
        "ru": "Нет"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "riskTypes includes decision or removal or ban",
    "notes": "Do not infer legal deadline from answer alone; request documents privately.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "currentStatus",
    "stage": "core",
    "en": "What is your current Russian immigration status?",
    "ru": "Какой у вас сейчас миграционный статус в России?",
    "type": "single",
    "options": [
      {
        "id": "visa",
        "en": "Visa",
        "ru": "Виза"
      },
      {
        "id": "visafree",
        "en": "Visa-free stay",
        "ru": "Безвизовое пребывание"
      },
      {
        "id": "rvp",
        "en": "Temporary residence (RVP)",
        "ru": "РВП"
      },
      {
        "id": "rvpo",
        "en": "Education residence (RVPO)",
        "ru": "РВПО"
      },
      {
        "id": "vnzh",
        "en": "Permanent residence (VNZh)",
        "ru": "ВНЖ"
      },
      {
        "id": "protection",
        "en": "Refugee or asylum status",
        "ru": "Статус беженца или убежище"
      },
      {
        "id": "citizen",
        "en": "Russian citizen",
        "ru": "Гражданин РФ"
      },
      {
        "id": "other",
        "en": "Other / pending application",
        "ru": "Другой статус / заявление на рассмотрении"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "location=ru OR existing Russian status relevant",
    "notes": "Unknown never equated to unlawful presence.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "pendingApplication",
    "stage": "clarify",
    "en": "Has an immigration application been officially accepted?",
    "ru": "Принято ли ваше миграционное заявление официально?",
    "type": "single",
    "options": [
      {
        "id": "rvp",
        "en": "RVP",
        "ru": "РВП"
      },
      {
        "id": "rvpo",
        "en": "RVPO",
        "ru": "РВПО"
      },
      {
        "id": "vnzh",
        "en": "VNZh",
        "ru": "ВНЖ"
      },
      {
        "id": "cit",
        "en": "Citizenship",
        "ru": "Гражданство"
      },
      {
        "id": "other",
        "en": "Other",
        "ru": "Другое"
      },
      {
        "id": "appointment",
        "en": "Appointment only / not accepted yet",
        "ru": "Только запись / ещё не принято"
      },
      {
        "id": "none",
        "en": "None of these",
        "ru": "Ничего из перечисленного"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "status goal OR currentStatus=other OR renewal relevant",
    "notes": "Not same as appointment or completed draft.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "statusDates",
    "stage": "clarify",
    "en": "When does your current permission to stay expire?",
    "ru": "Когда заканчивается ваш действующий срок пребывания или проживания?",
    "type": "date_optional",
    "options": [],
    "when": "current status relevant AND date changes urgency or timeline",
    "notes": "Permit expiry is not registration expiry; no automated legal deadlines before audit.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "rvpBasis",
    "stage": "clarify",
    "en": "On what basis was your current RVP issued?",
    "ru": "На каком основании вы получили действующее РВП?",
    "type": "single",
    "options": [
      {
        "id": "702",
        "en": "Under Decree 702",
        "ru": "По Указу № 702"
      },
      {
        "id": "other",
        "en": "On another basis",
        "ru": "По другому основанию"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "currentStatus=rvp AND no current urgent issue",
    "notes": "Check the issuance decision. Citizenship alone does not establish the permit basis.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "rvpPreference",
    "stage": "clarify",
    "en": "Which next step would you prefer to explore?",
    "ru": "Какой следующий шаг вы предпочли бы рассмотреть?",
    "type": "single",
    "options": [
      {
        "id": "repeat",
        "en": "Apply for another RVP under Decree 702",
        "ru": "Повторно получить РВП по Указу № 702"
      },
      {
        "id": "vnzh",
        "en": "Transition to VNZh",
        "ru": "Перейти на ВНЖ"
      },
      {
        "id": "compare",
        "en": "Compare both options",
        "ru": "Сравнить оба варианта"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "currentStatus=rvp AND rvpBasis=702 AND no current urgent issue",
    "notes": "This is a preference, not proof of eligibility. Both pathways remain conditional.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "repeatFilingDate",
    "stage": "clarify",
    "en": "When would you plan to file a new RVP application?",
    "ru": "Когда вы планируете подать заявление на новое РВП?",
    "type": "date_optional",
    "options": [],
    "when": "currentStatus=rvp AND rvpBasis=702 AND rvpPreference=repeat/compare/unknown/prefer_not",
    "notes": "Optional planned filing date, not travel or appointment date. No automatic legal deadline is calculated.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "familyConnections",
    "stage": "core",
    "en": "Do you have family members in Russia or moving with you?",
    "ru": "Есть ли у вас родственники в России или члены семьи, переезжающие вместе с вами?",
    "type": "multi",
    "options": [
      {
        "id": "spouse",
        "en": "Spouse",
        "ru": "Супруг или супруга"
      },
      {
        "id": "parent",
        "en": "Parent",
        "ru": "Родитель"
      },
      {
        "id": "child",
        "en": "Child",
        "ru": "Ребёнок"
      },
      {
        "id": "grandparent",
        "en": "Grandparent",
        "ru": "Бабушка или дедушка"
      },
      {
        "id": "grandchild",
        "en": "Grandchild",
        "ru": "Внук или внучка"
      },
      {
        "id": "other",
        "en": "Other family member or legal representative",
        "ru": "Другой родственник или законный представитель"
      },
      {
        "id": "none",
        "en": "None of these",
        "ru": "Ничего из перечисленного"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "family, residence, citizenship or stay routes relevant",
    "notes": "Multi-select; distinguish relatives already in Russia from moving together in follow-up; legal kinship not inferred.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "familyStatus",
    "stage": "clarify",
    "en": "What is their status in Russia?",
    "ru": "Какой у них статус в России?",
    "type": "per_selected_relation",
    "options": [
      {
        "id": "russian",
        "en": "Russian citizen",
        "ru": "Гражданин РФ"
      },
      {
        "id": "vnzh",
        "en": "Permanent residence",
        "ru": "ВНЖ"
      },
      {
        "id": "rvp",
        "en": "Temporary residence",
        "ru": "РВП"
      },
      {
        "id": "other",
        "en": "Other or moving with me",
        "ru": "Другой статус или переезжает со мной"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "familyConnections has specific relation",
    "notes": "One record per relevant relationship; multiple people of same relation possible; retain separate location, citizenship and permit facts.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "familyResidence",
    "stage": "clarify",
    "en": "Does this family member live in Russia?",
    "ru": "Проживает ли этот родственник в России?",
    "type": "per_selected_relation",
    "options": [
      {
        "id": "permanent",
        "en": "Lives permanently in Russia",
        "ru": "Постоянно проживает в России"
      },
      {
        "id": "temporary",
        "en": "Lives temporarily in Russia",
        "ru": "Временно проживает в России"
      },
      {
        "id": "abroad",
        "en": "Lives abroad",
        "ru": "Живёт за рубежом"
      },
      {
        "id": "moving",
        "en": "Moving together with me",
        "ru": "Переезжает вместе со мной"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "familyStatus relevant",
    "notes": "Reported residence, not legal confirmation.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "marriageDuration",
    "stage": "clarify",
    "en": "How long have you been married?",
    "ru": "Как долго вы состоите в браке?",
    "type": "single",
    "options": [
      {
        "id": "under3",
        "en": "Less than 3 years",
        "ru": "Менее трёх лет"
      },
      {
        "id": "3plus",
        "en": "3 years or more",
        "ru": "Три года и более"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "Russian spouse branch relevant",
    "notes": "Do not ask if marriage duration already known or not material.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "commonChild",
    "stage": "clarify",
    "en": "Do you and your spouse have a child together?",
    "ru": "Есть ли у вас с супругом общий ребёнок?",
    "type": "single",
    "options": [
      {
        "id": "yes",
        "en": "Yes",
        "ru": "Да"
      },
      {
        "id": "no",
        "en": "No",
        "ru": "Нет"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "Russian spouse branch relevant",
    "notes": "Separate whether child born/adopted in this marriage, nationality and residence in targeted follow-up.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "familyDetail",
    "stage": "clarify",
    "en": "Which of these circumstances applies to your family?",
    "ru": "Какие из этих обстоятельств относятся к вашей семье?",
    "type": "multi",
    "options": [
      {
        "id": "child_in_marriage",
        "en": "Child born or adopted during this marriage",
        "ru": "Ребёнок рождён или усыновлён в этом браке"
      },
      {
        "id": "adult_child",
        "en": "Adult child",
        "ru": "Совершеннолетний ребёнок"
      },
      {
        "id": "sole_parent",
        "en": "Only legal parent",
        "ru": "Единственный законный родитель"
      },
      {
        "id": "court",
        "en": "Relevant court decision",
        "ru": "Соответствующее судебное решение"
      },
      {
        "id": "representative",
        "en": "Legal representative or guardian",
        "ru": "Законный представитель или опекун"
      },
      {
        "id": "joint",
        "en": "Applying together",
        "ru": "Подаёмся вместе"
      },
      {
        "id": "none",
        "en": "None of these",
        "ru": "Ничего из перечисленного"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "specific family route remains material",
    "notes": "Do not merge legal tests across route types; adjudication/guardianship documents only in review.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "russianRoots",
    "stage": "core",
    "en": "Were you, your parents or earlier ancestors connected with Russia or the former USSR?",
    "ru": "Есть ли у вас, родителей или предков связь с Россией или бывшим СССР?",
    "type": "multi",
    "options": [
      {
        "id": "self",
        "en": "I was born or lived there",
        "ru": "Я родился или жил там"
      },
      {
        "id": "ancestor",
        "en": "My parents or ancestors were born or lived there",
        "ru": "Там родились или жили мои родители или предки"
      },
      {
        "id": "formerCit",
        "en": "I previously held Soviet or Russian citizenship",
        "ru": "Ранее имел гражданство СССР или России"
      },
      {
        "id": "documents",
        "en": "I have or had Russian citizenship documents",
        "ru": "Есть или были документы о российском гражданстве"
      },
      {
        "id": "none",
        "en": "None of these",
        "ru": "Ничего из перечисленного"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "residence or citizenship routes relevant",
    "notes": "Broad screen does not imply qualifying territory or date.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "rootsDetail",
    "stage": "clarify",
    "en": "Which territory and family relationship are involved?",
    "ru": "О какой территории и родственной связи идёт речь?",
    "type": "structured_optional",
    "options": [],
    "when": "russianRoots has relevant selection",
    "notes": "Country/territory, birth vs residence, self vs direct ancestor; no exact addresses or document numbers; historical law review.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "formerCitizenship",
    "stage": "clarify",
    "en": "Which citizenship did you previously hold?",
    "ru": "Какое гражданство у вас было ранее?",
    "type": "multi",
    "options": [
      {
        "id": "ussr",
        "en": "USSR",
        "ru": "СССР"
      },
      {
        "id": "russian",
        "en": "Russia",
        "ru": "Россия"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "russianRoots includes formerCit or documents",
    "notes": "Termination grounds, recognition, birth and historical dates only in legal review.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "educationFacts",
    "stage": "core",
    "en": "Have you studied in Russia?",
    "ru": "Учились ли вы в России?",
    "type": "multi",
    "options": [
      {
        "id": "current",
        "en": "Currently studying",
        "ru": "Учусь сейчас"
      },
      {
        "id": "completed",
        "en": "Completed education in Russia",
        "ru": "Окончил обучение в России"
      },
      {
        "id": "previous",
        "en": "Studied but did not complete",
        "ru": "Учился, но не окончил"
      },
      {
        "id": "none",
        "en": "None of these",
        "ru": "Ничего из перечисленного"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "education-related route relevant",
    "notes": "Facts independent of willingness; completed and current may both apply.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "studyInterest",
    "stage": "clarify",
    "en": "Would you consider studying in Russia?",
    "ru": "Готовы ли вы рассмотреть обучение в России?",
    "type": "single",
    "options": [
      {
        "id": "yes",
        "en": "Yes",
        "ru": "Да"
      },
      {
        "id": "no",
        "en": "No",
        "ru": "Нет"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "study route could be a future option AND interest not already established",
    "notes": "Never use no to negate past education; future preferences are not eligibility.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "educationProgram",
    "stage": "clarify",
    "en": "What type of programme are you studying or did you complete?",
    "ru": "По какой программе вы учитесь или окончили обучение?",
    "type": "per_education_record",
    "options": [
      {
        "id": "bachelor",
        "en": "Bachelor's",
        "ru": "Бакалавриат"
      },
      {
        "id": "specialist",
        "en": "Specialist",
        "ru": "Специалитет"
      },
      {
        "id": "master",
        "en": "Master's",
        "ru": "Магистратура"
      },
      {
        "id": "residency",
        "en": "Residency",
        "ru": "Ординатура"
      },
      {
        "id": "assistantship",
        "en": "Assistantship",
        "ru": "Ассистентура-стажировка"
      },
      {
        "id": "postgraduate",
        "en": "Postgraduate",
        "ru": "Аспирантура / адъюнктура"
      },
      {
        "id": "vocational",
        "en": "Vocational education",
        "ru": "Среднее профессиональное образование"
      },
      {
        "id": "other",
        "en": "Other / preparatory",
        "ru": "Другое / подготовительное"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "educationFacts has current/completed",
    "notes": "Multiple education records; completion and current enrolment not conflated.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "educationConditions",
    "stage": "clarify",
    "en": "Which of these apply to the programme?",
    "ru": "Какие условия относятся к программе?",
    "type": "per_education_record_multi",
    "options": [
      {
        "id": "fullTime",
        "en": "Full-time study",
        "ru": "Очная форма"
      },
      {
        "id": "state",
        "en": "State institution",
        "ru": "Государственная организация"
      },
      {
        "id": "accredited",
        "en": "State-accredited programme",
        "ru": "Государственная аккредитация программы"
      },
      {
        "id": "honours",
        "en": "Diploma with honours",
        "ru": "Диплом с отличием"
      },
      {
        "id": "rvpo",
        "en": "RVPO was granted for this programme",
        "ru": "По этой программе было получено РВПО"
      },
      {
        "id": "none",
        "en": "None of these",
        "ru": "Ничего из перечисленного"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "specific education route relevant",
    "notes": "Selection records positive reported facts; unselected facts remain unknown unless explicitly confirmed no. Do not apply irrelevant conditions to all programmes.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "graduationDate",
    "stage": "clarify",
    "en": "When did you complete this programme?",
    "ru": "Когда вы окончили эту программу?",
    "type": "date_optional",
    "options": [],
    "when": "completed programme AND time window material",
    "notes": "Per education record, no date needed if not relevant.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "workFacts",
    "stage": "core",
    "en": "What is your connection to work in Russia?",
    "ru": "Какова ваша ситуация с работой в России?",
    "type": "multi",
    "options": [
      {
        "id": "employed",
        "en": "I work in Russia",
        "ru": "Работаю в России"
      },
      {
        "id": "past",
        "en": "I have worked in Russia",
        "ru": "Ранее работал в России"
      },
      {
        "id": "offer",
        "en": "I have a job offer",
        "ru": "Есть предложение о работе"
      },
      {
        "id": "looking",
        "en": "I would consider working in Russia",
        "ru": "Готов рассмотреть работу в России"
      },
      {
        "id": "none",
        "en": "None of these",
        "ru": "Ничего из перечисленного"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "work or professional routes relevant",
    "notes": "Past facts distinct from preference; no employment assumption from job title.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "occupation",
    "stage": "clarify",
    "en": "What is your profession or area of expertise?",
    "ru": "Какая у вас профессия или специализация?",
    "type": "short_text_optional",
    "options": [],
    "when": "workFacts relevant OR professional candidate",
    "notes": "No employer name, no CV upload; text is orientation only, list match verified later.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "workConditions",
    "stage": "clarify",
    "en": "Which of these describe your work situation?",
    "ru": "Что из перечисленного относится к вашей работе?",
    "type": "multi",
    "options": [
      {
        "id": "hqs",
        "en": "Already have HQS status",
        "ru": "Уже есть статус ВКС"
      },
      {
        "id": "it",
        "en": "Work for an accredited IT company",
        "ru": "Работаю в аккредитованной IT-компании"
      },
      {
        "id": "patent",
        "en": "Have a work patent",
        "ru": "Есть патент"
      },
      {
        "id": "permit",
        "en": "Have a work permit",
        "ru": "Есть разрешение на работу"
      },
      {
        "id": "contract",
        "en": "Have an employment or service contract",
        "ru": "Есть трудовой или гражданско-правовой договор"
      },
      {
        "id": "sameField",
        "en": "Worked in field of Russian education",
        "ru": "Работал по специальности российского образования"
      },
      {
        "id": "none",
        "en": "None of these",
        "ru": "Ничего из перечисленного"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "specific work candidate relevant",
    "notes": "Contract type, dates, continuity, actual payments/region remain separate and may require review.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "workDuration",
    "stage": "clarify",
    "en": "How long have you worked in the relevant profession in Russia?",
    "ru": "Как долго вы работали в России по соответствующей профессии?",
    "type": "structured_optional",
    "options": [],
    "when": "work duration material",
    "notes": "Ask total and uninterrupted periods separately only if each needed; not interchangeable.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "investmentFacts",
    "stage": "core",
    "en": "Are you interested in business or investment in Russia, or do you already have assets there?",
    "ru": "Интересуют ли вас бизнес или инвестиции в России, либо у вас уже есть активы в России?",
    "type": "multi",
    "options": [
      {
        "id": "existing",
        "en": "Already have business or investments",
        "ru": "Уже есть бизнес или инвестиции"
      },
      {
        "id": "own",
        "en": "Would develop my own business",
        "ru": "Готов развивать собственный бизнес"
      },
      {
        "id": "invest",
        "en": "Would consider investing",
        "ru": "Готов рассмотреть инвестиции"
      },
      {
        "id": "none",
        "en": "None of these",
        "ru": "Ничего из перечисленного"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "business, long-term or other investment candidate relevant",
    "notes": "Existing assets separate from future interest; no fixed wealth assumption.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "investmentType",
    "stage": "clarify",
    "en": "Which options would you consider or already have?",
    "ru": "Какие варианты рассматриваете или уже реализовали?",
    "type": "multi",
    "options": [
      {
        "id": "property",
        "en": "Property",
        "ru": "Недвижимость"
      },
      {
        "id": "company",
        "en": "Investment in existing business",
        "ru": "Инвестиции в действующий бизнес"
      },
      {
        "id": "founder",
        "en": "My own company",
        "ru": "Собственная компания"
      },
      {
        "id": "social",
        "en": "Socially significant project",
        "ru": "Социально значимый проект"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "investmentFacts positive",
    "notes": "Existing and prospective tracked separately per option; no asset details.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "investmentBudget",
    "stage": "clarify",
    "en": "What approximate amount might be available for investment?",
    "ru": "Какую приблизительную сумму вы готовы инвестировать?",
    "type": "single",
    "options": [
      {
        "id": "under15",
        "en": "Under RUB 15 million",
        "ru": "Менее 15 млн ₽"
      },
      {
        "id": "15_20",
        "en": "RUB 15–20 million",
        "ru": "15–20 млн ₽"
      },
      {
        "id": "20_25",
        "en": "RUB 20–25 million",
        "ru": "20–25 млн ₽"
      },
      {
        "id": "25_30",
        "en": "RUB 25–30 million",
        "ru": "25–30 млн ₽"
      },
      {
        "id": "30_50",
        "en": "RUB 30–50 million",
        "ru": "30–50 млн ₽"
      },
      {
        "id": "50plus",
        "en": "RUB 50 million or more",
        "ru": "50 млн ₽ и более"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "future investment budget relevant",
    "notes": "Optional orientation, not a financial or legal test; no route exclusion by budget alone, especially own-business or existing property.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "specialStatus",
    "stage": "core",
    "en": "Do you already have any special immigration or resettlement status?",
    "ru": "Есть ли у вас специальный миграционный статус или статус участника программы переселения?",
    "type": "multi",
    "options": [
      {
        "id": "compatriot",
        "en": "Compatriot resettlement programme (ordinary or unspecified status)",
        "ru": "Программа переселения соотечественников (обычный или неуточнённый статус)"
      },
      {
        "id": "883",
        "en": "Official recognition as a person of interest to Russia",
        "ru": "Официальное признание представляющим интерес для России"
      },
      {
        "id": "repatriate",
        "en": "Official repatriate participant status",
        "ru": "Официальный статус участника-репатрианта"
      },
      {
        "id": "repatriate_family",
        "en": "Official family member status of a repatriate",
        "ru": "Официальный статус члена семьи репатрианта"
      },
      {
        "id": "883_family",
        "en": "Family member of a person officially recognized under Decree 883",
        "ru": "Член семьи лица, официально признанного по Указу № 883"
      },
      {
        "id": "protection",
        "en": "Refugee, asylum or stateless identity document",
        "ru": "Беженец, убежище или удостоверение лица без гражданства"
      },
      {
        "id": "treaty",
        "en": "Resettlement under an international agreement",
        "ru": "Переселение по международному соглашению"
      },
      {
        "id": "other",
        "en": "Other special status",
        "ru": "Другой специальный статус"
      },
      {
        "id": "none",
        "en": "None of these",
        "ru": "Ничего из перечисленного"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "special route relevant AND status not already established",
    "notes": "Do not ask about military plans; existing special facts may be discussed privately.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "achievements",
    "stage": "clarify",
    "en": "Do you have significant professional, scientific, business or other achievements?",
    "ru": "Есть ли у вас существенные профессиональные, научные, предпринимательские или иные достижения?",
    "type": "single",
    "options": [
      {
        "id": "yes",
        "en": "Yes",
        "ru": "Да"
      },
      {
        "id": "no",
        "en": "No",
        "ru": "Нет"
      },
      {
        "id": "unknown",
        "en": "Not sure",
        "ru": "Не уверен"
      },
      {
        "id": "prefer_not",
        "en": "Prefer to discuss privately",
        "ru": "Предпочитаю обсудить лично"
      }
    ],
    "when": "professional/883/exceptional route could be relevant",
    "notes": "Optional; not a recognition or citizenship decision.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "recognitionDate",
    "stage": "clarify",
    "en": "When did the recognized person receive the official recognition letter?",
    "ru": "Когда признанное лицо получило официальное письмо о признании?",
    "type": "date_optional",
    "options": [],
    "when": "specialStatus includes 883 or 883_family",
    "notes": "For the recognized person, use the actual receipt date of the МВД recognition letter; distinguish issue and receipt dates in private verification.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "targetRegion",
    "stage": "clarify",
    "en": "Where in Russia are you planning to live or work?",
    "ru": "Где в России планируете жить или работать?",
    "type": "region_optional",
    "options": [],
    "when": "region changes relevant route or employment/property facts",
    "notes": "Not exact address; unknown possible.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  },
  {
    "id": "filingDate",
    "stage": "clarify",
    "en": "When are you planning to apply or move?",
    "ru": "Когда планируете подать заявление или переехать?",
    "type": "date_optional",
    "options": [],
    "when": "date materially changes applicable rule",
    "notes": "Separate filing from moving/travel dates; month or approximate interval allowed.",
    "storage": "session_memory_only",
    "whenIsExecutable": false
  }
];
if(typeof module!=="undefined"&&module.exports)module.exports=NavigatorQuestionData;
