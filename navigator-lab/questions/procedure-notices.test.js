"use strict";
const assert=require("node:assert/strict"),V=require("./result-view.js"),R=require("./route-engine.js"),M=require("./roadmap-engine.js"),G=require("../guide/guide-engine.js"),L=require("../guide/guide-i18n.js"),I=require("../i18n/i18n.js"),Q=require("./question-data.js");
const N={
  "heading": "Procedures to prepare for",
  "registration": "Check migration registration at your actual place of stay with the host. The general notification period is seven working days; special accommodation, treaty and programme rules may differ. Registration alone does not extend lawful stay.",
  "residenceRegistration": "After receiving RVP, RVPO or VNZh, check residence registration if you have the right to use the dwelling. The general period is seven working days from receipt of the permit or arrival at the chosen residence. If residence registration is not available, check the separate stay-registration rules.",
  "moscow": "If you will stay in Moscow or Moscow Oblast, check whether the special migration-registration experiment and the Amina app apply to your visa-free stay. Certain non-work stays exceeding 90 days have been included since 1 September 2026. Category, exceptions and actual residence must be verified; location alone is not enough.",
  "medical": "For covered work arrivals or non-work arrivals for over 90 days, check medical examination and biometrics separately. Since 1 September 2026, the general initial medical deadline for covered arrivals is 30 calendar days from entry; the usual biometrics deadlines are 30 days for work and 90 days for the specified non-work stays. Check prior examinations, exemptions and any change of purpose; use an authorized clinic and request a paper extract if needed.",
  "repeat": "For covered temporary stays, verify repeat medical examination: normally within 30 calendar days after one year from the previous examination. Prior examinations and exemptions matter; highly qualified specialists and their families have a separate repeat-examination rule.",
  "hqs": "For highly qualified specialists and their families, check the special repeat-medical rule: generally 30 calendar days from the work-permit extension decision, or entry if abroad on that date. Verify the actual status and dates.",
  "permitMedical": "For RVP, RVPO or VNZh applications, verify the procedure-specific medical documents, authorized medical organization and fingerprinting requirements. The filing route determines the deadlines; do not reuse the temporary-stay deadline automatically.",
  "language": "Before paying for a language exam for RVP, VNZh, a patent or ordinary work permit, check the required level, statutory exemptions and whether an existing recognized education document or certificate is sufficient. The rules differ by procedure.",
  "decreeLanguage": "For the RVP route under Decree 702 or the qualifying RVP route under Decree 883, the language, history and law proof requirement is waived. Verify the exact basis; a later VNZh or citizenship application has separate rules.",
  "rvpoLanguage": "RVPO is not listed among the procedures requiring the migration language certificate under Article 15.1 of Law 115-FZ. Admission or study requirements and any later VNZh or citizenship procedure are separate.",
  "citLanguage": "Citizenship has its own language, history and law requirements and exemptions. Check the chosen citizenship basis and accepted evidence; do not carry over RVP or VNZh exemptions automatically."
};
const fixtures=[
  [
    {
      "primaryGoal": "temporary",
      "goalDetail": "visit",
      "horizon": "short",
      "location": "abroad"
    },
    [],
    [
      "registration"
    ]
  ],
  [
    {
      "primaryGoal": "temporary",
      "goalDetail": "visit",
      "location": "ru",
      "currentStatus": "visa"
    },
    [],
    [
      "registration"
    ]
  ],
  [
    {
      "location": "ru",
      "currentStatus": "visafree",
      "targetRegion": "Москва",
      "workFacts": [
        "employed"
      ],
      "workConditions": [
        "patent"
      ]
    },
    [],
    [
      "registration",
      "moscow",
      "medical",
      "repeat",
      "language"
    ]
  ],
  [
    {
      "location": "ru",
      "currentStatus": "visa",
      "targetRegion": "Москва",
      "workConditions": [
        "hqs"
      ]
    },
    [],
    [
      "registration",
      "medical",
      "hqs"
    ]
  ],
  [
    {
      "location": "ru",
      "currentStatus": "rvp",
      "targetRegion": "Moscow",
      "workFacts": [
        "employed"
      ]
    },
    [],
    [
      "residenceRegistration"
    ]
  ],
  [
    {
      "location": "ru",
      "currentStatus": "rvpo",
      "educationFacts": [
        "current"
      ]
    },
    [],
    [
      "residenceRegistration"
    ]
  ],
  [
    {
      "location": "ru",
      "currentStatus": "vnzh",
      "primaryGoal": "citizenship"
    },
    [
      {
        "id": "citizenship",
        "refs": [
          "cit.general"
        ]
      }
    ],
    [
      "residenceRegistration",
      "citLanguage"
    ]
  ],
  [
    {
      "location": "abroad",
      "primaryGoal": "settle",
      "targetRegion": "Moscow Oblast"
    },
    [
      {
        "id": "rvp",
        "refs": [
          "rvp.decree702"
        ]
      }
    ],
    [
      "registration",
      "residenceRegistration",
      "moscow",
      "medical",
      "permitMedical",
      "decreeLanguage"
    ]
  ],
  [
    {
      "location": "abroad",
      "primaryGoal": "settle"
    },
    [
      {
        "id": "rvp",
        "refs": [
          "rvp.decree883_family"
        ]
      }
    ],
    [
      "registration",
      "residenceRegistration",
      "medical",
      "permitMedical",
      "decreeLanguage"
    ]
  ],
  [
    {
      "location": "abroad",
      "primaryGoal": "settle"
    },
    [
      {
        "id": "rvp",
        "refs": [
          "rvp.decree702"
        ]
      },
      {
        "id": "vnzh",
        "refs": [
          "vnzh.general_rvp"
        ]
      }
    ],
    [
      "registration",
      "residenceRegistration",
      "medical",
      "permitMedical",
      "language",
      "decreeLanguage"
    ]
  ],
  [
    {
      "location": "abroad",
      "primaryGoal": "settle"
    },
    [
      {
        "id": "vnzh",
        "refs": [
          "vnzh.decree883_principal"
        ]
      }
    ],
    [
      "registration",
      "residenceRegistration",
      "medical",
      "permitMedical",
      "language"
    ]
  ],
  [
    {
      "location": "abroad",
      "primaryGoal": "workStudy",
      "goalDetail": "study"
    },
    [
      {
        "id": "rvpo",
        "refs": [
          "rvpo.initial"
        ]
      }
    ],
    [
      "registration",
      "residenceRegistration",
      "medical",
      "permitMedical",
      "rvpoLanguage"
    ]
  ],
  [
    {
      "location": "ru",
      "currentStatus": "rvp",
      "primaryGoal": "settle"
    },
    [
      {
        "id": "repeat702",
        "refs": [
          "rvp.decree702"
        ]
      }
    ],
    [
      "residenceRegistration",
      "permitMedical",
      "decreeLanguage"
    ]
  ],
  [
    {
      "location": "ru",
      "currentStatus": "visa",
      "riskScreen": "current",
      "primaryGoal": "settle"
    },
    [],
    []
  ],
  [
    {
      "location": "ru",
      "currentStatus": "visafree",
      "primaryGoal": "status"
    },
    [],
    []
  ],
  [
    {},
    [],
    []
  ],
  [
    {
      "location": "abroad",
      "primaryGoal": "unsure"
    },
    [],
    []
  ],
  [
    {
      "location": "abroad",
      "primaryGoal": "temporary",
      "horizon": "year",
      "targetRegion": "Московская область"
    },
    [],
    [
      "registration",
      "moscow",
      "medical"
    ]
  ]
];
let n=0;for(const [a,steps,ids] of fixtures){const screen={all:[],urgent:false,reviewRequired:false},roadmap={primary:steps.length?{id:"fixture",en:"Fixture",steps,basisState:"reported_status"}:null,alternatives:[],nextActions:[]};const v=V.build(a,screen,roadmap);assert.deepEqual(v.procedureNotices,ids.map(k=>N[k]));assert.equal(v.releaseEnabled,false);n+=2;}
for(const lang of ["en","ru","fr","de","es","zh"]){for(const x of Object.values(N)){assert.ok(lang==="en"?I.translate(lang,x)===x:I.translate(lang,x)!==x);n++;}}
const profiles=[{primaryGoal:"settle",location:"abroad",citizenships:"France",targetRegion:"Moscow"},{primaryGoal:"settle",location:"abroad",citizenships:"Nigeria",specialStatus:["883"]},{primaryGoal:"workStudy",goalDetail:"study",location:"abroad",citizenships:"Nigeria"},{primaryGoal:"citizenship",location:"ru",currentStatus:"vnzh",citizenships:"France"},{primaryGoal:"temporary",goalDetail:"visit",horizon:"short",location:"abroad",citizenships:"France"},{primaryGoal:"settle",location:"ru",currentStatus:"visa",citizenships:"France",riskScreen:"current"},{primaryGoal:"settle",location:"ru",currentStatus:"visafree",citizenships:"France",ageBand:"14_17"},{primaryGoal:"settle",location:"ru",currentStatus:"visafree",citizenships:"Russia, France"}];
let previews=0;for(const a of profiles){const s=R.evaluate(a),m=M.build(a,s),v=V.build(a,s,m),g=G.build({result:v,roadmap:m,screen:s});assert.ok(s.all.every(x=>!x.approved&&!x.executable));assert.equal(v.commercial.checkoutEnabled,false);n+=2;if(s.urgent||s.reviewRequired){assert.equal(v.procedureNotices.length,0);assert.equal(g.previewAllowed,false);n+=2;}if(g.previewAllowed){previews++;for(const lang of ["en","ru","fr","de","es","zh"]){const local=L.localize(lang,g,m,v);for(const notice of v.procedureNotices){assert.ok(local.risks.includes(I.translate(lang,notice)));n++;}assert.equal(local.issuanceAllowed,false);n++;}}}
assert.ok(previews>0);n++;assert.equal(Q.length,44);n++;console.log("PASS",n,"procedure guidance and localization assertions");
