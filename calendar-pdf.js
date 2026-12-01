/* Local, text-based PDF export. No programme data leaves the browser. */
(() => {
 'use strict';
 const scripts=new Map();
 const text=value=>String(value??'').replace(/[\u2010-\u2015\u2212]/g,'-').replace(/\u00a0/g,' ').replace(/[\u0000-\u0008\u000b-\u001f]/g,'').replace(/[ \t]+/g,' ').trim();
 function load(path,ready){
  if(ready())return Promise.resolve();
  if(scripts.has(path))return scripts.get(path);
  const pending=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=path;script.onload=()=>ready()?resolve():reject(Error('PDF dependency unavailable'));script.onerror=()=>{script.remove();scripts.delete(path);reject(Error('PDF dependency failed'));};document.head.append(script);});
  scripts.set(path,pending);return pending;
 }
 async function dependencies(version){
  await Promise.all([
   load('/pdf-assets/pdf-lib-1.17.1.min.js',()=>!!window.PDFLib),
   load('/pdf-assets/fontkit-1.1.1.min.js',()=>!!window.fontkit),
   load('/pdf-assets/hauss-fonts.js?v='+encodeURIComponent(version),()=>!!window.WINE27_PDF_FONTS)
  ]);
 }
 const palette={
  brand:['#c8a24d','#967126','#21190c'],music:['#e2f1fc','#86b5d3','#173d54'],
  expert:['#fbe6ed','#d38da6','#653346'],business:['#e7edff','#304a9b','#203366'],
  art:['#fff1f2','#e7a3a7','#742122'],gastro:['#fff2e8','#b96c34','#703b1e'],
  wine:['#fff0f2','#b41432','#712039'],city:['#e9f5ef','#68a88b','#174d39'],
  partner:['#f1f1f1','#737373','#252525'],regular:['#e9f5ef','#68a88b','#174d39']
 };
 function decode(value){return Uint8Array.from(atob(value),c=>c.charCodeAt(0));}
 async function render(snapshot){
  if(!snapshot?.months?.length)throw Error('EMPTY_CALENDAR');
  await dependencies(snapshot.version);
  const {PDFDocument,rgb}=window.PDFLib,doc=await PDFDocument.create();doc.registerFontkit(window.fontkit);
  // Keep the original CFF glyph IDs; these brand fonts have print/preview embedding permission.
  // Contextual numeral punctuation uses unencoded alternates in these fonts.
  // Keep encoded glyphs so displayed times and copied/searched text agree.
  const fontOptions={subset:false,features:{case:false,calt:false,liga:false,clig:false}};
  const regular=await doc.embedFont(decode(window.WINE27_PDF_FONTS.regular),fontOptions);
  const bold=await doc.embedFont(decode(window.WINE27_PDF_FONTS.bold),fontOptions);
  doc.setTitle('Пульс города 2027 - '+snapshot.label);doc.setAuthor('Белый мыс');doc.setCreator('Пульс города 2027');doc.setSubject(snapshot.filters.join(' · ')||snapshot.label);doc.setLanguage('ru-RU');
  const W=595.276,H=841.89,M=34,CW=W-M*2,limit=46,pages=[];
  const color=hex=>{const n=parseInt(hex.slice(1),16);return rgb((n>>16&255)/255,(n>>8&255)/255,(n&255)/255);};
  const green=color('#004632'),black=color('#171b19'),muted=color('#64716a'),lineColor=color('#dbe2dd');
  let page,y,dayLabel='';
  const chars=new Set(regular.getCharacterSet());
  function clean(value){const s=text(value);for(const char of s)if(char!=='\n'&&!chars.has(char.codePointAt(0)))throw Error('Unsupported PDF character: '+char);return s;}
  function wrap(value,font,size,width){
   const result=[];
   for(const paragraph of clean(value).split('\n')){
    if(!paragraph){result.push('');continue;}
    let row='';
    for(const word of paragraph.split(/\s+/)){
     const next=row?row+' '+word:word;
     if(font.widthOfTextAtSize(next,size)<=width){row=next;continue;}
     if(row){result.push(row);row='';}
     if(font.widthOfTextAtSize(word,size)<=width){row=word;continue;}
     let fragment='';for(const char of word){if(fragment&&font.widthOfTextAtSize(fragment+char,size)>width){result.push(fragment);fragment='';}fragment+=char;}row=fragment;
    }
    if(row)result.push(row);
   }
   return result;
  }
  function drawLines(lines,x,top,font,size,leading,ink){for(let i=0;i<lines.length;i++)page.drawText(lines[i],{x,y:top-size-i*leading,font,size,color:ink});}
  function startPage(month,continued=false){
   page=doc.addPage([W,H]);pages.push(page);y=H-M;
   page.drawText('Пульс города 2027',{x:M,y:y-22,font:bold,size:22,color:green});
   const edition=snapshot.working?'Рабочая версия · ':'';
   page.drawText(clean(edition+snapshot.label),{x:M,y:y-42,font:regular,size:10,color:muted});
   page.drawLine({start:{x:M,y:y-54},end:{x:W-M,y:y-54},thickness:.7,color:lineColor});y-=69;
   const filters=snapshot.filters.length?'Выборка: '+snapshot.filters.join(' · '):'Вся программа';
   const info=wrap(filters,regular,8.5,CW);drawLines(info,M,y,regular,8.5,11,muted);y-=info.length*11+8;
   const heading=month.name+(continued?' · продолжение':'');drawLines(wrap(heading,bold,26,CW),M,y,bold,26,30,green);y-=39;
   if(month.theme){const ls=wrap(month.theme,bold,11,CW-20),height=ls.length*14+18;page.drawRectangle({x:M,y:y-height,width:CW,height,color:green});drawLines(ls,M+10,y-9,bold,11,14,color('#ffffff'));y-=height+12;}
  }
  function need(height,month){if(y-height<limit)startPage(month,true);}
  function card(item,month,compact=false,measureOnly=false){
   const tones=palette[item.tone]||palette.regular,[background,bar,ink]=tones.map(color);
   const left=compact?89:0,contentX=M+12+left,contentWidth=CW-24-left;
   const blocks=[];
   const add=(value,font,size,leading,inkColor=ink)=>{if(value)blocks.push({lines:wrap(value,font,size,contentWidth),font,size,leading,ink:inkColor});};
   if(!compact)add(item.dateLabel,regular,9.5,12);
   add(item.title,bold,compact?11:11.5,compact?14:15);
   add(item.focus,regular,9.5,12);add(item.period,regular,9,12);
   add(item.venue,regular,9.5,12);
   if(compact&&item.timing?.length)add(item.timing.join('\n'),regular,8.5,11);
   add(item.units?.join(' · '),regular,8.5,11);
   add(item.status,regular,8,10);
   const timeLines=compact?wrap(item.time||'Время уточняется',regular,9.5,76):[];
   const contentHeight=blocks.reduce((n,b)=>n+b.lines.length*b.leading,0)+Math.max(0,blocks.length-1)*3;
   const height=Math.max(contentHeight,timeLines.length*12)+20;
   if(measureOnly)return height+7;
   // A single calendar entry is never split across pages.
   if(height>H-190)throw Error('PDF_ENTRY_TOO_LONG');
   if(y-height-7<limit){startPage(month,true);if(compact&&dayLabel){drawLines(wrap(dayLabel+' · продолжение',bold,12.5,CW),M,y,bold,12.5,16,green);y-=28;}}
   page.drawRectangle({x:M,y:y-height,width:CW,height,color:background});
   page.drawRectangle({x:M,y:y-height,width:3,height,color:bar});
   if(compact)drawLines(timeLines,M+12,y-10,regular,9.5,12,ink);
   let top=y-10;for(const b of blocks){drawLines(b.lines,contentX,top,b.font,b.size,b.leading,b.ink);top-=b.lines.length*b.leading+3;}
   y-=height+7;
  }
  for(const month of snapshot.months){
   dayLabel='';
   startPage(month);
   for(const item of month.windows||[])card(item,month);
   if(snapshot.mode==='year'){
    for(const item of month.items)card(item,month);
   }else{
    for(const day of month.days){
     // Keep the day heading with at least the first entry.
     dayLabel=day.label;
     const contextHeight=day.context?wrap(day.context,bold,10,CW-20).length*13+24:0;
     need(41+contextHeight+(day.items.length?card(day.items[0],month,true,true):22),month);
     page.drawLine({start:{x:M,y:y-3},end:{x:W-M,y:y-3},thickness:.5,color:lineColor});y-=16;
     drawLines([clean(day.label)],M,y,bold,12.5,16,green);y-=25;
     if(day.context){const ls=wrap(day.context,bold,10,CW-20),height=ls.length*13+16;need(height+8,month);page.drawRectangle({x:M,y:y-height,width:CW,height,color:color('#fff3dd')});drawLines(ls,M+10,y-8,bold,10,13,green);y-=height+8;}
     if(day.items.length)for(const item of day.items)card(item,month,true);
     else if(!day.context){drawLines(['Отдельных событий нет'],M,y,regular,9,12,muted);y-=22;}
     y-=5;
    }
   }
  }
  const stamp=clean(snapshot.generated||'');
  pages.forEach((p,i)=>{
   p.drawLine({start:{x:M,y:35},end:{x:W-M,y:35},thickness:.5,color:lineColor});
   p.drawText('Время московское'+(stamp?' · '+stamp:''),{x:M,y:22,font:regular,size:7.5,color:muted});
   const number=(i+1)+' / '+pages.length;p.drawText(number,{x:W-M-regular.widthOfTextAtSize(number,8),y:22,font:regular,size:8,color:muted});
  });
  return doc.save();
 }
 async function download(snapshot){
  const bytes=await render(snapshot),blob=new Blob([bytes],{type:'application/pdf'}),url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download=snapshot.filename;a.rel='noopener';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  return {pages:undefined,bytes:bytes.length};
 }
 window.WINE27_PDF={render,download};
})();
