"use strict";
const NavigatorRouteData={
  "asOf": "2026-12-06",
  "releaseEnabled": false,
  "sourceAuditEnabled": false,
  "routes": [
    {
      "key": "rvp:rvp.quota",
      "id": "rvp.quota",
      "registry": "rvp",
      "en": "Quota route",
      "ru": "Квота",
      "provision": "ст. 6 п. 1–2",
      "facts": [
        "quotaGrantedForRegionYear"
      ],
      "group": "quota",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law6"
      ]
    },
    {
      "key": "rvp:rvp.direct_vnzh",
      "id": "rvp.direct_vnzh",
      "registry": "rvp",
      "en": "Eligible for direct permanent residence",
      "ru": "Основание для ВНЖ без РВП",
      "provision": "ст. 6 п. 3 подп. 1",
      "facts": [
        "article8p2Eligible"
      ],
      "group": "direct_vnzh",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law6"
      ]
    },
    {
      "key": "rvp:rvp.child_parent_rvp",
      "id": "rvp.child_parent_rvp",
      "registry": "rvp",
      "en": "Child of an RVP holder",
      "ru": "Ребёнок иностранца с РВП",
      "provision": "ст. 6 п. 3 подп. 2",
      "facts": [
        "under18",
        "foreignLegalRepresentativeHasRvp"
      ],
      "group": "family",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law6"
      ]
    },
    {
      "key": "rvp:rvp.child_joint",
      "id": "rvp.child_joint",
      "registry": "rvp",
      "en": "Child applying with a representative",
      "ru": "Ребёнок, получающий РВП совместно",
      "provision": "ст. 6 п. 3 подп. 3",
      "facts": [
        "under18",
        "foreignLegalRepresentativeJointRvp"
      ],
      "group": "family",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law6"
      ]
    },
    {
      "key": "rvp:rvp.marriage",
      "id": "rvp.marriage",
      "registry": "rvp",
      "en": "Marriage to a Russian citizen",
      "ru": "Брак с гражданином России",
      "provision": "ст. 6 п. 3 подп. 4",
      "facts": [
        "marriedToRussianPermanentResident",
        "marriageAtLeast3YearsOrCommonChildBornOrAdoptedInMarriage",
        "spouseResidenceRegion"
      ],
      "group": "family",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law6"
      ]
    },
    {
      "key": "rvp:rvp.adult_joint",
      "id": "rvp.adult_joint",
      "registry": "rvp",
      "en": "Adult with legal incapacity applying jointly",
      "ru": "Совершеннолетний под законным представительством — совместная подача",
      "provision": "ст. 6 п. 3 подп. 5",
      "facts": [
        "age18Plus",
        "foreignLawIncapacityOrLimitedCapacity",
        "foreignLegalRepresentativeJointRvp"
      ],
      "group": "family",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law6"
      ]
    },
    {
      "key": "rvp:rvp.adult_rep_rvp",
      "id": "rvp.adult_rep_rvp",
      "registry": "rvp",
      "en": "Adult with legal incapacity and RVP-holding representative",
      "ru": "Совершеннолетний под законным представительством — представитель с РВП",
      "provision": "ст. 6 п. 3 подп. 6",
      "facts": [
        "age18Plus",
        "foreignLawIncapacityOrLimitedCapacity",
        "foreignLegalRepresentativeHasRvp"
      ],
      "group": "family",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law6"
      ]
    },
    {
      "key": "rvp:rvp.military_existing",
      "id": "rvp.military_existing",
      "registry": "rvp",
      "en": "Existing military service status",
      "ru": "Поступивший на военную службу",
      "provision": "ст. 6 п. 3 подп. 8",
      "facts": [
        "alreadyEnteredMilitaryService"
      ],
      "group": "special",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law6"
      ]
    },
    {
      "key": "rvp:rvp.compatriot",
      "id": "rvp.compatriot",
      "registry": "rvp",
      "en": "Compatriot resettlement programme",
      "ru": "Участник программы переселения соотечественников или член семьи",
      "provision": "ст. 6 п. 3 подп. 9",
      "facts": [
        "recognizedCompatriotParticipantOrFamily"
      ],
      "group": "special",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law6"
      ]
    },
    {
      "key": "rvp:rvp.ex_ussr_education",
      "id": "rvp.ex_ussr_education",
      "registry": "rvp",
      "en": "Russian education for former-USSR nationals",
      "ru": "Образование в России для граждан бывшего СССР",
      "provision": "ст. 6 п. 3 подп. 10",
      "facts": [
        "formerUSSRStateCitizenship",
        "russianStateProfessionalEducationCompleted",
        "accreditedProgrammeOrSpecifiedPostgraduateProgramme"
      ],
      "group": "education",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law6"
      ]
    },
    {
      "key": "rvp:rvp.kzmdua",
      "id": "rvp.kzmdua",
      "registry": "rvp",
      "en": "Kazakhstan, Moldova or Ukraine citizenship",
      "ru": "Гражданство Казахстана, Молдовы или Украины",
      "provision": "ст. 6 п. 3 подп. 11",
      "facts": [
        "citizenshipKZ_MD_UA"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law6"
      ]
    },
    {
      "key": "rvp:rvp.treaty_resettlement",
      "id": "rvp.treaty_resettlement",
      "registry": "rvp",
      "en": "Treaty-based permanent resettlement",
      "ru": "Переселение по международному договору",
      "provision": "ст. 6 п. 3 подп. 12",
      "facts": [
        "applicableTreatyResettlementConfirmed"
      ],
      "group": "special",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law6",
        "treatyTM",
        "treatyGuide"
      ]
    },
    {
      "key": "rvp:rvp.stateless_id",
      "id": "rvp.stateless_id",
      "registry": "rvp",
      "en": "Russian temporary identity document for stateless person",
      "ru": "Временное удостоверение личности апатрида в РФ",
      "provision": "ст. 6 п. 3.1",
      "facts": [
        "stateless",
        "russianTemporaryStatelessIdentityDocument"
      ],
      "group": "special",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law6"
      ]
    },
    {
      "key": "rvp:rvp.stateless_ua_protection",
      "id": "rvp.stateless_ua_protection",
      "registry": "rvp",
      "en": "Stateless former permanent resident of Ukraine with protection",
      "ru": "Апатрид, ранее постоянно проживавший на Украине, с защитой в РФ",
      "provision": "ст. 6 п. 3.1",
      "facts": [
        "stateless",
        "previousPermanentResidenceUkraine",
        "recognizedRefugeeOrTemporaryAsylumInRussia"
      ],
      "group": "special",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law6"
      ]
    },
    {
      "key": "rvp:rvp.decree702",
      "id": "rvp.decree702",
      "registry": "rvp",
      "en": "Decree 702 – Shared Values",
      "ru": "Указ 702 — программа разделения ценностей",
      "provision": "Указ № 702 п. 1–4; распоряжение № 2560-р",
      "facts": [
        "listedCitizenshipOrPermanentResidence",
        "movesToRussiaForResidenceFromRelevantCountry",
        "decree702MotivesConfirmed"
      ],
      "group": "special",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "decree702",
        "list702",
        "consular702"
      ]
    },
    {
      "key": "rvp:rvp.decree883_principal",
      "id": "rvp.decree883_principal",
      "registry": "rvp",
      "en": "Decree 883 – recognized applicant",
      "ru": "Указ 883 — признанный представляющим интерес",
      "provision": "Указ № 883 п. 1, 4–5, 8; Положение",
      "facts": [
        "officialRecognition883Valid",
        "recognitionDocumentReceivedLessThanOneYearBeforeFiling"
      ],
      "group": "special",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "decree883",
        "order202"
      ]
    },
    {
      "key": "rvp:rvp.decree883_family",
      "id": "rvp.decree883_family",
      "registry": "rvp",
      "en": "Decree 883 – eligible family member",
      "ru": "Указ 883 — член семьи признанного иностранца",
      "provision": "Указ № 883 п. 4–6, 8, 12",
      "facts": [
        "principalOfficialRecognition883Valid",
        "familyRelationshipUnderDecree883",
        "recognitionDocumentReceivedLessThanOneYearBeforeFiling"
      ],
      "group": "family",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "decree883",
        "order202"
      ]
    },
    {
      "key": "rvpo:rvpo.initial",
      "id": "rvpo.initial",
      "registry": "rvpo",
      "en": "Education-based temporary residence",
      "ru": "РВПО при обучении",
      "provision": "115-ФЗ ст. 6 п. 1; ст. 6.2 п. 1–6, 11",
      "facts": [
        "currentlyEnrolledInRussia",
        "fullTime",
        "stateEducationalOrScientificInstitution",
        "eligibleHigherEducationProgram",
        "accreditationWhereRequired",
        "enrollmentDocument"
      ],
      "group": "rvpo",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law62",
        "letter"
      ]
    },
    {
      "key": "rvpo:rvpo.to_vnzh",
      "id": "rvpo.to_vnzh",
      "registry": "rvpo",
      "en": "Permanent residence after graduation with RVPO",
      "ru": "ВНЖ после завершения обучения с РВПО",
      "provision": "115-ФЗ ст. 8 п. 1.1 и 2.1",
      "facts": [
        "previouslyGrantedRvpo",
        "completedQualifyingProgramAtStateInstitution",
        "graduationDate",
        "applicationWithinThreeYearsAfterCompletion"
      ],
      "group": "rvpo",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law8",
        "letter"
      ]
    },
    {
      "key": "vnzh:vnzh.rsfsr",
      "id": "vnzh.rsfsr",
      "registry": "vnzh",
      "en": "Birth in RSFSR and former USSR citizenship",
      "ru": "Рождение в РСФСР и бывшее гражданство СССР",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 1",
      "facts": [
        "bornInRSFSR",
        "formerlyUSSRCitizen"
      ],
      "group": "origin",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law8",
        "law8second"
      ]
    },
    {
      "key": "vnzh:vnzh.child_parent_vnzh",
      "id": "vnzh.child_parent_vnzh",
      "registry": "vnzh",
      "en": "Child of a foreign permanent resident",
      "ru": "Ребёнок иностранца, постоянно проживающего в РФ",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 2",
      "facts": [
        "under18",
        "foreignRepresentativePermanentResident"
      ],
      "group": "family",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law8",
        "law8second"
      ]
    },
    {
      "key": "vnzh:vnzh.child_joint",
      "id": "vnzh.child_joint",
      "registry": "vnzh",
      "en": "Child applying jointly",
      "ru": "Ребёнок, получающий ВНЖ совместно с представителем",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 3",
      "facts": [
        "under18",
        "foreignRepresentativeJointVnzh"
      ],
      "group": "family",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law8",
        "law8second"
      ]
    },
    {
      "key": "vnzh:vnzh.russian_family",
      "id": "vnzh.russian_family",
      "registry": "vnzh",
      "en": "Russian parent or child",
      "ru": "Российские родители или дети",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 4",
      "facts": [
        "qualifyingRussianFamilyRelationshipAndResidence"
      ],
      "group": "family",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "law8",
        "law8second",
        "decree821"
      ]
    },
    {
      "key": "vnzh:vnzh.adult_joint",
      "id": "vnzh.adult_joint",
      "registry": "vnzh",
      "en": "Adult with legal incapacity applying jointly",
      "ru": "Совершеннолетний под представительством — совместная подача",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 5",
      "facts": [
        "age18Plus",
        "foreignLawIncapacityOrLimitedCapacity",
        "foreignRepresentativeJointVnzh"
      ],
      "group": "family",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law8",
        "law8second"
      ]
    },
    {
      "key": "vnzh:vnzh.adult_rep_vnzh",
      "id": "vnzh.adult_rep_vnzh",
      "registry": "vnzh",
      "en": "Adult with legal incapacity and permanent-resident representative",
      "ru": "Совершеннолетний под представительством — представитель с ВНЖ",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 6",
      "facts": [
        "age18Plus",
        "foreignLawIncapacityOrLimitedCapacity",
        "foreignRepresentativePermanentResident"
      ],
      "group": "family",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law8",
        "law8second"
      ]
    },
    {
      "key": "vnzh:vnzh.ancestry",
      "id": "vnzh.ancestry",
      "registry": "vnzh",
      "en": "Direct-line ancestry",
      "ru": "Предки, родившиеся или постоянно проживавшие на соответствующей территории",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 7.1",
      "facts": [
        "directAscendingRelativeBornOrPermanentlyResidedWithinStatutoryTerritory"
      ],
      "group": "origin",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law8",
        "law8second"
      ]
    },
    {
      "key": "vnzh:vnzh.rehabilitation",
      "id": "vnzh.rehabilitation",
      "registry": "vnzh",
      "en": "Rehabilitation after unlawful deportation from Crimean ASSR",
      "ru": "Реабилитация после незаконной депортации из Крымской АССР",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 8",
      "facts": [
        "qualifyingDeportationOrRelationship",
        "rehabilitationCertificate"
      ],
      "group": "origin",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "law8",
        "law8second"
      ]
    },
    {
      "key": "vnzh:vnzh.hqs",
      "id": "vnzh.hqs",
      "registry": "vnzh",
      "en": "Highly qualified specialist and family",
      "ru": "Высококвалифицированный специалист и семья",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 9",
      "facts": [
        "hqsStatusUnderArticle13_2OrEligibleFamily"
      ],
      "group": "work",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law8",
        "law8second"
      ]
    },
    {
      "key": "vnzh:vnzh.qualified_profession",
      "id": "vnzh.qualified_profession",
      "registry": "vnzh",
      "en": "Listed qualified professional",
      "ru": "Квалифицированный специалист по перечню",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 10",
      "facts": [
        "listedOccupationAtFiling",
        "continuousRussianEmploymentAtLeastOneYear",
        "employmentAtFiling",
        "employerAccruedSocialInsuranceContributions"
      ],
      "group": "work",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law8",
        "law8second",
        "professions",
        "future"
      ]
    },
    {
      "key": "vnzh:vnzh.honours_degree",
      "id": "vnzh.honours_degree",
      "registry": "vnzh",
      "en": "Honours degree",
      "ru": "Диплом с отличием",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 11",
      "facts": [
        "russianAccreditedFullTimeHigherEducationCompleted",
        "honoursDiploma"
      ],
      "group": "education",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law8",
        "law8second"
      ]
    },
    {
      "key": "vnzh:vnzh.former_citizen",
      "id": "vnzh.former_citizen",
      "registry": "vnzh",
      "en": "Former Russian citizen",
      "ru": "Прекращение гражданства РФ по указанным основаниям",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 12",
      "facts": [
        "inRussia",
        "citizenshipTerminatedUnder138Article22Part1Items1Or4"
      ],
      "group": "special",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "law8",
        "law8second",
        "law138",
        "decree821"
      ]
    },
    {
      "key": "vnzh:vnzh.citizenship_transition",
      "id": "vnzh.citizenship_transition",
      "registry": "vnzh",
      "en": "Special citizenship-law categories",
      "ru": "Особые категории по закону о гражданстве",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 14",
      "facts": [
        "qualifiesUnder138Article16Part4Or44Part1Or3"
      ],
      "group": "special",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "law8",
        "law8second",
        "law138"
      ]
    },
    {
      "key": "vnzh:vnzh.contest",
      "id": "vnzh.contest",
      "registry": "vnzh",
      "en": "National competition finalist or winner",
      "ru": "Финалист или победитель конкурса",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 15",
      "facts": [
        "qualifyingRussiaLandOfOpportunityContest",
        "proofOfFinalistOrWinner"
      ],
      "group": "achievement",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law8",
        "law8second"
      ]
    },
    {
      "key": "vnzh:vnzh.it",
      "id": "vnzh.it",
      "registry": "vnzh",
      "en": "IT specialist and family",
      "ru": "IT-специалист и семья",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 16",
      "facts": [
        "itSpecialistQualifyingContractAndAccreditedEmployerOrEligibleFamily"
      ],
      "group": "work",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law8",
        "law8second"
      ]
    },
    {
      "key": "vnzh:vnzh.investor",
      "id": "vnzh.investor",
      "registry": "vnzh",
      "en": "Investor and family",
      "ru": "Инвестор и семья",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 17",
      "facts": [
        "one2573CriterionConfirmedOrEligibleInvestorFamily"
      ],
      "group": "investment",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law8",
        "law8second",
        "invest",
        "investProcedure"
      ]
    },
    {
      "key": "vnzh:vnzh.kzmdua",
      "id": "vnzh.kzmdua",
      "registry": "vnzh",
      "en": "Kazakhstan, Moldova or Ukraine citizenship",
      "ru": "Гражданство Казахстана, Молдовы или Украины",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 18",
      "facts": [
        "citizenshipKZ_MD_UA"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law8",
        "law8second"
      ]
    },
    {
      "key": "vnzh:vnzh.treaty",
      "id": "vnzh.treaty",
      "registry": "vnzh",
      "en": "Treaty-based permanent resettlement",
      "ru": "Переселение по международному договору",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 19",
      "facts": [
        "applicableTreatyResettlementConfirmed"
      ],
      "group": "special",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "law8",
        "law8second"
      ]
    },
    {
      "key": "vnzh:vnzh.existing_service",
      "id": "vnzh.existing_service",
      "registry": "vnzh",
      "en": "Existing special service or family status",
      "ru": "Уже имеющийся специальный статус военнослужащего или семьи",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 20",
      "facts": [
        "existingQualifyingServiceOrFamilyStatus"
      ],
      "group": "special",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "law8",
        "law8second"
      ]
    },
    {
      "key": "vnzh:vnzh.repatriate",
      "id": "vnzh.repatriate",
      "registry": "vnzh",
      "en": "Recognized repatriate",
      "ru": "Участник программы переселения в качестве репатрианта",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 21",
      "facts": [
        "officialRepatriateParticipantStatus"
      ],
      "group": "origin",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law8",
        "law8second"
      ]
    },
    {
      "key": "vnzh:vnzh.repatriate_family",
      "id": "vnzh.repatriate_family",
      "registry": "vnzh",
      "en": "Recognized repatriate family member",
      "ru": "Член семьи участника-репатрианта",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 22",
      "facts": [
        "officialRepatriateFamilyMemberStatus"
      ],
      "group": "origin",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law8",
        "law8second"
      ]
    },
    {
      "key": "vnzh:vnzh.russian_child_court",
      "id": "vnzh.russian_child_court",
      "registry": "vnzh",
      "en": "Russian child with court-confirmed circumstances",
      "ru": "Российский ребёнок и судебно подтверждённые обстоятельства",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 23",
      "facts": [
        "russianChildPermanentlyResident",
        "otherParentRussian",
        "courtConfirmedStatutoryCohabitationAndSupportOrJointHousehold"
      ],
      "group": "family",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "law8",
        "law8second",
        "decree821"
      ]
    },
    {
      "key": "vnzh:vnzh.sole_parent",
      "id": "vnzh.sole_parent",
      "registry": "vnzh",
      "en": "Sole parent of Russian child",
      "ru": "Единственный родитель российского ребёнка",
      "provision": "115-ФЗ ст. 8 п. 2 подп. 24",
      "facts": [
        "soleParentOrAdopter",
        "russianChildPermanentlyResident"
      ],
      "group": "family",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law8",
        "law8second"
      ]
    },
    {
      "key": "vnzh:vnzh.general_rvp",
      "id": "vnzh.general_rvp",
      "registry": "vnzh",
      "en": "Permanent residence after RVP",
      "ru": "ВНЖ после обычного РВП",
      "provision": "ст. 8 п. 1, 5",
      "facts": [
        "ordinaryRvp",
        "oneYearResidenceForIssuance",
        "filingWindow8MonthsAfterStartTo4MonthsBeforeExpiry"
      ],
      "group": "general",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law8",
        "decree821"
      ]
    },
    {
      "key": "vnzh:vnzh.belarus",
      "id": "vnzh.belarus",
      "registry": "vnzh",
      "en": "Belarusian citizenship",
      "ru": "Гражданство Беларуси",
      "provision": "Соглашение 24.01.2006 ст. 4",
      "facts": [
        "belarusianCitizenship"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "belarus"
      ]
    },
    {
      "key": "vnzh:vnzh.decree883_principal",
      "id": "vnzh.decree883_principal",
      "registry": "vnzh",
      "en": "Decree 883 recognized applicant",
      "ru": "Указ 883 — признанный представляющим интерес",
      "provision": "Указ 883 п. 4б, 5, 7–9",
      "facts": [
        "officialRecognition883Valid",
        "recognitionDocumentReceivedLessThanOneYearBeforeFiling"
      ],
      "group": "achievement",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "decree883"
      ]
    },
    {
      "key": "vnzh:vnzh.decree883_family",
      "id": "vnzh.decree883_family",
      "registry": "vnzh",
      "en": "Decree 883 family member",
      "ru": "Указ 883 — член семьи",
      "provision": "Указ 883 п. 4б, 5–9, 12",
      "facts": [
        "principalOfficialRecognition883Valid",
        "familyRelationshipUnderDecree883",
        "recognitionDocumentReceivedLessThanOneYearBeforeFiling"
      ],
      "group": "family",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "decree883"
      ]
    },
    {
      "key": "vnzh:vnzh.hqs_indefinite",
      "id": "vnzh.hqs_indefinite",
      "registry": "vnzh",
      "en": "Indefinite permanent residence after HQS status",
      "ru": "Бессрочный ВНЖ после статуса ВКС",
      "provision": "ст. 8 п. 3",
      "facts": [
        "hqsEmploymentAtLeastTwoYears",
        "residenceOnHqsVnzh",
        "requiredTaxesCalculatedWithheldPaid"
      ],
      "group": "work",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "law8"
      ]
    },
    {
      "key": "vnzh:vnzh.decree307_review",
      "id": "vnzh.decree307_review",
      "registry": "vnzh",
      "en": "Decree 307 special status review",
      "ru": "Особый режим по Указу 307",
      "provision": "Указ 307 п. 1, 5, 7–8",
      "facts": [
        "qualifyingHistoricalResidenceAndStatus",
        "individualLegalReview"
      ],
      "group": "special",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "decree307"
      ]
    },
    {
      "key": "vnzh:vnzh.decree821_existing_review",
      "id": "vnzh.decree821_existing_review",
      "registry": "vnzh",
      "en": "Decree 821 existing status review",
      "ru": "Особый порядок Указа 821 — существующий статус",
      "provision": "Указ 821, Положение о ВНЖ п. 6–8",
      "facts": [
        "existingQualifyingStatusOrFamily",
        "individualLegalReview"
      ],
      "group": "special",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "decree821"
      ]
    },
    {
      "key": "citizenship:cit.general",
      "id": "cit.general",
      "registry": "citizenship",
      "en": "General naturalization",
      "ru": "Общий порядок",
      "provision": "ст. 15 ч. 1",
      "facts": [
        "adultCapable",
        "fiveYearsSinceVnzhDecision",
        "languageHistoryLaw"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a15"
      ]
    },
    {
      "key": "citizenship:cit.existing_service",
      "id": "cit.existing_service",
      "registry": "citizenship",
      "en": "Existing service status",
      "ru": "Существующий специальный статус",
      "provision": "ст. 16 ч. 1 п. 1",
      "facts": [
        "existingStatutoryStatus"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.refugee",
      "id": "cit.refugee",
      "registry": "citizenship",
      "en": "Refugee or political asylum",
      "ru": "Беженец или политическое убежище",
      "provision": "ст. 16 ч. 1 п. 2",
      "facts": [
        "permanentResidenceOneYear",
        "recognizedRefugeeOrPoliticalAsylum"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.rsfsr",
      "id": "cit.rsfsr",
      "registry": "citizenship",
      "en": "RSFSR and USSR citizenship",
      "ru": "РСФСР и гражданство СССР",
      "provision": "ст. 16 ч. 2 п. 1",
      "facts": [
        "bornOrPermanentlyResidedRSFSR",
        "formerUSSRCitizen"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.ancestry",
      "id": "cit.ancestry",
      "registry": "citizenship",
      "en": "Direct-line ancestry",
      "ru": "Предки по прямой восходящей линии",
      "provision": "ст. 16 ч. 2 п. 2",
      "facts": [
        "qualifyingDirectAscendingRelative"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.parent",
      "id": "cit.parent",
      "registry": "citizenship",
      "en": "Russian parent",
      "ru": "Российский родитель",
      "provision": "ст. 16 ч. 2 п. 3",
      "facts": [
        "russianParentOrAdopterResidingInRussia"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.child",
      "id": "cit.child",
      "registry": "citizenship",
      "en": "Russian son or daughter",
      "ru": "Российский сын или дочь",
      "provision": "ст. 16 ч. 2 п. 4",
      "facts": [
        "russianSonOrDaughterResidingInRussia"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.marriage_child",
      "id": "cit.marriage_child",
      "registry": "citizenship",
      "en": "Marriage and common child",
      "ru": "Брак и общий ребёнок",
      "provision": "ст. 16 ч. 2 п. 5",
      "facts": [
        "marriedToRussianResidingInRussia",
        "commonChildIncludingAdopted"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.honours",
      "id": "cit.honours",
      "registry": "citizenship",
      "en": "Honours degree",
      "ru": "Высшее образование с отличием",
      "provision": "ст. 16 ч. 2 п. 6",
      "facts": [
        "russianAccreditedFullTimeHigherEducation",
        "honoursDiploma"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.education_work",
      "id": "cit.education_work",
      "registry": "citizenship",
      "en": "Russian education and work",
      "ru": "Профессиональное образование и работа",
      "provision": "ст. 16 ч. 2 п. 7",
      "facts": [
        "qualifyingRussianProfessionalEducation",
        "workInCorrespondingSpecialtyAggregateOneYearBeforeFiling"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.stateless_ussr",
      "id": "cit.stateless_ussr",
      "registry": "citizenship",
      "en": "Stateless former USSR citizen",
      "ru": "Апатрид, ранее гражданин СССР",
      "provision": "ст. 16 ч. 2 п. 8",
      "facts": [
        "stateless",
        "formerUSSRCitizen"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.compatriot",
      "id": "cit.compatriot",
      "registry": "citizenship",
      "en": "Compatriot resettlement",
      "ru": "Участник программы переселения или член семьи",
      "provision": "ст. 16 ч. 3",
      "facts": [
        "officialCompatriotParticipantOrFamily"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.stateless_2002",
      "id": "cit.stateless_2002",
      "registry": "citizenship",
      "en": "Stateless registered in Russia in 2002",
      "ru": "Апатрид, зарегистрированный на 01.11.2002",
      "provision": "ст. 16 ч. 4 п. 1",
      "facts": [
        "stateless",
        "formerUSSRCitizen",
        "registeredRussiaOn2002_11_01"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.stateless_child_2002",
      "id": "cit.stateless_child_2002",
      "registry": "citizenship",
      "en": "Adult child of qualifying stateless person",
      "ru": "Совершеннолетний ребёнок указанного апатрида",
      "provision": "ст. 16 ч. 4 п. 2",
      "facts": [
        "stateless",
        "adultChildOfQualifying2002Person",
        "noForeignResidenceDocument"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.minor_parent",
      "id": "cit.minor_parent",
      "registry": "citizenship",
      "en": "Child of Russian or naturalizing parent",
      "ru": "Ребёнок российского или приобретающего гражданство родителя",
      "provision": "ст. 16 ч. 5 п. 1–2",
      "facts": [
        "minor",
        "parentOrSoleParentRussianOrAcquiring"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.minor_guardian",
      "id": "cit.minor_guardian",
      "registry": "citizenship",
      "en": "Child under guardianship",
      "ru": "Ребёнок под опекой",
      "provision": "ст. 16 ч. 5 п. 3",
      "facts": [
        "minor",
        "qualifyingRussianOrNaturalizingGuardian"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.minor_institution",
      "id": "cit.minor_institution",
      "registry": "citizenship",
      "en": "Child in qualifying Russian institution",
      "ru": "Ребёнок в российской организации",
      "provision": "ст. 16 ч. 5 п. 4",
      "facts": [
        "minor",
        "qualifyingOrphanInstitutionPlacement"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.incapable_guardian",
      "id": "cit.incapable_guardian",
      "registry": "citizenship",
      "en": "Incapacitated person under guardianship",
      "ru": "Недееспособное лицо под опекой",
      "provision": "ст. 16 ч. 6 п. 1",
      "facts": [
        "incapacitated",
        "qualifyingRussianOrNaturalizingGuardian"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.incapable_institution",
      "id": "cit.incapable_institution",
      "registry": "citizenship",
      "en": "Incapacitated person in qualifying institution",
      "ru": "Недееспособное лицо под надзором",
      "provision": "ст. 16 ч. 6 п. 2",
      "facts": [
        "incapacitated",
        "qualifyingRussianInstitutionSupervision"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.former_minor",
      "id": "cit.former_minor",
      "registry": "citizenship",
      "en": "Citizenship terminated during minority",
      "ru": "Ранее прекращённое по заявлению представителей гражданство",
      "provision": "ст. 16 ч. 7",
      "facts": [
        "citizenshipTerminatedAtRepresentativesRequest",
        "withinFiveYearsAfter18"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.wwii_veteran",
      "id": "cit.wwii_veteran",
      "registry": "citizenship",
      "en": "Existing WWII veteran status",
      "ru": "Ветеран ВОВ, ранее гражданин СССР",
      "provision": "ст. 16 ч. 8 п. 1",
      "facts": [
        "existingWWIIVeteran",
        "formerUSSRCitizen"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.veteran_petition",
      "id": "cit.veteran_petition",
      "registry": "citizenship",
      "en": "Existing veteran status with authority petition",
      "ru": "Ветеран боевых действий с ходатайством органа",
      "provision": "ст. 16 ч. 8 п. 2",
      "facts": [
        "existingVeteranStatus",
        "qualifyingAuthorityPetition"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a16"
      ]
    },
    {
      "key": "citizenship:cit.exceptional_merit",
      "id": "cit.exceptional_merit",
      "registry": "citizenship",
      "en": "Exceptional merit",
      "ru": "Особые заслуги",
      "provision": "ст. 17 п. 1",
      "facts": [
        "specialMerit",
        "authorizedInitiator"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a17"
      ]
    },
    {
      "key": "citizenship:cit.exceptional_interest",
      "id": "cit.exceptional_interest",
      "registry": "citizenship",
      "en": "Exceptional interest",
      "ru": "Профессия, квалификация или иной интерес России",
      "provision": "ст. 17 п. 2",
      "facts": [
        "qualifyingInterest",
        "authorizedInitiator"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a17"
      ]
    },
    {
      "key": "citizenship:cit.d962_by",
      "id": "cit.d962_by",
      "registry": "citizenship",
      "en": "Belarusian citizenship",
      "ru": "Гражданство Беларуси",
      "provision": "Указ 962 п. 1–2",
      "facts": [
        "belarusianCitizenship",
        "vnzh"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "d962"
      ]
    },
    {
      "key": "citizenship:cit.d962_kz_md",
      "id": "cit.d962_kz_md",
      "registry": "citizenship",
      "en": "Kazakhstan or Moldova citizenship",
      "ru": "Гражданство Казахстана или Молдовы",
      "provision": "Указ 962 п. 1–3",
      "facts": [
        "kazakhOrMoldovanCitizenship",
        "vnzh",
        "russianLanguageUnlessExempt"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "d962"
      ]
    },
    {
      "key": "citizenship:cit.treaty1999",
      "id": "cit.treaty1999",
      "registry": "citizenship",
      "en": "1999 citizenship agreement",
      "ru": "Соглашение Беларуси, Казахстана, Кыргызстана и РФ",
      "provision": "Соглашение ст. 1–2",
      "facts": [
        "citizenOfBY_KZ_KG",
        "permanentRelocation",
        "qualifyingSovietHistoryOrRussianCloseRelative"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "treaty"
      ]
    },
    {
      "key": "citizenship:cit.d11_crimea",
      "id": "cit.d11_crimea",
      "registry": "citizenship",
      "en": "Special historical Crimea circumstances",
      "ru": "Специальные исторические обстоятельства Крыма",
      "provision": "Указ 11 п. 1 а–б",
      "facts": [
        "qualifyingUkraineCitizenshipWithoutOtherOrStateless",
        "bornAndPermanentlyResidedSpecifiedTerritory",
        "departedBefore2014_03_18",
        "orQualifyingFamily"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "d11"
      ]
    },
    {
      "key": "citizenship:cit.d11_ukraine",
      "id": "cit.d11_ukraine",
      "registry": "citizenship",
      "en": "Ukraine former residence and Russian stay status",
      "ru": "Украина: прежнее постоянное проживание и статус в РФ",
      "provision": "Указ 11 п. 1 в",
      "facts": [
        "qualifyingUkraineCitizenOrStateless",
        "priorPermanentResidenceUkraine",
        "qualifyingRussianStayDocumentOrProgram",
        "orQualifyingFamily"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "d11"
      ]
    },
    {
      "key": "citizenship:cit.d11_deportation",
      "id": "cit.d11_deportation",
      "registry": "citizenship",
      "en": "Historical unlawful deportation",
      "ru": "Незаконная депортация из Крымской АССР",
      "provision": "Указ 11 п. 1 г",
      "facts": [
        "qualifyingDeportationOrFamily"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "d11"
      ]
    },
    {
      "key": "citizenship:cit.d11_four",
      "id": "cit.d11_four",
      "registry": "citizenship",
      "en": "Four nationalities with historical ties",
      "ru": "Афганистан, Ирак, Йемен, Сирия — историческая связь",
      "provision": "Указ 11 п. 1 д",
      "facts": [
        "qualifyingNationality",
        "bornRSFSR",
        "formerUSSRCitizen",
        "orQualifyingFamily"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "d11"
      ]
    },
    {
      "key": "citizenship:cit.d11_protected",
      "id": "cit.d11_protected",
      "registry": "citizenship",
      "en": "Special child or incapacitated category",
      "ru": "Дети и недееспособные лица специальной категории",
      "provision": "Указ 11 п. 2–3",
      "facts": [
        "qualifyingUkraineOrStatelessHistory",
        "qualifyingStayAndRepresentation"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "d11"
      ]
    },
    {
      "key": "citizenship:cit.d328",
      "id": "cit.d328",
      "registry": "citizenship",
      "en": "Abkhazia and South Ossetia special procedure",
      "ru": "Абхазия и Южная Осетия",
      "provision": "Указ 328 п. 1",
      "facts": [
        "qualifyingCitizenshipOn2008_08_26AndAtFiling",
        "adultCapable"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "d328"
      ]
    },
    {
      "key": "citizenship:cit.d330",
      "id": "cit.d330",
      "registry": "citizenship",
      "en": "Transnistria residents",
      "ru": "Жители Приднестровья",
      "provision": "Указ 330 п. 1–4",
      "facts": [
        "permanentResidenceOn2026_05_15",
        "adultCapableOrQualifyingRepresentedPerson"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "d330"
      ]
    },
    {
      "key": "citizenship:cit.d821_existing",
      "id": "cit.d821_existing",
      "registry": "citizenship",
      "en": "Decree 821 existing status or family review",
      "ru": "Особый порядок для существующих статусов и семьи",
      "provision": "Указ 821, Положение о гражданстве",
      "facts": [
        "existingQualifyingStatusOrFamily"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "d821"
      ]
    },
    {
      "key": "citizenship:cit.birth",
      "id": "cit.birth",
      "registry": "citizenship",
      "en": "Citizenship by birth or adoption",
      "ru": "Гражданство по рождению/усыновлению",
      "provision": "ст. 13",
      "facts": [
        "birthDate",
        "birthPlace",
        "parentsCitizenshipsAtBirth",
        "applicableHistoricalLaw"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a13"
      ]
    },
    {
      "key": "citizenship:cit.recognition",
      "id": "cit.recognition",
      "registry": "citizenship",
      "en": "Recognition as citizen",
      "ru": "Признание гражданином",
      "provision": "ст. 19 ч. 1 п. 1–3",
      "facts": [
        "qualifyingSovietResidenceOrReturnOrHistoricalServiceFamily"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a19"
      ]
    },
    {
      "key": "citizenship:cit.passport_admission",
      "id": "cit.passport_admission",
      "registry": "citizenship",
      "en": "Prior passport without lawful acquisition",
      "ru": "Ранее выданный паспорт без приобретения гражданства",
      "provision": "ст. 44 ч. 1–2",
      "facts": [
        "foreignCitizen",
        "russianPassportOrDocumentBeforeLawEffective",
        "citizenshipNotAcquiredLawfully"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a44"
      ]
    },
    {
      "key": "citizenship:cit.passport_recognition",
      "id": "cit.passport_recognition",
      "registry": "citizenship",
      "en": "Recognition after prior passport",
      "ru": "Признание после ранее выданного паспорта",
      "provision": "ст. 44 ч. 3–4",
      "facts": [
        "qualifyingPassportStatelessHistoryOrChild"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "a44"
      ]
    },
    {
      "key": "citizenship:cit.option",
      "id": "cit.option",
      "registry": "citizenship",
      "en": "Citizenship option",
      "ru": "Оптация при изменении границы",
      "provision": "ст. 12 п. 4, ст. 20",
      "facts": [
        "applicableTreatyOrConstitutionalLaw"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "law"
      ]
    },
    {
      "key": "citizenship:cit.other_treaty",
      "id": "cit.other_treaty",
      "registry": "citizenship",
      "en": "Other treaty review",
      "ru": "Иные международные договоры",
      "provision": "ст. 12 п. 5",
      "facts": [
        "specificTreatyConfirmed"
      ],
      "group": "citizenship",
      "approved": false,
      "executable": false,
      "manualReview": true,
      "sourceIds": [
        "law"
      ]
    },
    {
      "key": "entry-work-stay:entry.visafree",
      "id": "entry.visafree",
      "registry": "entry-work-stay",
      "en": "Visa-free entry",
      "ru": "Безвизовый въезд",
      "provision": "115-ФЗ ст. 5; международный договор",
      "facts": [
        "travelDocumentCitizenship",
        "purpose",
        "applicableVisaFreeTreatyOrRule"
      ],
      "group": "entry",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "mid",
        "stay"
      ]
    },
    {
      "key": "entry-work-stay:entry.evisa",
      "id": "entry.evisa",
      "registry": "entry-work-stay",
      "en": "Unified electronic visa",
      "ru": "Единая электронная виза",
      "provision": "114-ФЗ; правила МИД",
      "facts": [
        "eligibleTravelDocumentNationality",
        "eligiblePurpose",
        "eligibleCheckpoint",
        "passportValidity"
      ],
      "group": "entry",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "evisa",
        "mid"
      ]
    },
    {
      "key": "entry-work-stay:entry.tourist",
      "id": "entry.tourist",
      "registry": "entry-work-stay",
      "en": "Tourist visa",
      "ru": "Туристическая виза",
      "provision": "114-ФЗ ст. 25.6",
      "facts": [
        "tourismPurpose",
        "qualifyingTouristConfirmation"
      ],
      "group": "entry",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "visa",
        "consular"
      ]
    },
    {
      "key": "entry-work-stay:entry.private",
      "id": "entry.private",
      "registry": "entry-work-stay",
      "en": "Private visa",
      "ru": "Частная виза",
      "provision": "114-ФЗ ст. 25.6",
      "facts": [
        "privateVisit",
        "qualifyingInvitationOrConsularDecision"
      ],
      "group": "entry",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "visa",
        "visaReg"
      ]
    },
    {
      "key": "entry-work-stay:entry.private_family",
      "id": "entry.private_family",
      "registry": "entry-work-stay",
      "en": "Private visa for close relative",
      "ru": "Частная виза близкого родственника гражданина РФ",
      "provision": "114-ФЗ ст. 25.6",
      "facts": [
        "qualifyingCloseRelativeRussian",
        "consularDecision"
      ],
      "group": "entry",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "visa",
        "visaReg"
      ]
    },
    {
      "key": "entry-work-stay:entry.private_compatriot",
      "id": "entry.private_compatriot",
      "registry": "entry-work-stay",
      "en": "Compatriot private visa",
      "ru": "Частная виза участника переселения",
      "provision": "114-ФЗ ст. 25.6",
      "facts": [
        "officialCompatriotParticipantOrFamily",
        "qualifyingMvdDecision"
      ],
      "group": "entry",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "visa"
      ]
    },
    {
      "key": "entry-work-stay:entry.business",
      "id": "entry.business",
      "registry": "entry-work-stay",
      "en": "Business visa",
      "ru": "Деловая виза",
      "provision": "114-ФЗ ст. 25.6",
      "facts": [
        "businessVisit",
        "qualifyingInvitationOrDecision"
      ],
      "group": "entry",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "visa",
        "visaReg"
      ]
    },
    {
      "key": "entry-work-stay:entry.study",
      "id": "entry.study",
      "registry": "entry-work-stay",
      "en": "Student visa",
      "ru": "Учебная виза",
      "provision": "114-ФЗ ст. 25.6",
      "facts": [
        "admission",
        "educationInvitation"
      ],
      "group": "entry",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "visa",
        "visaReg"
      ]
    },
    {
      "key": "entry-work-stay:entry.study_family",
      "id": "entry.study_family",
      "registry": "entry-work-stay",
      "en": "Student family visa",
      "ru": "Учебная виза члена семьи",
      "provision": "114-ФЗ ст. 25.6",
      "facts": [
        "qualifyingStudentProgramInstitution",
        "qualifyingFamily",
        "institutionInvitation"
      ],
      "group": "entry",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "visa",
        "visaReg"
      ]
    },
    {
      "key": "entry-work-stay:entry.work",
      "id": "entry.work",
      "registry": "entry-work-stay",
      "en": "Work visa",
      "ru": "Рабочая виза",
      "provision": "114-ФЗ ст. 25.6",
      "facts": [
        "qualifyingEmployerInvitation",
        "workAuthorizationOrExemption"
      ],
      "group": "entry",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "visa",
        "visaReg"
      ]
    },
    {
      "key": "entry-work-stay:entry.work_family",
      "id": "entry.work_family",
      "registry": "entry-work-stay",
      "en": "Specialist family work visa",
      "ru": "Рабочая виза члена семьи специалиста",
      "provision": "114-ФЗ ст. 25.6",
      "facts": [
        "qualifyingHqsOrListedProfession",
        "qualifyingFamily",
        "employerInvitation"
      ],
      "group": "entry",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "visa",
        "visaReg",
        "hqs"
      ]
    },
    {
      "key": "entry-work-stay:entry.humanitarian",
      "id": "entry.humanitarian",
      "registry": "entry-work-stay",
      "en": "Humanitarian visa",
      "ru": "Гуманитарная виза",
      "provision": "114-ФЗ ст. 25.6",
      "facts": [
        "qualifyingHumanitarianPurpose",
        "invitationOrDecision"
      ],
      "group": "entry",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "visa",
        "visaReg"
      ]
    },
    {
      "key": "entry-work-stay:entry.rvp",
      "id": "entry.rvp",
      "registry": "entry-work-stay",
      "en": "Entry visa for RVP",
      "ru": "Виза для получения РВП",
      "provision": "114-ФЗ ст. 25.6",
      "facts": [
        "qualifyingRvpDecisionOrProcedure"
      ],
      "group": "entry",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "visa",
        "visaReg"
      ]
    },
    {
      "key": "entry-work-stay:entry.702",
      "id": "entry.702",
      "registry": "entry-work-stay",
      "en": "Decree 702 entry visa",
      "ru": "Частная виза по Указу 702",
      "provision": "Указ 702; консульский порядок",
      "facts": [
        "rvp.decree702",
        "consularConditions"
      ],
      "group": "entry",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "d702"
      ]
    },
    {
      "key": "entry-work-stay:entry.transit_special",
      "id": "entry.transit_special",
      "registry": "entry-work-stay",
      "en": "Transit and special visa review",
      "ru": "Транзит, дипломатические, служебные и иные специальные визы",
      "provision": "114-ФЗ; постановление 335",
      "facts": [
        "specialEntryPurposeOrPassport"
      ],
      "group": "entry",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "visaReg",
        "mid"
      ]
    },
    {
      "key": "entry-work-stay:entry.asylum",
      "id": "entry.asylum",
      "registry": "entry-work-stay",
      "en": "Asylum entry visa",
      "ru": "Виза для получения убежища",
      "provision": "114-ФЗ ст. 25.6",
      "facts": [
        "qualifyingAsylumProcedure"
      ],
      "group": "entry",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "visa",
        "visaReg"
      ]
    },
    {
      "key": "entry-work-stay:entry.883_review",
      "id": "entry.883_review",
      "registry": "entry-work-stay",
      "en": "Decree 883 entry review",
      "ru": "Въезд по специальному порядку Указа 883",
      "provision": "Указ 883; проверить консульские правила",
      "facts": [
        "recognizedOrProspective883Applicant",
        "consularProcedureConfirmed"
      ],
      "group": "entry",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "mid",
        "visaReg"
      ]
    },
    {
      "key": "entry-work-stay:work.permit",
      "id": "work.permit",
      "registry": "entry-work-stay",
      "en": "Ordinary work permit",
      "ru": "Обычное разрешение на работу",
      "provision": "115-ФЗ ст. 13, 18",
      "facts": [
        "visaRequiredWorkRoute",
        "employerAndWorkPermitConditions"
      ],
      "group": "work",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "work"
      ]
    },
    {
      "key": "entry-work-stay:work.patent",
      "id": "work.patent",
      "registry": "entry-work-stay",
      "en": "Work patent",
      "ru": "Патент",
      "provision": "115-ФЗ ст. 13.3",
      "facts": [
        "eligibleVisaFreeWorker",
        "age18Plus",
        "patentIssuedAndPaid",
        "regionalAndOccupationConditions"
      ],
      "group": "work",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "patent",
        "stay"
      ]
    },
    {
      "key": "entry-work-stay:work.eaeu",
      "id": "work.eaeu",
      "registry": "entry-work-stay",
      "en": "EAEU employment",
      "ru": "Работа граждан ЕАЭС",
      "provision": "Договор ЕАЭС ст. 97",
      "facts": [
        "citizenshipAM_BY_KZ_KG",
        "qualifyingEmploymentOrCivilContract"
      ],
      "group": "work",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "eaeu",
        "stay"
      ]
    },
    {
      "key": "entry-work-stay:work.hqs",
      "id": "work.hqs",
      "registry": "entry-work-stay",
      "en": "Highly qualified specialist",
      "ru": "Высококвалифицированный специалист",
      "provision": "115-ФЗ ст. 13.2",
      "facts": [
        "qualifyingEmployer",
        "qualifyingSalaryAndCategory",
        "hqsPermit"
      ],
      "group": "work",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "hqs",
        "future241",
        "future241a2",
        "hqs2027"
      ]
    },
    {
      "key": "entry-work-stay:work.resident",
      "id": "work.resident",
      "registry": "entry-work-stay",
      "en": "Employment with residence permit",
      "ru": "Работа с РВП, РВПО или ВНЖ",
      "provision": "115-ФЗ ст. 13 п. 4",
      "facts": [
        "validResidenceStatus",
        "applicableRegionalAndOccupationRestrictions"
      ],
      "group": "work",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "work"
      ]
    },
    {
      "key": "entry-work-stay:work.student",
      "id": "work.student",
      "registry": "entry-work-stay",
      "en": "Student employment",
      "ru": "Работа студента",
      "provision": "115-ФЗ ст. 13 п. 4 подп. 6, 7, 7.1",
      "facts": [
        "qualifyingStudentCategory",
        "applicableWorkTimeAndProgram"
      ],
      "group": "work",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "work"
      ]
    },
    {
      "key": "entry-work-stay:work.refugee",
      "id": "work.refugee",
      "registry": "entry-work-stay",
      "en": "Refugee or temporary asylum employment",
      "ru": "Беженец или временное убежище",
      "provision": "115-ФЗ ст. 13 п. 4",
      "facts": [
        "validRecognizedRefugeeOrTemporaryAsylumStatus"
      ],
      "group": "work",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "work"
      ]
    },
    {
      "key": "entry-work-stay:work.special",
      "id": "work.special",
      "registry": "entry-work-stay",
      "en": "Other work exemptions",
      "ru": "Иные исключения и специальные категории",
      "provision": "115-ФЗ ст. 13 п. 4, ст. 13.5",
      "facts": [
        "specificStatutoryExemptionOrSpecialPermit"
      ],
      "group": "work",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "work",
        "stay"
      ]
    },
    {
      "key": "entry-work-stay:stay.visa",
      "id": "stay.visa",
      "registry": "entry-work-stay",
      "en": "Stay under visa",
      "ru": "Пребывание по визе",
      "provision": "115-ФЗ ст. 5 п. 1–2",
      "facts": [
        "validVisa",
        "permittedStayDays",
        "entryDates"
      ],
      "group": "stay",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "stay",
        "visaReg"
      ]
    },
    {
      "key": "entry-work-stay:stay.visafree",
      "id": "stay.visafree",
      "registry": "entry-work-stay",
      "en": "Visa-free stay",
      "ru": "Пребывание без визы",
      "provision": "115-ФЗ ст. 5 п. 1–2",
      "facts": [
        "visaFreeEntry",
        "allRelevantEntryExitDates",
        "applicableExceptions"
      ],
      "group": "stay",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "stay",
        "mid"
      ]
    },
    {
      "key": "entry-work-stay:stay.pending_residence",
      "id": "stay.pending_residence",
      "registry": "entry-work-stay",
      "en": "Pending residence application",
      "ru": "Принято заявление на РВП или ВНЖ",
      "provision": "115-ФЗ ст. 5 п. 2; приказ 926",
      "facts": [
        "applicationAndRequiredDocumentsOfficiallyAccepted",
        "acceptedBeforeStayExpires"
      ],
      "group": "stay",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "stay",
        "order926"
      ]
    },
    {
      "key": "entry-work-stay:stay.study",
      "id": "stay.study",
      "registry": "entry-work-stay",
      "en": "Stay extension for study",
      "ru": "Продление пребывания в связи с обучением",
      "provision": "115-ФЗ ст. 5 п. 7",
      "facts": [
        "qualifyingEnrollmentOrTransfer",
        "institutionPetition"
      ],
      "group": "stay",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "stay",
        "order926"
      ]
    },
    {
      "key": "entry-work-stay:stay.study_bridge",
      "id": "stay.study_bridge",
      "registry": "entry-work-stay",
      "en": "Education transition stay",
      "ru": "Переход между уровнями образования",
      "provision": "115-ФЗ ст. 5 п. 7",
      "facts": [
        "completedQualifyingEducation",
        "intendsNextQualifyingEducationLevel",
        "extensionPetition"
      ],
      "group": "stay",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "stay"
      ]
    },
    {
      "key": "entry-work-stay:stay.study_family",
      "id": "stay.study_family",
      "registry": "entry-work-stay",
      "en": "Student family stay",
      "ru": "Пребывание семьи студента",
      "provision": "115-ФЗ ст. 5 п. 7",
      "facts": [
        "qualifyingStudentInstitutionProgramAndFamily",
        "dependencyWhereRequired"
      ],
      "group": "stay",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "stay"
      ]
    },
    {
      "key": "entry-work-stay:stay.patent",
      "id": "stay.patent",
      "registry": "entry-work-stay",
      "en": "Stay under patent",
      "ru": "Пребывание по патенту",
      "provision": "115-ФЗ ст. 5 п. 5",
      "facts": [
        "validPatentAndTimelyPayments",
        "treatyAllowsEmployment"
      ],
      "group": "stay",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "stay",
        "patent"
      ]
    },
    {
      "key": "entry-work-stay:stay.patent_child",
      "id": "stay.patent_child",
      "registry": "entry-work-stay",
      "en": "Dependent child of patent holder",
      "ru": "Пребывание ребёнка обладателя патента",
      "provision": "115-ФЗ ст. 5 п. 5",
      "facts": [
        "under18",
        "dependentChild",
        "validParentPatent",
        "applicablePaymentRules"
      ],
      "group": "stay",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "stay",
        "future241"
      ]
    },
    {
      "key": "entry-work-stay:stay.work_contract",
      "id": "stay.work_contract",
      "registry": "entry-work-stay",
      "en": "Stay linked to exempt employment",
      "ru": "Пребывание при работе без разрешения",
      "provision": "115-ФЗ ст. 5 п. 9; ЕАЭС ст. 97",
      "facts": [
        "qualifyingWorkExemption",
        "validContract",
        "familyWhereApplicable"
      ],
      "group": "stay",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "stay",
        "eaeu",
        "order926"
      ]
    },
    {
      "key": "entry-work-stay:stay.family",
      "id": "stay.family",
      "registry": "entry-work-stay",
      "en": "Family-based visa-free stay",
      "ru": "Продление по семье гражданина РФ или обладателя ВНЖ",
      "provision": "115-ФЗ ст. 5 п. 10",
      "facts": [
        "visaFreeEntry",
        "qualifyingFamilyRussianOrForeignPermanentResidentWithResidenceInRussia"
      ],
      "group": "stay",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "stay",
        "order926"
      ]
    },
    {
      "key": "entry-work-stay:stay.compatriot",
      "id": "stay.compatriot",
      "registry": "entry-work-stay",
      "en": "Compatriot stay extension",
      "ru": "Продление участнику переселения",
      "provision": "115-ФЗ ст. 5 п. 11",
      "facts": [
        "officialCompatriotParticipantOrFamily",
        "validCertificate"
      ],
      "group": "stay",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "stay",
        "order926"
      ]
    },
    {
      "key": "entry-work-stay:stay.hqs",
      "id": "stay.hqs",
      "registry": "entry-work-stay",
      "en": "HQS stay extension",
      "ru": "Пребывание ВКС и семьи",
      "provision": "115-ФЗ ст. 5 п. 2, 5; ст. 13.2",
      "facts": [
        "validHqsPermitOrQualifyingAcceptedPetition",
        "familyWhereApplicable"
      ],
      "group": "stay",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "stay",
        "hqs"
      ]
    },
    {
      "key": "entry-work-stay:stay.changed_circumstances",
      "id": "stay.changed_circumstances",
      "registry": "entry-work-stay",
      "en": "Changed circumstances review",
      "ru": "Индивидуальное продление или сокращение",
      "provision": "115-ФЗ ст. 5 п. 3; приказ 926",
      "facts": [
        "qualifyingChangedCircumstances",
        "individualDecision"
      ],
      "group": "stay",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "stay",
        "order926"
      ]
    },
    {
      "key": "entry-work-stay:stay.protection_identity",
      "id": "stay.protection_identity",
      "registry": "entry-work-stay",
      "en": "Protection and identity status review",
      "ru": "Убежище, установление личности и специальные статусы",
      "provision": "115-ФЗ; приказ 926",
      "facts": [
        "qualifyingProtectionOrIdentityProcedure"
      ],
      "group": "stay",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "stay",
        "order926"
      ]
    },
    {
      "key": "entry-work-stay:business.ownership",
      "id": "business.ownership",
      "registry": "entry-work-stay",
      "en": "Company ownership",
      "ru": "Создание компании или владение долей",
      "provision": "Отдельно корпоративное и миграционное право",
      "facts": [
        "businessPlan",
        "lawfulStay",
        "roleAndWorkAuthorization"
      ],
      "group": "business",
      "approved": false,
      "executable": false,
      "manualReview": false,
      "sourceIds": [
        "work",
        "visa"
      ]
    }
  ],
  "aliases": [
    {
      "from": "rvpo:vnzh.honours_degree",
      "to": "vnzh:vnzh.honours_degree"
    },
    {
      "from": "vnzh:vnzh.after_rvpo",
      "to": "rvpo:rvpo.to_vnzh"
    }
  ],
  "sharedValuesCodes": [
    "AU",
    "AT",
    "AL",
    "AD",
    "BS",
    "BE",
    "BG",
    "GB",
    "DE",
    "GR",
    "DK",
    "IE",
    "IS",
    "ES",
    "IT",
    "CA",
    "CY",
    "LV",
    "LT",
    "LI",
    "LU",
    "MT",
    "FM",
    "MC",
    "NL",
    "NZ",
    "NO",
    "PL",
    "PT",
    "KR",
    "RO",
    "SM",
    "MK",
    "SG",
    "SI",
    "US",
    "TW",
    "UA",
    "FI",
    "FR",
    "HR",
    "ME",
    "CZ",
    "CH",
    "SE",
    "EE",
    "JP"
  ],
  "repeat702": "2027-02-01"
};
if(typeof module!=="undefined"&&module.exports)module.exports=NavigatorRouteData;
