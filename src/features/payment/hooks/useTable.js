import {useMemo,useState} from 'react';
// Search + filters + sort + pagination for demo tables.
export default function useTable(rows,{pageSize=8,search=[],filters={},sort:s0={k:null,d:'desc'}}={}){const [q,setQ]=useState('');const [f,setF]=useState({});const [sort,setSort]=useState(s0);const [page,setPage]=useState(1);
 const filtered=useMemo(()=>{let r=rows;const t=q.trim().toLowerCase();if(t)r=r.filter(x=>search.some(k=>String(x[k]).toLowerCase().includes(t)));
  Object.entries(f).forEach(([k,v])=>{if(!v)return;const fn=filters[k];r=fn?r.filter(x=>fn(x,v)):r.filter(x=>x[k]===v)});
  if(sort.k)r=[...r].sort((a,b)=>{const A=a[sort.k],B=b[sort.k];const c=A>B?1:A<B?-1:0;return sort.d==='asc'?c:-c});return r},[rows,q,f,sort]);
 const pages=Math.max(1,Math.ceil(filtered.length/pageSize));const cur=Math.min(page,pages);
 return{q,setQ:v=>{setQ(v);setPage(1)},f,setF:(k,v)=>{setF(o=>({...o,[k]:v}));setPage(1)},sort,toggleSort:k=>setSort(o=>o.k===k?{k,d:o.d==='asc'?'desc':'asc'}:{k,d:'desc'}),page:cur,setPage,pages,total:filtered.length,rows:filtered.slice((cur-1)*pageSize,cur*pageSize),all:filtered,reset:()=>{setQ('');setF({});setPage(1)}}}
