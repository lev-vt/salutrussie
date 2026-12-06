"use strict";
// Synthetic in-memory payment domain; no real checkout or provider integration.
function makePaymentLab(){
 const orders=new Map(),keys=new Map(),payments=new Map(),artifacts=new Map();
 let seq=0,providerReads=0,generations=0,enabled=false,approved=true;
 // Synthetic fixture only: never represents an approved commercial price or a real person.
 const catalog={id:"synthetic-guide",amountMinor:12345,currency:"RUB",version:"test-price-v1"};
 const validOwner=o=>typeof o==="string"&&/^fixture-[a-z0-9-]{1,48}$/.test(o);
 const reject=code=>({ok:false,code});
 const copy=o=>JSON.parse(JSON.stringify(o));
 function gate(){return enabled&&approved;}
 function ownerOrder(owner,id){const o=orders.get(id);return validOwner(owner)&&o?.owner===owner?o:null;}
 function view(o){return {ok:true,id:o.id,state:o.state,amountMinor:o.amountMinor,currency:o.currency,productId:o.productId,priceVersion:o.priceVersion,downloadAvailable:o.state==="issued"&&gate(),mode:"synthetic_only"};}
 function createOrder(owner,request){
  if(!gate())return reject("sales_disabled");
  if(!validOwner(owner)||!request||request.productId!==catalog.id||typeof request.idempotencyKey!=="string"||!/^[a-zA-Z0-9_-]{1,80}$/.test(request.idempotencyKey))return reject("invalid_request");
  // Deliberately reject extra fields such as client-provided price, approval, status or user answers.
  if(Object.keys(request).some(k=>!["productId","idempotencyKey","assessmentId"].includes(k)))return reject("invalid_request");
  if(request.assessmentId!=="synthetic-approved-assessment")return reject("assessment_not_approved");
  const key=owner+":"+request.idempotencyKey;
  if(keys.has(key)){const existing=orders.get(keys.get(key));return existing.assessmentId===request.assessmentId&&existing.productId===request.productId?view(existing):reject("idempotency_conflict");}
  const id="lab-order-"+(++seq),paymentId="lab-payment-"+seq;
  const o={id,owner,assessmentId:request.assessmentId,productId:catalog.id,priceVersion:catalog.version,amountMinor:catalog.amountMinor,currency:catalog.currency,paymentId,state:"awaiting_payment"};
  orders.set(id,o);keys.set(key,id);
  payments.set(paymentId,{id:paymentId,merchantOrderId:id,amountMinor:o.amountMinor,currency:o.currency,status:"pending",merchant:"synthetic-merchant"});
  return view(o);
 }
 // Provider event is only a wake-up signal. Independently query the synthetic provider's stored payment.
 function reconcile(id){
  const o=orders.get(id);if(!o)return reject("not_found");
  if(["refunded","cancelled","disputed"].includes(o.state))return view(o);
  providerReads++;
  const pay=payments.get(o.paymentId);
  if(!pay||pay.id!==o.paymentId||pay.merchantOrderId!==o.id||pay.merchant!=="synthetic-merchant"||pay.amountMinor!==o.amountMinor||pay.currency!==o.currency)return reject("provider_mismatch");
  if(pay.status==="refunded"||pay.status==="disputed"||pay.status==="cancelled"){
   // An already paid order cannot be cancelled by a stale cancellation; quarantine instead.
   o.state=pay.status==="cancelled"&&["paid","issued","paid_review","fulfillment_failed"].includes(o.state)?"disputed":pay.status;
   artifacts.delete(o.id);return view(o);
  }
  if(pay.status!=="succeeded"){if(["paid","issued","fulfillment_failed"].includes(o.state)){o.state="paid_review";artifacts.delete(o.id);}return view(o);}
  if(!gate()){o.state="paid_review";artifacts.delete(o.id);return view(o);}
  if(o.state==="issued"&&artifacts.has(o.id))return view(o);
  o.state="paid";return view(o);
 }
 function refresh(owner,id){const o=ownerOrder(owner,id);return o?reconcile(id):reject("not_found");}
 function event({orderId}={}){return reconcile(orderId);}
 function issue(id,{simulateFailure=false}={}){
  const o=orders.get(id);if(!o)return reject("not_found");
  const verified=reconcile(id);if(!verified.ok)return verified;
  if(!gate())return reject("issuance_disabled");
  if(o.state==="issued"&&artifacts.has(id))return view(o);
  if(o.state!=="paid")return reject("not_paid");
  if(simulateFailure){o.state="fulfillment_failed";return reject("generation_failed");}
  generations++;artifacts.set(id,{type:"synthetic-placeholder",id:"fixture-document-"+id});
  o.state="issued";return view(o);
 }
 function download(owner,id){
  const o=ownerOrder(owner,id);if(!o)return reject("not_found");
  const checked=reconcile(id);if(!checked.ok)return checked;
  if(!gate()||o.state!=="issued"||!artifacts.has(id))return reject("download_unavailable");
  return {ok:true,artifact:copy(artifacts.get(id)),mode:"synthetic_only"};
 }
 // Test controls are deliberately not HTTP endpoints and must never be exposed in production.
 const fixture={enable:()=>{enabled=true},disable:()=>{enabled=false},setApproved:v=>{approved=v===true},payment:(id,patch)=>{const o=orders.get(id);if(!o)throw Error("unknown order");payments.set(o.paymentId,{...payments.get(o.paymentId),...patch});},stats:()=>({providerReads,generations,orders:orders.size})};
 return {createOrder,refresh,event,issue,download,fixture};
}
module.exports={makePaymentLab};
