"use strict";
const assert=require("node:assert/strict"),R=require("./route-engine.js"),V=require("./result-view.js"),M=require("./roadmap-engine.js"),I=require("../i18n/i18n.js"),G=require("../guide/guide-engine.js"),L=require("../guide/guide-i18n.js"),Q=require("./question-data.js");
const N={
  "heading": "Checks relevant to your stay and work",
  "visa": "Check both visa validity and the authorized period of stay. Migration registration alone does not extend lawful stay.",
  "visafree": "The general visa-free limit is 90 days per calendar year in total and 90 days continuously, subject to statutory or treaty exceptions and extensions. Leaving Russia does not reset the annual limit.",
  "accepted": "Verify that the competent authority accepted your RVP application and required documents or your VNZh application by the expiry of lawful stay. Confirm the extension procedure, visa and registration separately; acceptance alone does not establish work rights.",
  "appointment": "An appointment is not formal acceptance of a residence application and does not by itself extend lawful stay. Check your actual expiry date and another lawful basis if needed.",
  "student": "Check student stay with your institution. After qualifying studies, an extension of up to 30 calendar days may be available for admission to another qualifying education level; it is not automatic. Student family and employment rules are separate.",
  "patent": "Check patent validity, advance tax payments and region. From 1 January 2027, check additional advance payments for each dependent foreign child under 18 staying under the parent's patent and the separate income and departure rules. Other lawful grounds and statutory exceptions must be checked.",
  "permit": "For an ordinary work permit, check employer, region and validity. From 1 January 2027, separate income-based refusal or annulment provisions apply, with statutory exceptions and reporting periods starting in 2027; do not infer automatic loss of status.",
  "eaeu": "EAEU citizenship may allow work without a patent or work permit under the treaty. Verify the contract and lawful stay of the worker and family. If the contract ends early after 90 days from entry, the treaty provides 15 days to conclude a new one. Check the exact circumstances.",
  "exempt": "From 1 March 2027, check whether new income-related stay-reduction rules apply to work without a patent or work permit. Treaty interaction, Union State exceptions, dependent family and official verification matter. No automatic shortening or departure deadline is determined here.",
  "resident": "For an existing RVP or VNZh, check the annual residence notification, applicable income evidence and exceptions. From 1 January 2027, verify updated documentary and reporting requirements. Do not equate residence notification with employment-income checks.",
  "family": "For visa-free stay based on a Russian or qualifying permanent-resident family member, check the exact relationship, residence and extension procedure. Each extension may be up to one year; this does not automatically grant employment rights."
};
const cases=[
  [
    {
      "currentStatus": "visa"
    },
    [
      "visa"
    ]
  ],
  [
    {
      "currentStatus": "visafree"
    },
    [
      "visafree"
    ]
  ],
  [
    {
      "currentStatus": "visa",
      "pendingApplication": "rvp"
    },
    [
      "visa",
      "accepted"
    ]
  ],
  [
    {
      "currentStatus": "visa",
      "pendingApplication": "vnzh"
    },
    [
      "visa",
      "accepted"
    ]
  ],
  [
    {
      "currentStatus": "visa",
      "pendingApplication": "rvpo"
    },
    [
      "visa"
    ]
  ],
  [
    {
      "currentStatus": "visafree",
      "pendingApplication": "appointment"
    },
    [
      "visafree",
      "appointment"
    ]
  ],
  [
    {
      "currentStatus": "visa",
      "educationFacts": [
        "current"
      ]
    },
    [
      "visa",
      "student"
    ]
  ],
  [
    {
      "currentStatus": "visa",
      "educationFacts": [
        "completed"
      ]
    },
    [
      "visa",
      "student"
    ]
  ],
  [
    {
      "currentStatus": "visafree",
      "workConditions": [
        "patent"
      ]
    },
    [
      "visafree",
      "patent"
    ]
  ],
  [
    {
      "currentStatus": "visa",
      "workConditions": [
        "permit"
      ]
    },
    [
      "visa",
      "permit"
    ]
  ],
  [
    {
      "currentStatus": "visa",
      "workConditions": [
        "permit",
        "hqs"
      ]
    },
    [
      "visa"
    ]
  ],
  [
    {
      "citizenships": "Armenia",
      "currentStatus": "visafree",
      "workFacts": [
        "employed"
      ]
    },
    [
      "visafree",
      "eaeu",
      "exempt"
    ]
  ],
  [
    {
      "citizenships": "Belarus",
      "currentStatus": "visafree",
      "workFacts": [
        "employed"
      ]
    },
    [
      "visafree",
      "eaeu"
    ]
  ],
  [
    {
      "citizenships": "Kazakhstan",
      "primaryGoal": "workStudy",
      "goalDetail": "work"
    },
    [
      "eaeu"
    ]
  ],
  [
    {
      "citizenships": "Kazakhstan",
      "currentStatus": "visafree",
      "workConditions": [
        "patent"
      ]
    },
    [
      "visafree",
      "patent",
      "eaeu"
    ]
  ],
  [
    {
      "citizenships": "France",
      "currentStatus": "rvp",
      "workConditions": [
        "permit"
      ],
      "pendingApplication": "vnzh"
    },
    [
      "resident"
    ]
  ],
  [
    {
      "citizenships": "France",
      "currentStatus": "vnzh"
    },
    [
      "resident"
    ]
  ],
  [
    {
      "currentStatus": "rvpo",
      "educationFacts": [
        "current"
      ]
    },
    []
  ],
  [
    {
      "currentStatus": "visafree",
      "familyStatus:spouse": [
        "russian"
      ]
    },
    [
      "visafree",
      "family"
    ]
  ],
  [
    {
      "currentStatus": "visafree",
      "familyStatus:other": [
        "russian"
      ]
    },
    [
      "visafree"
    ]
  ],
  [
    {
      "currentStatus": "visafree",
      "riskScreen": "current",
      "workConditions": [
        "patent"
      ]
    },
    []
  ],
  [
    {
      "currentStatus": "visafree",
      "ageBand": "14_17"
    },
    []
  ],
  [
    {
      "citizenships": "Russia, France",
      "currentStatus": "visafree"
    },
    []
  ],
  [
    {
      "citizenships": "France",
      "primaryGoal": "temporary",
      "goalDetail": "visit"
    },
    []
  ],
  [
    {},
    []
  ]
];
let n=0;for(const [a,ids] of cases){const s=R.evaluate(a),m=M.build(a,s),v=V.build(a,s,m),g=G.build({result:v,roadmap:m,screen:s});assert.deepEqual(s.stayWorkNotices,ids.map(k=>N[k]));assert.deepEqual(v.stayWorkNotices,s.stayWorkNotices);assert.equal(s.releaseEnabled,false);assert.ok(s.all.every(x=>!x.approved&&!x.executable));n+=4;for(const lang of ["en","ru","fr","de","es","zh"]){for(const k of ids){const translated=I.translate(lang,N[k]);assert.ok(lang==="en"?translated===N[k]:translated!==N[k]);n++;if(g.previewAllowed){const local=L.localize(lang,g,m,v);assert.ok(local.risks.includes(translated));n++;}}}if(s.urgent||s.reviewRequired){assert.equal(g.previewAllowed,false);n++;}}
assert.equal(Q.length,44);n++;for(const lang of ["ru","fr","de","es","zh"]){for(const x of Object.values(N)){assert.notEqual(I.translate(lang,x),x);n++;}}console.log("PASS",n,"stay/work contextual, localization and guide assertions");
