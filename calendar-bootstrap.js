/* Verify the published release before executing calendar data. No AI or external service. */
(() => {
 'use strict';
 const entry=document.currentScript;
 const current=document.querySelector('meta[name="wine27-version"]')?.content;
 const bundle=entry?.dataset.calendarBundle;
 if(!/^[a-f0-9]{16}$/.test(current||'')||!bundle)return;
 const working=entry.dataset.calendarEntry==='working';
 const status=document.querySelector(working?'#lockStatus':'#loadView');
 const button=working?document.getElementById('unlockButton'):null;
 let busy=false,loaded=false,retryTimer;
 if(button)button.disabled=true;
 const show=(message,retry=false)=>{
  if(!status)return;
  status.textContent=message;
  if(retry){const action=document.createElement('button');action.type='button';action.className='plain';action.textContent='Повторить';action.addEventListener('click',check);status.append(document.createTextNode(' '),action);}
 };
 const freshURL=path=>{const url=new URL(path,location.href);url.searchParams.set('_',Date.now());return url;};
 async function latestVersion(){
  const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),8000);
  try{const response=await fetch(freshURL('site-version.json'),{cache:'no-store',signal:controller.signal});if(!response.ok)throw Error('version');const value=await response.json();if(!/^[a-f0-9]{16}$/.test(value.version||''))throw Error('version');return value.version;}finally{clearTimeout(timer);}
 }
 function start(){
  if(loaded)return;loaded=true;
  const url=new URL(bundle,document.baseURI);if(url.origin!==location.origin)throw Error('origin');url.searchParams.set('v',current);
  const app=document.createElement('script');app.src=url.href;
  app.onload=()=>{if(button)button.disabled=false;if(working)show('');document.documentElement.dataset.calendarReady=current;};
  app.onerror=()=>{loaded=false;show('Не удалось открыть календарь. Проверьте соединение.',true);};
  document.body.append(app);
 }
 async function check(){
  if(busy||loaded)return;busy=true;clearTimeout(retryTimer);show('Проверяем актуальную версию…');
  try{
   const latest=await latestVersion();
   if(latest===current){const clean=new URL(location.href);clean.searchParams.delete('_calendar');if(clean.searchParams.has('v'))clean.searchParams.set('v',current);history.replaceState(null,'',clean.href);start();return;}
   // Confirm that the matching HTML is deployed before navigating. Hash/key stay in the tab.
   const htmlURL=freshURL('index.html');htmlURL.searchParams.set('v',latest);
   const response=await fetch(htmlURL,{cache:'no-store'});if(!response.ok)throw Error('html');
   const html=await response.text();if(!html.includes(`name="wine27-version" content="${latest}"`))throw Error('deploy');
   const next=new URL(location.href);next.searchParams.set('v',latest);next.searchParams.set('_calendar',Date.now());location.replace(next.href);
  }catch{show('Не удалось проверить обновление. Повторяем проверку…',true);retryTimer=setTimeout(check,5000);}finally{busy=false;}
 }
 window.addEventListener('online',check);check();
})();
