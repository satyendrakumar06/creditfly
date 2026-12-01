// -----------------------------------------------------------------------------
// Backend integration placeholders. Every function below is a DEMO stub.
// Replace each body with a call to your authorised backend / lender API.
// Never persist personal or financial data in localStorage — send it to the server.
// -----------------------------------------------------------------------------
export const DEMO_MODE=true;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
export async function submitEligibility(payload){/* POST /api/loans/eligibility */await wait(900);return{ok:true,demo:true}}
export async function submitApplication(payload){/* POST /api/loans/applications (multipart for documents) */await wait(1200);return{ok:true,demo:true,reference:'DEMO-'+Math.random().toString(36).slice(2,8).toUpperCase()}}
export async function uploadDocument(file,meta){/* POST /api/loans/documents (virus scan + encrypted storage) */await wait(400);return{ok:true,demo:true,name:file.name}}
const STAGES=['submitted','review','docs','verification','decision','approved'];
export async function trackApplication({reference,mobile}){/* GET /api/loans/applications/:ref  (verify mobile server-side) */await wait(800);
 if(/^(ERR|FAIL)/i.test(reference))throw new Error('We could not find an application matching those details.');
 let h=0;for(const c of reference)h=(h*31+c.charCodeAt(0))%97;const stage=h%6,rejected=stage===5&&h%2===0;
 return{demo:true,reference,stage:Math.min(stage,5),outcome:stage===5?(rejected?'rejected':'approved'):null,updated:'Sample data'}}
export async function getRepayment(){/* GET /api/loans/me/repayment */await wait(500);return{demo:true}}
