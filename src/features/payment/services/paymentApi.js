// Backend integration points for Creditfly Payments.
// Every function below is a DEMO stub: it returns mock data and moves no money.
// Replace each with a call to YOUR secure backend. Never put secret keys in frontend code;
// the backend should hold provider credentials, create payments, verify signatures and validate webhooks.
const wait=(ms=500)=>new Promise(r=>setTimeout(r,ms));
export const BASE_URL='https://sandbox.api.example.invalid/v1';// placeholder, not a real endpoint
export const createPayment=async p=>{await wait();return{id:'pay_DEMO_'+Math.random().toString(36).slice(2,8),status:'created',demo:true,...p}};// POST /payments (backend)
export const verifyPayment=async id=>{await wait();return{id,status:'captured',demo:true}};// GET /payments/:id (backend verifies with provider)
export const createRefund=async r=>{await wait(700);return{id:'rfnd_DEMO_'+Math.random().toString(36).slice(2,8),status:'processing',demo:true,...r}};// POST /refunds (backend)
export const getSettlements=async()=>{await wait();return[]};// GET /settlements (backend)
export const validateWebhook=()=>{throw new Error('Webhook signatures must be validated on your server.')};
export const submitMerchantApplication=async a=>{await wait(900);return{reference:'MER-DEMO-'+Math.random().toString(36).slice(2,8).toUpperCase(),demo:true}};// POST /merchants (backend + secure document upload)
