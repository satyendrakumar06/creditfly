import {createContext,useCallback,useContext,useLayoutEffect,useMemo,useState} from 'react';
const THEME_KEY='cf-theme-v2';
const Ctx=createContext({theme:'dark',toggle:()=>{}});
const read=()=>{try{return localStorage.getItem(THEME_KEY)==='light'?'light':'dark'}catch{return 'dark'}};
export function ThemeProvider({children}){const [theme,setTheme]=useState(read);
 useLayoutEffect(()=>{document.documentElement.classList.toggle('dark',theme==='dark');try{localStorage.setItem(THEME_KEY,theme)}catch{}document.querySelectorAll('meta[name=theme-color]').forEach(x=>x.setAttribute('content',theme==='dark'?'#071B17':'#008E5E'))},[theme]);
 const toggle=useCallback(()=>setTheme(t=>t==='dark'?'light':'dark'),[]);const v=useMemo(()=>({theme,toggle}),[theme,toggle]);
 return <Ctx.Provider value={v}>{children}</Ctx.Provider>}
export const useTheme=()=>useContext(Ctx);
