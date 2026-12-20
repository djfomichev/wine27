const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx={window:{}};for(const n of ['data.js','expert-data.js','planning-data.js'])vm.runInNewContext(fs.readFileSync(n,'utf8'),ctx);
const app=fs.readFileSync('master-app.js','utf8');vm.runInNewContext(app.split('const WORKING=')[0],ctx);
const D=JSON.parse(JSON.stringify(ctx.window.CALENDAR_DATA)),C=JSON.parse(fs.readFileSync('scripts/calendar-decisions.json'));
function dates(a,b){const out=[];for(let d=new Date(a+'T12:00:00Z');d.toISOString().slice(0,10)<=b;d.setUTCDate(d.getUTCDate()+1))out.push(d.toISOString().slice(0,10));return out;}
assert.deepEqual(C.annualExhibitionMonths,[6,12]);
const seasons=[['exhibition-summer','2027-06-05','2027-07-04',30],['exhibition-winter','2027-12-01','2027-12-17',17]];
for(const [id,a,b,count]of seasons){
 const y=D.year_events.find(e=>e.id===id),events=D.events.filter(e=>e.parent_id===id).sort((a,b)=>a.date.localeCompare(b.date));
 assert.equal(y.start_date,a);assert.equal(y.end_date,b);assert.equal(events.length,count);
 assert.deepEqual(events.map(e=>e.date),dates(a,b));assert.equal(events.filter(e=>e.kind==='exhibition_opening').length,1);
 assert.equal(events[0].kind,'exhibition_opening');assert(events.every(e=>e.venue==='Экспо'&&e.date_status==='planned'&&e.booking_status==='not_confirmed'));
 assert.deepEqual([...y.event_ids].sort(),events.map(e=>e.id).sort());
 assert.equal(D.display_periods[id].start,a);assert.equal(D.display_periods[id].end,b);
}
assert(!D.events.some(e=>e.parent_id?.startsWith('exhibition-')&&!((e.date>='2027-06-05'&&e.date<='2027-07-04')||(e.date>='2027-12-01'&&e.date<='2027-12-17'))));
const design=D.year_events.find(e=>e.id==='design-taste');assert.equal(design.start_date,'2027-03-06');assert.equal(design.end_date,'2027-03-07');
for(const id of design.event_ids){const e=D.events.find(e=>e.id===id);assert(['2027-03-06','2027-03-07'].includes(e.date));assert(e.starts_at.startsWith(e.date));}
const occupancy=new Map();
for(const e of D.events.filter(e=>e.venue==='Экспо')){assert(!occupancy.has(e.date),`${e.date}: ${occupancy.get(e.date)} / ${e.title}`);occupancy.set(e.date,e.title);}
const reserved=new Map();for(const r of C.expoReservations)for(const d of dates(r.start_date,r.end_date)){assert(!reserved.has(d),`${d}: double reserve`);reserved.set(d,r.id);}
for(const d of occupancy.keys())assert(reserved.has(d),d+': Expo programme not protected by reserve');
const sale=new Map();for(const w of C.planningWindows){
 assert(w.planning_window&&w.date_status==='preliminary'&&w.booking_status==='not_confirmed');
 assert.deepEqual(w.categories,['business']);assert(w.event_ids.length===0&&w.focus);
 for(const d of dates(w.start_date,w.end_date)){assert(!sale.has(d),d+': duplicate business window');assert(!reserved.has(d),`${d}: business overlaps ${reserved.get(d)}`);assert(!occupancy.has(d),d+': business overlaps programme');sale.set(d,w.id);}
}
const cityReserved=new Set([['2027-01-01','2027-01-10'],['2027-05-01','2027-05-10'],['2027-06-12','2027-06-14'],['2027-12-21','2027-12-31'],...(C.cityProgrammeReservations||[]).filter(e=>e.blocks_business_windows).map(e=>[e.start_date,e.end_date])].flatMap(([a,b])=>dates(a,b)));
for(const d of cityReserved)assert(!sale.has(d),d+': business overlaps city holiday workload');
const uncovered=dates('2027-01-01','2027-12-31').filter(d=>!sale.has(d)&&!reserved.has(d)&&!cityReserved.has(d));assert.deepEqual(uncovered,[],'Unexplained capacity gaps');
const byId=new Map(D.events.map(e=>[e.id,e]));for(const y of D.year_events)for(const id of y.event_ids)assert(byId.has(id),y.id+': missing child '+id);
for(const e of D.events){assert(e.date.startsWith('2027-'));if(e.starts_at)assert(e.starts_at.startsWith(e.date),e.id+': timestamp drift');}
const snapshot='../expo-20261129/before/data.js';
if(fs.existsSync(snapshot)){const before={window:{}};vm.runInNewContext(fs.readFileSync(snapshot,'utf8'),before);const oldIds=new Set(before.window.CALENDAR_DATA.events.map(e=>e.id));assert([...oldIds].every(id=>byId.has(id)||C.removedEventIds.includes(id)),'Existing stable event lost');}
const resourceOverlap=[...cityReserved].filter(d=>reserved.has(d)).sort();
const documentedOverlap=new Set((C.coordinationWindows||[]).flatMap(w=>dates(w.start_date,w.end_date)));assert.deepEqual([...documentedOverlap].sort(),resourceOverlap,'Every shared-team overlap must be explicitly flagged for coordination');
for(const w of C.coordinationWindows||[]){assert.equal(w.status,'requires_coordination');for(const date of dates(w.start_date,w.end_date)){assert(reserved.has(date)&&cityReserved.has(date));assert(!sale.has(date));}}
const report={date:new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Moscow'}),allDays:365,datedEntries:D.events.length,yearEvents:D.year_events.length,
 businessWindows:C.planningWindows.length,availableForBusinessPlanningDays:sale.size,
 expoProgrammeAndTechnicalReserveDays:reserved.size,sharedCityProgrammeDays:cityReserved.size,
 actualExpoEntries:occupancy.size,directExpoConflicts:0,sharedCityAndExpoPreparationOverlap:resourceOverlap,coordinationRequired:C.coordinationWindows||[],unexplainedGaps:uncovered,
 interpretation:'Business dates are planning availability, not booked events or guaranteed revenue.'};
if(process.env.WINE27_CAPACITY_REPORT)fs.writeFileSync(process.env.WINE27_CAPACITY_REPORT,JSON.stringify(report,null,2));console.log(JSON.stringify(report));
