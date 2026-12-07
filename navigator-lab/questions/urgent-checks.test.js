"use strict";
const assert=require("node:assert/strict"),R=require("./route-engine.js"),M=require("./roadmap-engine.js"),V=require("./result-view.js"),I=require("../i18n/i18n.js"),G=require("../guide/guide-engine.js"),S=require("../commerce/service-engine.js"),Q=require("./question-data.js");
const N={
  "heading": "What to do first",
  "general": "Seek individual legal review promptly if a current problem or deadline is involved. Do not wait to finish this assessment or buy a guide. Verify the decision, dates and current lawful status; no deadline is calculated here.",
  "detained": "If detained, seek prompt access to a lawyer and an interpreter if needed. Establish the authority, place of detention and legal basis; ask for copies of available decisions. Do not wait for an online response.",
  "removal": "Distinguish administrative expulsion from deportation. Obtain the actual decision, delivery date and enforcement status; appeal periods and procedures differ. A challenge does not automatically suspend enforcement.",
  "ban": "Check the exact entry-ban or undesirability decision, issuing authority, legal ground and relevant dates. A negative informational lookup does not guarantee entry. If already in Russia, check current lawful stay promptly.",
  "register": "Check the register of controlled persons using the official Ministry of Internal Affairs service separately. Identify the reason for inclusion and possible lawful grounds for removal; inclusion, removal and an entry ban are different issues. Do not enter passport data in this navigator.",
  "expiry": "Identify which permission or document expired or was shortened, the actual decision if any, and any separate lawful basis for stay. Registration expiry is not necessarily expiry of lawful stay. Verify departure obligations urgently where applicable.",
  "refusal": "Distinguish refusal of an application from annulment of an existing status. Identify whether the case concerns RVP, RVPO, VNZh, citizenship or another procedure. Administrative and judicial remedies and departure duties differ; do not assume an appeal preserves lawful stay.",
  "registration": "Review actual residence, the host and the applicable registration procedure, including any regional experiment. Check lawful stay and any written decision separately. A registration issue is not automatically an expulsion order.",
  "noticeYes": "Keep the decision and proof of when and how it was delivered or sent. Share copies with your lawyer privately, not in this questionnaire.",
  "noticeUnknown": "If no written decision is available or its existence is uncertain, request confirmation and a copy from the competent authority where appropriate. Do not assume that no decision exists or that no deadline is running.",
  "other": "If the type of problem is unknown or private, discuss it individually with a qualified lawyer. Do not enter medical results, criminal-case details or identifying documents here.",
  "registerLink": "Official register of controlled persons (Ministry of Internal Affairs)"
};
const cases=[
  [
    {
      "riskScreen": "current"
    },
    [
      "general"
    ],
    false
  ],
  [
    {
      "riskScreen": "current",
      "riskTypes": [
        "detained"
      ],
      "riskNotice": "yes"
    },
    [
      "general",
      "detained",
      "noticeYes"
    ],
    false
  ],
  [
    {
      "riskScreen": "current",
      "riskTypes": [
        "removal"
      ],
      "riskNotice": "no"
    },
    [
      "general",
      "removal",
      "noticeUnknown"
    ],
    false
  ],
  [
    {
      "riskScreen": "current",
      "riskTypes": [
        "ban"
      ],
      "riskNotice": "unknown"
    },
    [
      "general",
      "ban",
      "noticeUnknown"
    ],
    false
  ],
  [
    {
      "riskScreen": "current",
      "riskTypes": [
        "register"
      ]
    },
    [
      "general",
      "register"
    ],
    true
  ],
  [
    {
      "riskScreen": "current",
      "riskTypes": [
        "expiry",
        "refusal"
      ],
      "riskNotice": "yes"
    },
    [
      "general",
      "expiry",
      "refusal",
      "noticeYes"
    ],
    false
  ],
  [
    {
      "riskScreen": "current",
      "riskTypes": [
        "registration"
      ],
      "riskNotice": "yes"
    },
    [
      "general",
      "registration"
    ],
    false
  ],
  [
    {
      "riskScreen": "current",
      "riskTypes": [
        "other"
      ]
    },
    [
      "general",
      "other"
    ],
    false
  ],
  [
    {
      "riskScreen": "current",
      "riskTypes": [
        "prefer_not"
      ]
    },
    [
      "general",
      "other"
    ],
    false
  ],
  [
    {
      "riskScreen": "current",
      "riskTypes": [
        "unknown"
      ]
    },
    [
      "general",
      "other"
    ],
    false
  ],
  [
    {
      "primaryGoal": "status",
      "riskScreen": "unknown",
      "riskTypes": [
        "detained"
      ]
    },
    [
      "general"
    ],
    false
  ],
  [
    {
      "primaryGoal": "status",
      "riskScreen": "past",
      "riskTypes": [
        "ban"
      ],
      "riskNotice": "yes"
    },
    [
      "general",
      "ban",
      "noticeYes"
    ],
    false
  ],
  [
    {
      "primaryGoal": "settle",
      "riskScreen": "past",
      "riskTypes": [
        "register"
      ]
    },
    [],
    false
  ],
  [
    {
      "primaryGoal": "settle",
      "riskScreen": "no_known",
      "riskTypes": [
        "removal"
      ]
    },
    [],
    false
  ],
  [
    {},
    [],
    false
  ],
  [
    {
      "riskScreen": "current",
      "riskTypes": [
        "register",
        "detained",
        "detained",
        "removal",
        "ban",
        "expiry",
        "refusal",
        "registration"
      ],
      "riskNotice": "yes"
    },
    [
      "general",
      "detained",
      "removal",
      "ban",
      "register",
      "expiry",
      "refusal",
      "registration",
      "noticeYes"
    ],
    true
  ],
  [
    {
      "riskScreen": "current",
      "riskTypes": [
        "refusal"
      ],
      "riskNotice": "prefer_not"
    },
    [
      "general",
      "refusal"
    ],
    false
  ]
];
let n=0;for(const [a,ids,link] of cases){const s=R.evaluate(a),m=M.build(a,s),v=V.build(a,s,m),g=G.build({result:v,roadmap:m,screen:s}),service=S.build(a,s,m);assert.deepEqual(v.urgentChecks,{notices:ids.map(k=>N[k]),registerLink:link});assert.deepEqual(V.urgentChecks(a),v.urgentChecks);assert.equal(v.releaseEnabled,false);n+=3;if(ids.length){assert.equal(v.primary,null);assert.equal(v.alternatives.length,0);assert.equal(v.commercial.guideVisible,false);assert.equal(v.commercial.checkoutEnabled,false);assert.equal(g.previewAllowed,false);assert.equal(g.checkoutAllowed,false);assert.equal(service.cards.length,1);assert.equal(service.cards[0].id,"disputes");assert.equal(service.checkoutEnabled,false);assert.deepEqual(v.stayWorkNotices,[]);assert.deepEqual(v.procedureNotices,[]);n+=11;}for(const lang of ["ru","fr","de","es","zh"])for(const msg of v.urgentChecks.notices){assert.notEqual(I.translate(lang,msg),msg);n++;}}
assert.equal(Q.length,44);n++;for(const lang of ["ru","fr","de","es","zh"])for(const msg of Object.values(N)){assert.notEqual(I.translate(lang,msg),msg);n++;}
console.log("PASS",n,"urgent contextual, localization and commercial gate assertions");
