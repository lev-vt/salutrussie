"use strict";
const NavigatorGuideSamples={
  "fr": {
    "primaryGoal": "settle",
    "citizenships": "France",
    "location": "abroad",
    "permanentResidence": "none"
  },
  "study": {
    "primaryGoal": "workStudy",
    "goalDetail": "study",
    "horizon": "citizenship",
    "citizenships": "Nigeria",
    "location": "abroad"
  },
  "kz": {
    "primaryGoal": "settle",
    "citizenships": "Kazakhstan",
    "location": "abroad"
  },
  "urgent": {
    "primaryGoal": "settle",
    "citizenships": "France",
    "riskScreen": "current"
  },
  "unsure": {
    "primaryGoal": "unsure",
    "citizenships": "France"
  },
  "invest": {
    "primaryGoal": "businessInvestment",
    "horizon": "multi",
    "citizenships": "India",
    "location": "abroad",
    "investmentFacts": [
      "invest"
    ]
  }
};
if(typeof module!=="undefined"&&module.exports)module.exports=NavigatorGuideSamples;
