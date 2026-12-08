"use strict";
const assert=require("node:assert/strict"),g=require("./free-release-gates.json"),m=require("../legal/acceptance-matrix.json"),a=require("../legal/source-audit.json"),p=require("../privacy/data-policy.json");
assert.equal(g.version,"0.68");assert.equal(g.decision,"NO_GO_PUBLIC_RELEASE; LOCAL_REVIEW_READY");for(const k of ["releaseAuthorized","stagingAuthorized","legalApproval","ownerAcceptance","hostVerified","productionChanges"])assert.equal(g[k],false);assert.equal(g.baseline.routeRecords,m.routes.length);assert.equal(g.baseline.approvedRouteRecords,m.routes.filter(r=>r.approved).length);assert.equal(g.baseline.notices,m.notices.length);assert.equal(g.baseline.targetedReviews,a.acceptanceMatrix.targetedReview);assert.equal(g.baseline.priorityReferences,a.acceptanceMatrix.priorityReferences);assert.equal(g.baseline.priorityGaps,m.priorityGaps.length);assert.equal(g.baseline.conclusion,"success");assert.equal(g.baseline.jobs,9);assert.equal(g.gates.length,7);assert.equal(new Set(g.gates.map(x=>x.id)).size,7);assert.ok(g.gates.every(x=>!x.approved&&x.required&&x.owner));assert.ok(g.ownerDecisions.every(x=>x.status==="pending"));assert.equal(g.paid.task,24);assert.equal(g.paid.blocksFreeRelease,false);assert.equal(g.paid.productionEnabled,false);for(const k of ["productionGuideOffer","realPayments","accounts","documentUploads","serverAnswers"])assert.equal(g.proposedScope[k],false);assert.equal(p.publicRelease,false);assert.equal(p.staging.releaseAuthorized,false);assert.equal(m.releaseEnabled,false);console.log("PASS free release gates remain closed; review evidence matches baseline");

assert.equal(g.freeze.runtimeCommit,g.reviewedCommit);
assert.equal(g.freeze.runtimeFrozen,true);
assert.equal(g.freeze.kind,"owner_review_candidate");
assert.equal(g.baseline.version,"0.68.1");
assert.equal(g.baseline.runId,47984130547);
assert.equal(g.baseline.artifactId,16132868578);
assert.equal(g.baseline.unitTestFiles,37);
assert.equal(g.baseline.unitFailures,0);
assert.equal(g.baseline.integration.menuEntries,270);
assert.equal(g.baseline.integration.menuChecks,10);
assert.equal(g.baseline.integration.completedAssessments.length,3);
assert.equal(g.baseline.integration.guideIncluded,false);
assert.equal(g.baseline.integration.productionHostVerified,false);
console.log("PASS frozen owner-review candidate; no deployment authorization");

assert.equal(g.delta.productionAuthorized,false);assert.equal(g.delta.actualHostBaselineVerified,false);assert.equal(g.delta.applyToSeparateCopyOnly,true);assert.equal(g.delta.requiresExactTouchedFileHashes,true);assert.equal(g.delta.requiresPageInventoryMatch,true);
