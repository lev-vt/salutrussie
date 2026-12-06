"use strict";
function makePrivacyGuard(){
 function checkText(q,v){
  if(typeof v!=="string")return false;
  if(["none","unknown","prefer_not"].includes(v)||q.type==="date_optional")return true;
  const n=v.normalize("NFKC");
  // Detect common accidental identifiers only; never claim this anonymizes input.
  if(/@|https?:\/\/|www\.|[\u0000-\u001f\u007f]/i.test(n))return false;
  if(/(?:\d[\s().+\-]*){7,}/u.test(n)||/\b\d{3}[\s-]\d{3}[\s-]\d{3}[\s-]\d{2}\b/u.test(n))return false;
  if(/(?:passport|паспорт|снилс|телефон|phone|e-?mail|email|address|адрес)\s*[:=]/iu.test(n))return false;
  return true;
 }
 return {checkText};
}
const NavigatorPrivacyGuard=makePrivacyGuard();
if(typeof module!=="undefined"&&module.exports)module.exports=NavigatorPrivacyGuard;
