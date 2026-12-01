// Standard reducing-balance EMI maths.
export const clamp=(v,a,b)=>Math.min(b,Math.max(a,Number.isFinite(+v)?+v:a));
export function calcEmi(P,annual,months){const r=annual/1200;const emi=r>0?P*r*Math.pow(1+r,months)/(Math.pow(1+r,months)-1):P/months;return{emi,total:emi*months,interest:emi*months-P}}
export function buildSchedule(P,annual,months){const r=annual/1200,{emi}=calcEmi(P,annual,months);let bal=P;const rows=[];for(let m=1;m<=months;m++){const interest=bal*r,principal=Math.min(bal,emi-interest),open=bal;bal=Math.max(0,bal-principal);rows.push({m,open,principal,interest,emi,close:bal<.5?0:bal})}return rows}
