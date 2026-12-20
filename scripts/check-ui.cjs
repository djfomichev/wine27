const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const ctx={window:{}};vm.createContext(ctx);for(const n of ['data.js','expert-data.js','planning-data.js'])vm.runInContext(fs.readFileSync(n,'utf8'),ctx);
const els=new Map(),el=s=>{if(!els.has(s))els.set(s,{innerHTML:'',content:ctx.window.CALENDAR_DATA.contentRevision,value:'',hidden:false,classList:{toggle(){}},addEventListener(){},setAttribute(){},focus(){},showModal(){},close(){}});return els.get(s)};
Object.assign(ctx,{document:{querySelector:el,querySelectorAll:()=>[],addEventListener(){}},location:{hash:'#load'},history:{replaceState(){}},localStorage:{getItem(){},setItem(){throw Error('Unexpected scenario write')}},Intl,URL,Blob});ctx.window.addEventListener=()=>{};ctx.window.scrollTo=()=>{};
vm.runInContext(fs.readFileSync('master-app.js','utf8'),ctx);const run=s=>vm.runInContext(s,ctx),A=ctx.window.WINE27_MASTER;
assert.equal(A.allEvents.length,1207);assert.equal(A.source.year_events.length,57);assert.equal(A.allYears.length,71);assert.equal(A.expert.events.length,15);assert(!A.allEvents.some(e=>e.supplemental));
assert(!el('#filters').innerHTML.includes('data-filter="expert"'));assert(el('#filters').innerHTML.includes('data-filter="business"'));
const source=JSON.stringify(A.source);for(const bad of ['Шум','Дикий барин','Город читает','Серебряный анчоус','Леонид Агутин','Владимир Пресняков','Пётр Налич','Найк Борзов','Сергей Сироткин','Антон Беляев','сальса','румба'])assert(!source.includes(bad),bad);
assert(!A.allEvents.some(e=>e.kind==='dance'&&e.venue==='Ротонда'));assert.equal(A.allEvents.filter(e=>e.venue==='Ротонда'&&e.categories.includes('music')).length,52);
const cabaret=A.allEvents.filter(e=>e.kind==='cabaret');assert.equal(cabaret.length,34);assert(cabaret.every(e=>'2027-06-01'<=e.date&&e.date<='2027-09-30'));
assert.equal(A.allEvents.filter(e=>e.title.includes('Синематика')).length,2);assert.equal(A.allYears.filter(A.isBranded).length,21);assert(!A.allYears.some(e=>A.tone(e)==='major'));
for(const id of ['rose','wineforum','award'])assert.equal(A.tone(A.allYears.find(e=>e.id===id)),'brand');
for(const id of ['cinematica-spring','cinematica-summer'])assert(A.allYears.find(e=>e.id===id).title.includes('приглашённого коллектива'));
assert(A.allYears.find(e=>e.id==='anchovy').title.includes('Серебряная ставрида'));assert(A.allYears.some(e=>e.id==='design-taste'));assert(!A.allYears.some(e=>e.id==='golitsyn'));
for(const id of ['cheese','anchovy']){const y=A.allYears.find(e=>e.id===id);assert(y.categories.includes('gastro'));for(const eid of y.event_ids)assert(A.allEvents.find(e=>e.id===eid).categories.includes('gastro'));}
const cheese=A.allYears.find(e=>e.id==='cheese');assert.equal(cheese.start_date,'2027-04-09');assert.equal(cheese.end_date,'2027-04-11');assert(cheese.description.includes('сыровары'));assert.equal(cheese.date_status,'planned');
const byId=new Map(A.allEvents.map(e=>[e.id,e]));assert.equal(byId.size,A.allEvents.length);for(const y of A.source.year_events)for(const id of y.event_ids)assert(byId.has(id),y.id+': '+id);
for(const id of cheese.event_ids){const e=byId.get(id);assert(e.date.startsWith('2027-04-'));assert(!e.description.includes('HURMA'));}
for(const id of A.allYears.find(e=>e.id==='masters').event_ids)assert(['Экспо','Ресторан «Керман-кебаб»'].includes(byId.get(id).venue));
assert.equal(A.source.display_periods['exhibition-summer'].end,'2027-07-04');assert.equal(A.source.display_periods['exhibition-winter'].end,'2027-12-17');
for(const [id,count] of [['exhibition-summer',30],['exhibition-winter',17]]){const es=A.allEvents.filter(e=>e.parent_id===id);assert.equal(es.length,count);assert(es.every(e=>e.date_status==='planned'&&A.tone(e)==='brand'&&e.booking_status==='not_confirmed'));assert.equal(A.tone(A.allYears.find(e=>e.id===id)),'brand');}
assert(A.allEvents.filter(e=>e.date==='2027-06-14').every(e=>!e.title.includes('День России')));for(const id of ['w27-1203-0454','w27-1204-0458'])assert(byId.has(id),'Keep independent restaurant music');
assert.equal(A.planningWindows.length,14);assert.equal(A.planningWindows.map(e=>e.start_date.slice(5,7)).join(),'01,02,02,03,03,03,04,05,07,08,09,10,10,11');
for(const e of A.planningWindows){assert.equal(A.tone(e),'business');assert(e.description.includes('не подтверждённая бронь'));run(`openYear(${JSON.stringify(e.id)})`);assert(el('#detailContent').innerHTML.includes('согласуются'));}
for(const e of A.allEvents.filter(A.isBusiness)){assert.equal(e.venue,'Экспо');assert.equal(e.expo_confirmation,'required');}
run('applyCalendarDecisions(D)');assert.equal(JSON.stringify(A.source),source,'Overlay is idempotent');run("state.filters=['expert','business'];renderFilters()");assert.equal(run('state.filters.join()'),'business');run("state.filters=[];state.query=''");
let days=0,windows=0;const appearances=new Map();for(let m=0;m<12;m++){run(`setView('month',${m})`);const html=el('#dailyAgenda').innerHTML;days+=(html.match(/data-date=/g)||[]).length;windows+=(html.match(/class="year-event planning-window/g)||[]).length;for(const [,id] of html.matchAll(/data-event="([^"]+)"/g))appearances.set(id,(appearances.get(id)||0)+1);}
for(const month of A.source.month_metadata)for(const date of month.days){const timed=A.eventsOn(date).filter(e=>e.start_time);for(let i=1;i<timed.length;i++)assert(timed[i-1].start_time<=timed[i].start_time,date+': chronological order');}
assert.equal(days,365);assert.equal(windows,14);for(const e of A.source.events)assert.equal(appearances.get(e.id),1,e.id);
const select=f=>{ctx.filters=f;run('state.filters=filters;state.query=""');return A.allEvents.filter(A.matches).map(e=>e.id).sort()};const h=select(['unit:hall']),f=select(['unit:fb']);assert.equal(select(['unit:hall','unit:fb']).join(),[...new Set([...h,...f])].sort().join());assert(select(['business']).length>0);assert(select(['brand','business']).every(id=>A.isBranded(byId.get(id))));
run("state.filters=['business'];setView('month',2)");assert(el('#dailyAgenda').innerHTML.includes('Деловые события Экспо'));assert.equal(el('#resultNotice').hidden,true);assert(!el('#dailyAgenda').innerHTML.includes('data-date='),'Filtered business window must not show 31 empty days');run("state.query='Деловые события';setView('load')");assert.equal((el('#loadView').innerHTML.match(/planning-window tone-business/g)||[]).length,14,'Planning windows are searchable');
for(const n of ['index.html','work/index.html']){const html=fs.readFileSync(n,'utf8');for(const m of html.matchAll(/(?:href|src|data-ui-runtime|data-ui-css|data-calendar-bundle)="\/?(calendar\/[^"]+)"/g))assert(fs.existsSync(m[1]));}
assert.equal(JSON.parse(fs.readFileSync('site-version.json')).version,JSON.parse(fs.readFileSync('work/site-version.json')).version);
assert.equal(crypto.createHash('sha256').update(fs.readFileSync('work/payload.json')).digest('hex'),'a5b26cf61d73929573319664794b23b08a49e571ccfe4fef032c32e7584bc967');
console.log('PASS: 1207 dated entries, 57 year events + 14 provisional Expo windows, all 365 days; 34 cabaret shows, 52 Rotunda music slots, 2 Cinematica shows, 21 gold brands; June/December exhibition cycle and selected programme changes; filters/search and unchanged encrypted archive.');

for(const name of ['index.html','work/index.html']){const h=fs.readFileSync(name,'utf8');assert(h.includes('/calendar-bootstrap.js?v='));assert(h.includes('data-calendar-bundle='));}

assert.equal(A.monthThemesVisible,false);assert(A.source.month_metadata.every(m=>typeof m.theme==='string'&&m.theme.length>0));run("setView('load')");assert(!el('#loadView').innerHTML.includes('data-theme='));for(let m=0;m<12;m++){run('setView(\"month\",'+m+')');assert.equal(el('#monthTheme').innerHTML,'');assert.equal(el('#monthTheme').hidden,true);}

for(const key of ['terroir','exhibition-summer','exhibition-winter']){const y=A.allYears.find(e=>e.id===key);assert(A.unitsFor(y).includes('museum'));assert(y.description.includes('При участии Музея вина'));for(const id of y.event_ids){const e=A.allEvents.find(x=>x.id===id);assert(A.unitsFor(e).includes('museum'));assert(!e.venue.includes('Музей вина'));}run('openYear('+JSON.stringify(key)+')');assert(el('#detailContent').innerHTML.includes('Участник программы'));}

// Approved national competition: exact week, joint organiser, gold and no invented venue/time.
const lavry=A.allYears.find(e=>e.id==='lavry');
assert.equal(lavry.start_date,'2027-10-11');assert.equal(lavry.end_date,'2027-10-17');assert.equal(lavry.event_ids.length,7);
assert(lavry.description.includes('молодых поваров'));assert.equal(lavry.is_festival,false);assert.equal(lavry.official_url,'https://lavryawards.ru/');assert.equal(A.tone(lavry),'brand');
for(let day=11;day<=17;day++){
 const date='2027-10-'+String(day).padStart(2,'0'),events=A.eventsOn(date).filter(e=>e.parent_id==='lavry');assert.equal(events.length,1);
 const e=events[0];assert(lavry.event_ids.includes(e.id));assert(!e.description.includes('HURMA'));assert.equal(A.tone(e),'brand');assert.equal(e.start_time,null);assert.equal(e.end_time,null);assert.equal(e.venue,'Площадки города');assert(!e.categories.includes('festival'));assert(!A.isBusiness(e));
 assert(!A.planningWindows.some(w=>w.start_date<=date&&w.end_date>=date));
}
assert.equal(A.planningWindows.find(e=>e.id==='expo-business-window-10').end_date,'2027-10-10');
assert.equal(A.planningWindows.find(e=>e.id==='expo-business-window-10-after-lavry').start_date,'2027-10-18');
for(let day=4;day<=10;day++)assert(!A.eventsOn('2027-10-'+String(day).padStart(2,'0')).some(e=>e.parent_id==='lavry'));
assert.equal(A.allYears.find(e=>e.id==='wineforum').start_date,'2027-10-01');

const maslenitsa=A.allYears.find(e=>e.id==='maslenitsa'),maslenitsaWeek=A.allYears.find(e=>e.id==='maslenitsa-week');
assert.equal(maslenitsa.start_date,'2027-03-14');assert(!A.isBranded(maslenitsa));assert.notEqual(A.tone(maslenitsa),'brand');assert.equal(maslenitsaWeek.start_date,'2027-03-08');assert.equal(maslenitsaWeek.end_date,'2027-03-14');assert(!A.isBranded(maslenitsaWeek));
for(let d=8;d<=14;d++){const e=byId.get('maslenitsa-2027-03-'+String(d).padStart(2,'0'));assert(e);assert.equal(A.isBranded(e),false);assert.equal(e.start_time,null);}
const standup=byId.get('w27-checked-0222-0052');assert.equal(standup.date,'2027-02-22');assert.equal(standup.start_time,'17:00');assert.equal(standup.end_time,'19:00');assert.equal(standup.venue,'Эвент-холл');assert.equal(standup.kind,'standup');assert.equal(standup.title,'Мужской стендап-вечер');assert(!standup.categories.includes('music'));assert.equal(standup.time_blocks.length,0);assert.equal(A.allYears.find(e=>e.id==='jazz-feb').title,standup.title);
const designTaste=A.allYears.find(e=>e.id==='design-taste');assert.equal(designTaste.start_date,'2027-03-06');assert.equal(designTaste.end_date,'2027-03-07');
for(let month=0;month<12;month++){run("state.filters=[];state.query=''");const g=A.monthGridModel(month),expected=g.days.flatMap(d=>d.events.map(e=>e.id)).sort(),represented=g.days.flatMap(d=>d.groups.flatMap(g=>g.events.map(e=>e.id))).sort();assert.equal(expected.join(),represented.join());assert.equal(new Set(represented).size,represented.length);assert.equal(g.days.length,A.source.month_metadata[month].days.length);}

assert(!source.includes('HURMA')&&!source.includes('Уикенд розэ'));
assert(A.source.year_events.every(y=>y.date_status!=='preliminary'));
assert(A.allEvents.every(e=>e.date_status!=='preliminary'));
const rose=A.allYears.find(e=>e.id==='rose');assert.equal(rose.title,'Розовый уикенд');assert(rose.event_ids.every(k=>byId.get(k).title.includes('Розовый уикенд')));
const cin=byId.get('w27-checked-0213-0034');assert.equal(cin.date,'2027-02-14');assert.equal(cin.start_time,'20:00');assert.equal(cin.starts_at,'2027-02-14T20:00:00+03:00');assert.equal(A.allYears.find(e=>e.id==='cinematica-winter').start_date,cin.date);assert(!A.eventsOn('2027-02-13').some(e=>e.id===cin.id));
assert.equal(select(['brand']).filter(k=>byId.get(k).parent_id?.startsWith('exhibition-')).length,47);
assert(!select(['brand']).some(k=>k.startsWith('maslenitsa-')));

// The public programme and the owner's calendar share stable venue and programme IDs.
{
 const data=ctx.window.CALENDAR_DATA;
 const ny=data.year_events.find(e=>e.id==='newyear-jan'), main=byId.get('w27-checked-0101-0020');
 assert.equal(ny.end_date,'2027-01-09');assert.equal(main.date_range_end,ny.end_date);
 for(const item of [ny,main]){assert(item.title.includes('С наступающим будущим!'));assert(item.description.includes('В Экспо работает новогодняя ярмарка') && item.description.includes('в Малом атриуме проходят мастер-классы'))}
 assert.equal(data.year_events.find(e=>e.id==='newyear-dec').end_date,'2028-01-08');
 assert.equal(data.venues.find(v=>v.id==='ambassador').name,'Ресторан «Клуб 45»');
 assert(data.venues.find(v=>v.id==='rooftop').name.includes('«Клуб 45»'));
 assert(!/амбасс?адор[аеу]?»/i.test(JSON.stringify(data)));
 assert(data.events.filter(e=>['ambassador','rooftop'].includes(e.venue_id)).every(e=>e.venue.includes('«Клуб 45»')&&A.unitsFor(e).includes('fb')));
}

// 20 December. The public week and professional forum run consecutively.
for (const [id,start,end,n] of [['wineforum','10-01','10-03',3],['award','10-03','10-03',2],['wineweek','10-04','10-10',7],['lavry','10-11','10-17',7],['white-sail','06-26','06-27',3]]) {
 const y=A.allYears.find(e=>e.id===id);
 assert.equal(y.start_date,'2027-'+start);assert.equal(y.end_date,'2027-'+end);assert.equal(y.event_ids.length,n);
 for(const eid of y.event_ids){const e=byId.get(eid);assert(e.date>=y.start_date&&e.date<=y.end_date);assert(e.year_event_ids.includes(id));assert.equal(e.parent_id,id)}
}
assert.deepEqual([...A.allEvents.filter(x=>x.date.startsWith('2027-01')).map(x=>x.date)].sort(),['2027-01-01','2027-01-07']);
assert(!A.isBusiness(A.allYears.find(e=>e.id==='wineweek')));
assert(!/весенн(яя|ей|юю) выставк|осенн(яя|ей|юю) выставк|в рамках Винной недели|Cosmoscow/i.test(source));
for(const row of A.allEvents.filter(e=>/главные имена Винной недели/i.test(e.title)))assert(row.date>='2027-10-04'&&row.date<='2027-10-10');

// Check the dates inside public copy independently of a programme's planning window.
{
 const item = id => A.source.year_events.find(e=>e.id===id);
 const summer=item('exhibition-summer'), birthday=item('city-birthday');
 assert.deepEqual([birthday.start_date,birthday.end_date],['2027-06-12','2027-06-13']);
 for (const x of [summer,byId.get(summer.event_ids[0])]) {
  assert(x.description.includes('днём рождения Винного города 12–13 июня'));
 }
 assert(byId.get('w27-checked-0614-0400').title.includes('Семейный концерт'));
 assert(!byId.get('w27-0725-0481').description.includes('24 июля'));
 const season=item('cabaret-season'), supp=season.event_ids.map(k=>byId.get(k));
 assert.equal(season.start_date,'2027-06-01');assert.equal(season.end_date,'2027-09-30');
 assert.equal(supp.length,34);assert.equal(new Set(supp.map(e=>e.date)).size,34);
 assert(supp.every(e=>e.kind==='cabaret' && e.date>=season.start_date && e.date<=season.end_date));
 assert.equal(supp[0].date,'2027-06-04');assert.equal(supp.at(-1).date,'2027-09-25');
}
