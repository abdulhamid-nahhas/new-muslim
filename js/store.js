// Everything the person chooses stays on the device.
const KEY='new-muslim-1';
const base={lang:null,sex:null,done:[],city:'makkah',loc:null,method:'auto',asr:'standard',alerts:{fajr:'sound',dhuhr:'sound',asr:'sound',maghrib:'sound',isha:'sound'},pre:0,muezzin:'khalaf-1',pause:false,neutral:false,size:1,theme:'light',action:null,counts:{}};
const prefs=()=>window.Capacitor?.Plugins?.Preferences;
export const S={...base};
export async function load(){
  let raw=null;
  try{raw=localStorage.getItem(KEY)}catch{}
  // iOS may clear web storage when the device is short of space; the native copy survives that.
  if(!raw&&prefs())try{raw=(await prefs().get({key:KEY})).value}catch{}
  if(raw)try{Object.assign(S,JSON.parse(raw))}catch{}
}
export function save(p){
  Object.assign(S,p);const raw=JSON.stringify(S);
  try{localStorage.setItem(KEY,raw)}catch{}
  prefs()?.set({key:KEY,value:raw}).catch(()=>{});
}
