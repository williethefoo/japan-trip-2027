const PUB="https://docs.google.com/spreadsheets/d/e/2PACX-1vQ_tj61qrhxP4AQ1WQmcVUjVAx9QPc5UhN4g1QcFw-oa08UIITk5O-T8UKNY_tNwdTeC0efNDC33i-w/pub?single=true&output=csv&gid=";
const ITINERARY_CSV_URL=PUB+"0";
const EXPENSES_CSV_URL=PUB+"3";
const ADD_ITINERARY_URL="https://script.google.com/macros/s/AKfycbxlAfQJUnxiHvdBsjyMhNODIwW_PD2pq2PsxDixQ9amdFvssmam1gfp7XfBeYD2hR3P/exec";
const IDEAS_CSV_URL="https://docs.google.com/spreadsheets/d/e/2PACX-1vQ_tj61qrhxP4AQ1WQmcVUjVAx9QPc5UhN4g1QcFw-oa08UIITk5O-T8UKNY_tNwdTeC0efNDC33i-w/pub?gid=1892755484&single=true&output=csv";
const FX=113.8; // IDR per 1 JPY
const TG="https://www.travelgay.com/",OM="https://osakamap.com/hidden-local-spots-in-osaka/",MAP="https://www.google.com/maps/search/?api=1&query=";
const O="Osaka",T="Tokyo",K="Kawaguchiko";
// Offline fallback, copied Dec 27, 2026: [day, city, priority, icon, time, title, notes, maps query, source]
const ITIN=[
[1,"Jakarta -> HKG",1,"✈️","14:30–20:25","CX776 Outbound Flight (CGK T3 -> HKG T1)","4h 55m non-stop, Airbus A330-300, Economy Class (Q), 1P baggage. 5h 25m layover at Hong Kong Intl T1 before overnight flight to Osaka.","Soekarno-Hatta+International+Airport+Terminal+3+Jakarta"],
[2,"HKG -> Osaka",1,"✈️","01:50–06:20","CX566 Arrive Kansai Intl (HKG T1 -> KIX T1)","3h 30m non-stop, early morning arrival. From Kansai Airport, ride the direct Nankai Line straight into Shin-Imamiya.","Kansai+International+Airport+Terminal+1+Osaka"],
[2,O,1,"🏠","Afternoon","Check-in Osaka Airbnb (Ebisuhonmachi / Shin-Imamiya)","Booked base Jan 2–8 (6 nights) in Naniwa Ward near Shin-Imamiya Station. Settle in and drop luggage.","Shin-Imamiya+Station+Osaka"],
[2,O,0,"🍸","Evening","Shinsekai backstreet stroll & BRUSH UP","Grab dinner at a nearby chain or hotel spot, then stroll the quieter side lanes of Shinsekai just off the neon strip. Relaxed local drink at BRUSH UP (cozy gay bar steps from Tsutenkaku Tower). Shogatsu note: many small independent restaurants remain closed until Jan 3–4; konbini and chains stay open 24/7.","BRUSH+UP+Shinsekai+Osaka","https://selfguidejapan.com/blog/japanese-new-year-2027"],
[3,O,0,"⛩️","Morning","Abeno Oji, Abe Seimei & Sumiyoshi Taisha","Calm, non-touristy morning walking residential lanes to Abeno Oji Shrine and Abe Seimei Shrine, then continue to iconic Sumiyoshi Taisha for New Year hatsumode.","Sumiyoshi+Taisha+Osaka",OM],
[3,O,1,"♨️","Late Afternoon–Eve","Konpira Onsen (Sakuragawa)","Hop over to Sakuragawa for a very local soak at Konpira Onsen — traditional neighborhood sento popular with gay men. Hours 15:00–24:00 (CLOSED Tuesdays, so Sunday fits nicely).","Konpira+Onsen+Sakuragawa+Osaka",TG+"osaka-gay-saunas"],
[4,O,0,"☕","Morning–Afternoon","Nakanoshima Park, Kitahama cafés & Nakazakicho","Quiet weekday morning walk along Nakanoshima Park and Kitahama's riverfront cafés, then head north to Nakazakicho (reused wooden houses, tiny galleries, and indie coffee shops next to Umeda).","Nakazakicho+Osaka",OM],
[4,O,0,"🍸","Evening","do with cafe & Eagle Osaka (Doyama-cho)","Stay for dinner and nightly drag at do with cafe (CLOSED Tue/Wed, so Monday fits perfectly!), followed by drinks at Eagle Osaka in Doyama-cho.","do+with+cafe+Doyama+Osaka","https://visitgayosaka.com/bar/"],
[4,O,1,"🧖","Late Night","Daikichi Sauna (Doyama-cho)","6-floor gay sauna in Doyama-cho, listed 24/7, Rest ¥2,000 / Stay ¥2,500 (towels extra). Note age limit: guests over 50 may not be granted entry.","Daikichi+Sauna+Doyama+Osaka",TG+"osaka-gay-saunas"],
[5,O,1,"🎢","Full Day","Universal Studios Japan (USJ)","Ride JR Osaka Loop Line Shin-Imamiya -> Nishikujo -> Sakurajima (Yumesaki) Line to Universal City (~25–29 min, ¥200–¥270). Arrive 30–45 min before opening and grab Super Nintendo World timed entry in the USJ app right away. Eat outside 12–1 PM & 6–7 PM for shorter lines. Crowd forecast ~38% (quietest weekday of Osaka stay; Jan 2 is 50%). Head straight back for ramen & sleep — SPAWORLD was moved to tomorrow so you don't rush the 10 PM pool close.","Universal+Studios+Japan+Osaka","https://parkqueuetimes.com/parks/universal-studios-japan/calendar/january-2027"],
[6,"Kyoto (Day Trip)",0,"🏯","Morning–Afternoon","Kyoto Day Trip (no overnight stay)","Go early (~45–60 min total via Osaka Station JR Special Rapid or Keihan/Hankyu line). Walk Fushimi Inari Taisha before midday crowds, grab lunch near Nishiki Market, and wander Higashiyama & Kiyomizu-dera. Optional quick stop at Kyoto's AZURE or Apple gay bar if skipping the SPAWORLD pool and soaking late in baths only.","Fushimi+Inari+Taisha+Kyoto",TG+"venue/azure"],
[6,O,1,"♨️","Evening (17:30–22:00+)","SPAWORLD HOTEL & RESORT (Shin-Imamiya)","Moved from Tue Jan 5 to enjoy unhurried — steps from Shin-Imamiya East Exit / Dobutsuen-mae Exit 5. Baths-only ¥1,500 (open until 8:45 AM; inspection 08:45–10:00); Baths + 8F Pool ¥2,000 weekday (pool closes 22:00 through Jan 11); stone saunas +¥800 weekdays. Men normally use 4F Europe zone after Tue Jan 5 floor swap. STRICT NO-TATTOO rule (cover-up stickers/paint refused); general public spa, NOT cruising sauna. 90-min private bath ¥8,000 weekday (same-sex pairs allowed).","SPAWORLD+HOTEL+%26+RESORT+Osaka","https://www.spaworld.co.jp/english/info/ryokin/"],
[7,"Nara (Day Trip)",1,"🦌","Morning–Early PM","Nara Park & deer (direct train)","Direct JR Yamatoji Rapid from Shin-Imamiya -> Nara Station (~38–39 min, ~¥700, zero transfers!). Walk into Nara Park to feed bowing deer (shika senbei crackers sold along paths), visit Todai-ji's Great Buddha, and stroll quiet Naramachi backstreets.","Nara+Park+Japan","https://www.rome2rio.com/Train/Imamiya-Station/Nara-Station"],
[7,O,0,"🍸","Mid-PM–Night","Karahori Shotengai & Doyama encore","Return to Osaka mid-afternoon to browse retro Karahori Shotengai, then celebrate your last Kansai night in Doyama-cho — FrenZ-FrenZY, Grand Slam (closed Sun/Mon), or club Explosion (closed Tue). Optional late stop at Osaka CaveX (check New Year hours).","Karahori+Shotengai+Osaka","https://discover.osaka-info.jp/en/articles/doyama-nightlife"],
[8,"Osaka -> Hakone OR Tokyo",2,"🏔️","Daytime","Hakone Loop & private rotenburo (optional — skip to keep 2 bases total)","Ride Tokaido Shinkansen direct Shin-Osaka -> Odawara (~2 hr 10 min; book left-side seat E for Mt. Fuji views). Forward large suitcases straight to Tokyo (takkyubin) if taking just an overnight bag. Soak together outdoors in a ryokan's private open-air bath (rotenburo) or reservable family bath (kashikiri-buro) — privacy plus zero tattoo restrictions.","Hakone-Yumoto+Station+Japan"],
[9,T,1,"🏠","Afternoon","Check-in Single Tokyo Base (Target <= IDR 600k/night total for 2)","If coming from Hakone, ride Odakyu Romancecar direct Hakone-Yumoto -> Shinjuku (~85 min). Drop bags at your single Tokyo base (Ueno / Asakusa / Ryogoku / Okubo or Ikebukuro under consideration). Start of 3-day Coming of Age Day weekend (Jan 9–11).","Ueno+Station+Tokyo","https://www.airbnb.com/ueno-taito-city-japan/stays"],
[9,T,0,"🍸","Afternoon–Night","Shinjuku Gyoen & Ni-chome bars","Walk peaceful Shinjuku Gyoen before dark, then kick off the 3-day weekend in Shinjuku Ni-chome: Eagle Tokyo Blue -> Dragon Men -> AiSOTOPE LOUNGE or New Sazae.","Shinjuku+Ni-chome+Tokyo","https://www.timeout.com/tokyo/lgbt/best-tourist-english-friendly-gay-bars-in-shinjuku-ni-chome"],
[9,T,1,"🧖","Late Night","24 Kaikan Shinjuku","24/7 gay sauna in Shinjuku Ni-chome. ¥3,300 day / ¥3,900 peak (after 9 PM) for up to 14 hrs; robe & towels included, foreigner-friendly.","24+Kaikan+Shinjuku+Tokyo",TG+"venue/24-kaikan-shinjuku"],
[10,T,0,"🚶","Daytime","Yanaka Ginza, Yanaka Reien & Nezu Shrine","Calm Sunday wandering Yanaka's wooden lanes, Yanaka Ginza (final day of the Seven Lucky Gods walk, Jan 1–10), tree-lined Yanaka Reien cemetery, and quiet Nezu Shrine.","Yanaka+Ginza+Tokyo","https://my-senpai.com/insights/tokyo-non-touristy-spots.html"],
[10,T,1,"🧖","Afternoon–Evening","24 Kaikan Ueno","Walk 15 min into Ueno for 24 Kaikan Ueno (Kita-Ueno) — 24/7, warmer/mature/bear/G-men local crowd, foreigner-friendly.","24+Kaikan+Ueno+Tokyo",TG+"venue/24-kaikan-ueno"],
[11,T,0,"🎉","Full Day","Coming of Age Day: Meiji Jingu -> Shimokitazawa -> Shibuya Sky","On Seijin no Hi (national holiday), visit Meiji Jingu late morning to see 20-year-olds in vivid ceremonial furisode kimono. Slip 3–6 min west of Shibuya into Shimokitazawa (indie vintage shops, curry, small live music venues), then return for sunset at Shibuya Sky (book timed tickets ahead).","Meiji+Jingu+Tokyo","https://www.timeanddate.com/holidays/japan/coming-of-age-day"],
[12,K,1,"🗻","Morning","Lawson Kawaguchiko + Red Line Bus Loop","Early Fuji Excursion train or highway bus from Shinjuku -> Kawaguchiko Station (~2 hr). Walk 2–3 min (215 m) west to Lawson Kawaguchiko while morning light is clean (OPEN; lower ~1.4m barrier). Board Red Line Sightseeing Bus at Stop 1 (every 15 min, 9:00–17:45; IC card or ¥1,500 1-Day Pass at station window 6:30–19:00): Stop 9 (Ropeway, ¥1,200 RT) -> Stop 13 (Ubuyagasaki lake reflection) -> Stop 15 (Music Forest) -> Stop 20 (Oishi Park, ~27 min; LAST return bus 18:27).","Lawson+Fujikawaguchiko+Town+Hall","https://isfujivisible.com/blog/mount-fuji-lawson-photo-spot"],
[12,K,1,"❄️","Afternoon","First-time snow play: Fujiten Snow Resort (Chibikko Ai Land)","Return to Stop 1 (Kawaguchiko Station) for Fujiten shuttle (30 min, ¥4,400 RT, book online) or taxi (20 min). Chibikko Ai Land sledding: ¥1,400 entry + ¥1,000 sled rental (no skiing needed). Day hours 8:30–17:00. (GALA Yuzawa noted as deep-powder alternative.)","Fujiten+Snow+Resort+Yamanashi","https://lake-kawaguchiko.com/pages/fujiten-snow-resort-from-kawaguchiko/"],
[13,T,0,"🍢","Full Day","Tsukiji brunch, Senso-ji, Kappabashi, 24 Kaikan Asakusa & Campy! Bar","Eat street-food brunch at Tsukiji Outer Market, visit Senso-ji and quiet Kappabashi kitchen street, and peek at nostalgic 24 Kaikan Asakusa (original branch, quieter/dated). Unwind in Ni-chome at Campy! Bar (no weekday cover) or cozy BAR Five. Also keep as weather swap buffer for Mt. Fuji.","Kappabashi+Street+Tokyo","https://tripbytrip.org/2026/02/25/gay-tokyo-24-kaikan-in-asakusa-ueno-and-shinjuku/"],
[14,T,0,"🎨","Full Day–Eve","teamLab / Ginza -> Nakameguro -> Final 24 Kaikan Shinjuku soak","Visit teamLab Borderless or Planets (book ahead), stroll Nakameguro's quiet canalside cafés, and enjoy one last soak at 24 Kaikan Shinjuku before a final dinner in Shinjuku or Ebisu. Pack early — flight departs Haneda T3 at 10:10 AM tomorrow (leave Tokyo ~06:45–07:30 AM).","Nakameguro+Canal+Tokyo"],
[15,"Tokyo -> HKG",1,"✈️","10:10–14:30","CX543 Return Flight (HND T3 -> HKG T1)","5h 20m non-stop, Airbus A330-300, Economy Class (Q), 1P baggage, Meal: LUNCH. 4h 35m layover at Hong Kong Intl T1. Leave Tokyo ~06:45–07:30 AM (check exact time from your booked Tokyo station).","Haneda+Airport+Terminal+3+Tokyo"],
[15,"HKG -> Jakarta",1,"✈️","19:05–23:00","CX797 Return Flight (HKG T1 -> CGK T3)","4h 55m non-stop, Airbus A330-300, Economy Class (Q), 1P baggage, Meal: DINNER. Arrive home in Jakarta.","Soekarno-Hatta+International+Airport+Terminal+3+Jakarta"]
].map(([d,city,p,icon,time,title,notes,q,src])=>({d,city,p,icon,time,title,notes,maps:MAP+q,src}));
const LEAVE="Fri Jan 15: leave Asakusa ~06:45–07:00 AM on the Toei Asakusa Line, direct to Haneda T3 for the 10:10 flight. Check that the train is bound for Haneda Airport.";
// Warnings follow the venue, so they move with it when you reschedule in the sheet.
const ALERTS=[[/spaworld/i,"SPAWORLD: strict NO-tattoo rule. Cover stickers and paint are refused."],[/universal studios/i,"USJ: check the crowd forecast (~38% for Tue Jan 5)."],[/lawson/i,"Lawson Kawaguchiko is open, with a lower (~1.4 m) barrier."],[/daikichi/i,"Daikichi may refuse guests over 50."]];
// [leg, date, flight, from, fromName, dep, to, toName, arr, duration, after, meal]
const FLIGHTS=[
["Outbound 1","Fri Jan 1","CX776","CGK T3","Jakarta","14:30","HKG T1","Hong Kong","20:25","4h 55m","5h 25m layover in HKG T1"],
["Outbound 2","Sat Jan 2","CX566","HKG T1","Hong Kong","01:50","KIX T1","Osaka","06:20","3h 30m","Early-morning arrival in Osaka"],
["Return 1","Fri Jan 15","CX543","HND T3","Tokyo","10:10","HKG T1","Hong Kong","14:30","5h 20m","4h 35m layover in HKG T1","Lunch"],
["Return 2","Fri Jan 15","CX797","HKG T1","Hong Kong","19:05","CGK T3","Jakarta","23:00","4h 55m","Home","Dinner"]];
// [name, city, yours, type, hours, tattoo, price, notes, url]
const SAUNAS=[
["SPAWORLD HOTEL & RESORT","Osaka",1,"General public spa (not a gay cruising sauna)","Baths 10:00–08:45 (inspection 08:45–10:00); pool 10:00–22:00 through Jan 11","Strict NO tattoos (stickers/paint refused)","Baths ¥1,500; Baths+Pool ¥2,000 weekday / ¥2,700 weekend & Dec 25–Jan 3; stone sauna +¥800/+¥1,000; late night +¥1,300 + ¥150 tax; private bath 90 min ¥8,000 weekday / ¥12,000 weekend","3-4-24 Ebisuhigashi, Naniwa (near Shin-Imamiya East Exit). Men normally 4F Europe zone after Jan 5 swap. Same-sex pairs allowed in private bath.","https://www.spaworld.co.jp/english/info/ryokin/"],
["Konpira Onsen","Osaka",1,"Traditional sento (gay-popular)","15:00–24:00, closed Tuesdays","Check locally","Standard sento fee","Sakuragawa.",TG+"osaka-gay-saunas"],
["Daikichi Sauna","Osaka",1,"Gay sauna, 6 floors","24/7","Check locally","Rest ¥2,000 / Stay ¥2,500 (towels extra)","12-12 Doyama, Kita. Age note: guests over 50 may not be granted entry.",TG+"osaka-gay-saunas"],
["Osaka CaveX","Osaka",0,"Gay cruising venue with showers","Check New Year hours","Check locally","Check venue","Toganocho, near Doyama.","https://ox.cavejpn.com/en/"],
["24 Kaikan Shinjuku","Tokyo",1,"Gay sauna","24/7","Check locally","¥3,300 day / ¥3,900 peak (after 9 PM), up to 14 hrs","Ni-chome. Robe & towels included, foreigner-friendly.",TG+"venue/24-kaikan-shinjuku"],
["24 Kaikan Ueno","Tokyo",1,"Gay sauna","24/7","Check locally","Check venue","Kita-Ueno. Mature/bear/G-men crowd, foreigner-friendly.",TG+"venue/24-kaikan-ueno"],
["24 Kaikan Asakusa","Tokyo",0,"Gay sauna","24/7","Check locally","Check venue","Original branch, older/quieter/dated.","https://tripbytrip.org/2026/02/25/gay-tokyo-24-kaikan-in-asakusa-ueno-and-shinjuku/"]];
const TH="https://topofhotel.com/en/top10-ueno-hostel/",EX="https://www.expedia.co.jp/en/Ueno-Tokyo-Hotels-LGBT-Welcoming-Hotel.0-n6048246-0-tLGBTWelcomingHotel.Travel-Guide-Filter-Hotels";
// [name, area, type, price, highlights, url]
const STAYS=[
["Hotel Plus Hostel Tokyo Asakusa 1 & 2","Asakusa","Hostel / private rooms","Budget target, check Jan 9–15","Near Ginza/Asakusa lines & Ueno",TH],
["Grids Tokyo Ueno Hotel & Hostel","Ueno","Hotel & hostel","Budget target, check dates","Easy Keisei/JR Ueno & 24 Kaikan Ueno access",TH],
["Hotel Palace Japan","Minami-Senju","Budget hotel","Budget target, check dates","Simple private rooms near Ueno",TH],
["Tora Hotel Asakusa","Asakusa","Budget hotel","Budget target, check dates","Quiet residential pocket",TH],
["A16 Hostel Tokyo","Ryogoku","Hostel","Budget target, check dates","Local vibe east of Sumida River",TH],
["Hotel Plus Hostel Tokyo Akihabara","Akihabara","Hostel","Budget target, check dates","Central JR/subway hub",TH],
["Minowacho Twin Studio","Minowacho","Airbnb studio for 2","Check live Jan 9–15 price","Private studio","https://www.airbnb.co.id/rooms/1459453542157130245"],
["Ueno / Taito Airbnb search","Ueno / Taito","Airbnb browse","Filter ≤ IDR 600k/night","Listings near Ueno Station","https://www.airbnb.com/ueno-taito-city-japan/stays"],
["Ueno Station Houses","Ueno Station","Airbnb houses","Filter ≤ IDR 600k/night","House-style stays","https://www.airbnb.com/ueno-station-taito-city-japan/stays/houses"],
["KOKO HOTEL Ueno Station","Ueno","Business hotel (stretch)","~¥6,449/night weekday est.","Private room, LGBT-welcoming filter",EX],
["HOTEL MYSTAYS Ueno East","Ueno","Business hotel (stretch)","~¥6,411/night weekday est.","Private room, LGBT-welcoming filter",EX],
["APA Hotel Ueno Ekikita","Ueno","Business hotel (stretch)","~¥6,866/night weekday est.","Private room, LGBT-welcoming filter",EX]];
const SAMPLE=[["ramen","Food",1800,204840,"18:30"],["burger","Food",8500,967300,"19:25"],["kopi","Other",2500,284500,"19:26"]].map(([item,cat,jpy,idr])=>({date:"2026-12-27",who:"locoto",item,cat,jpy,idr,notes:""}));
const $=s=>document.querySelector(s),view=$("#view"),sheet=$("#sheet");
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const web=u=>{const s=String(u||"").trim();if(/^https?:\/\/\S+$/i.test(s))return s;if(/^(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(s)&&!/\.(jpg|jpeg|png|gif|webp|svg)$/i.test(s))return "https://"+s;return ""};
const dest=(name,maps,src,near="")=>`<h3><button class="dest" data-name="${esc(name)}" data-maps="${esc(web(maps)||MAP+encodeURIComponent(name+" "+near))}" data-src="${esc(web(src))}">${esc(name)} <span aria-hidden="true">⌄</span></button></h3>`;
const badge=p=>p===1?'<span class="badge y">★ YOUR LIST</span>':`<span class="badge">${p===2?"SUGGESTED (OPTIONAL)":"SUGGESTED"}</span>`;
const tone=p=>p===1?"yours":"soft";
const WD=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
let tab="home",saunaOpen=false,mine=false,itin=ITIN,expenses=SAMPLE,status="Built-in copy from Dec 27.",istatus=status;

const stays=()=>`<h2>Tokyo stay shortlist</h2><p class="mute">Target: IDR 600k or less per night, total for 2.</p>`+STAYS.map(s=>`<div class="card">${dest(s[0],"",s[5],"Tokyo")}<p class="mute">${s[1]}, ${s[2]}</p><p><b>${s[3]}</b></p><p>${s[4]}</p></div>`).join("");
function openSheet(title,html){
 sheet.innerHTML=`<div class="top"><h2>${title}</h2><button data-close aria-label="Close">×</button></div>${html}`;
 sheet.showModal();sheet.scrollTop=0;
}
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))||f}catch{return f}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const p2=n=>String(n).padStart(2,"0"),iso=(d,m=1)=>`2027-${p2(m)}-${p2(d)}`;
const today=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
const past=(d,m)=>iso(d,m)<today()?" past":"";
let cv="day",sel=today().startsWith("2027-01-")&&+today().slice(8)<=15?+today().slice(8):1,shown=[],pending=read("jth-pending",[]);
const opened=new Set();
const same=(a,b)=>a.d===b.d&&a.title.trim().toLowerCase()===b.title.trim().toLowerCase();
// Edits and removals are laid over the sheet's rows until the CSV shows them.
let edits=read("jth-itin-edits",[]),itinQueue=read("jth-itin-queue",[]),doneMap=read("jth-done",{}),editing=null;
const keyOf=i=>`${i.d}|${i.title.trim().toLowerCase()}`;
const rows=()=>itin.concat(pending.filter(p=>!itin.some(i=>same(i,p)))).filter(i=>!edits.some(e=>e.keys.includes(keyOf(i)))).concat(edits.filter(e=>e.v).map(e=>e.v));
const saveEdits=()=>{write("jth-itin-edits",edits);write("jth-itin-queue",itinQueue)};
const fields=v=>({date:iso(v.d),city:v.city,priority:v.p===1?"YOUR LIST":v.p===2?"SUGGESTED (OPTIONAL)":"SUGGESTED",icon:v.icon,time_slot:v.time,title:v.title,transit_and_notes:v.notes,maps_url:v.maps,source_url:v.src});
const view9=v=>JSON.stringify(Object.values(fields(v)).map(x=>String(x||"").trim()));
function reconcileEdits(sheetRows){
 edits=edits.filter(e=>{
  const found=sheetRows.filter(i=>e.keys.includes(keyOf(i)));
  const same9=e.v?found.length===1&&view9(found[0])===view9(e.v):!found.length;
  return !(same9||(!itinQueue.length&&!ideaQueue.some(b=>b.action==="deleteItinerary")&&Date.now()-e.t>18e5));
 });
 saveEdits();
}
// v is the new version of an item, or null to remove it.
function changeItem(old,v,queue=itinQueue){
 const k=keyOf(old),p=pending.find(x=>keyOf(x)===k&&!itin.some(i=>same(i,x)));
 if(v&&doneMap[k]){delete doneMap[k];doneMap[keyOf(v)]=1;write("jth-done",doneMap)}
 if(p&&!p.sent){
  if(v)Object.assign(p,v,{body:{action:"addItinerary",...fields(v)}});else pending.splice(pending.indexOf(p),1);
  save();render();return flush();
 }
 pending=pending.filter(x=>keyOf(x)!==k);save();
 let e=edits.find(e=>e.v&&keyOf(e.v)===k);
 if(!e)edits.push(e={keys:[k]});
 if(v&&!e.keys.includes(keyOf(v)))e.keys.push(keyOf(v));
 e.v=v;e.t=Date.now();
 queue.push({action:v?"updateItinerary":"deleteItinerary",orig_date:iso(old.d),orig_title:old.title,...(v?fields(v):{})});
 saveEdits();render();
 flush().then(()=>setTimeout(refresh,2500));
}
const dateField=v=>`<div class="datefield">Date (optional)<div class="daterow"><input type="date" name="date" aria-label="Date (optional)" min="${iso(1)}" max="${iso(15)}" value="${v}"><button type="button" data-cleardate="1" aria-label="Clear date">Clear ×</button></div></div>`;
function editItem(i){
 editing={...i};
 const kindOf=v=>iconFor({icon:v||"",title:""}),mineIcon=i.icon||"📍";
 const icons=ICONS.map(v=>kindOf(v)===kindOf(mineIcon)?mineIcon:v);
 openSheet("Edit plan",`<form id="itin">${dateField(iso(i.d))}<label>Time slot<input name="time_slot" value="${esc(i.time)}"></label><label>City<select name="city">${[...new Set([i.city,...CITIES])].map(c=>`<option ${c===i.city?"selected":""}>${esc(c)}</option>`).join("")}</select></label>Category${radios("icon",icons,mineIcon,v=>img(kindOf(v)))}<label>Title<input name="title" value="${esc(i.title)}" required pattern=".*\\S.*"></label><label>Notes / transit<textarea name="transit_and_notes" rows="4">${esc(i.notes)}</textarea></label><label>Google Maps URL (optional)<input type="url" name="maps_url" value="${esc(web(i.maps))}"></label><label>Website URL (optional)<input type="url" name="source_url" value="${esc(web(i.src))}"></label>Priority${radios("priority",["YOUR LIST","SUGGESTED",...(i.p===2?["SUGGESTED (OPTIONAL)"]:[])],fields(i).priority)}<button class="primary">Save</button></form>`);
}
const hour=t=>{const m=t.match(/(\d{1,2}):(\d\d)/);if(m)return +m[1]+m[2]/60;return ([[/late night/i,23],[/late aft/i,16],[/mid-?pm/i,15],[/morning/i,9],[/daytime|full day/i,10],[/noon|lunch/i,12],[/afternoon/i,14],[/eve/i,18],[/night/i,21]].find(([r])=>r.test(t))||[0,24])[1]};
const dayList=d=>rows().filter(i=>i.d===d&&(!mine||i.p===1)).sort((a,b)=>hour(a.time)-hour(b.time));
const alerts=i=>ALERTS.filter(([re])=>re.test(i.title)).map(a=>a[1]);
const dayWarns=d=>[d>=14&&LEAVE].filter(Boolean);
const warnHtml=a=>a.map(w=>`<div class="warn">⚠️ ${w}</div>`).join("");
const label=d=>`${WD[(d+3)%7]}, Jan ${d}`;
function openDay(d){
 const list=dayList(d);
 openSheet(label(d),warnHtml([...new Set(list.flatMap(alerts)),...dayWarns(d)])+
 (list.map((i,n)=>`<div class="card ${tone(i.p)}" data-photo="${n}">${badge(i.p)}<p class="mute">${esc(i.time)}, ${esc(i.city)}</p>${img(iconFor(i))}${dest(i.title,i.maps,i.src,i.city)}<p>${esc(i.notes)}</p></div>`).join("")||"<p>Nothing to show. Try the All filter.</p>")+
 `<p><button data-go="${d}">Open Day view</button> </p>`);
}
// Weather: [lat, lon, local tip]
const PLACES={Osaka:[34.6937,135.5023,"Carry small cash for sento and street food."],Kyoto:[35.0116,135.7681,"Go early; shrine paths are cold and steep."],Nara:[34.6851,135.8048,"Keep maps and bags away from hungry deer."],Kobe:[34.6901,135.1955,"The waterfront is windy, so bring a warm layer."],Tokyo:[35.6762,139.6503,"Tap a Suica or PASMO card for trains."],Kawaguchiko:[35.4982,138.7686,"Much colder than Tokyo: gloves and grippy shoes."]};
const place=d=>(rows().filter(i=>i.d===d).map(i=>i.city).join(" ").match(/Kobe|Kyoto|Nara|Kawaguchiko/)||[])[0]||{6:"Kyoto",7:"Nara",8:"Kobe",12:"Kawaguchiko"}[d]||(d<9?"Osaka":"Tokyo");
let wx=read("jth-wx2",{});const tried={};
const kind=c=>c===0?"sun":c<3?"partly":c<50?"cloud":(c>=71&&c<=77)||c===85||c===86?"snow":"rain";
const wicon=c=>img("weather-"+kind(c),"wx-icon");
let wxOpen=false;
const weatherFor=d=>{const name=place(d);return{name,w:wx[d+name]}};
function weather(d){
 const {name,w}=weatherFor(d);
 if(!w)return `<div class="wxbar">${name} · forecast appears about two weeks ahead</div>`;
 const wet=kind(w.code)==="snow"?"Snow":"Rain";
 return `<details class="wxbar" id="wxbar" ${wxOpen?"open":""}><summary>${wicon(w.code)}<span class="wxcol"><b>${name} · ${w.hi}° / ${w.lo}°</b><small>${wet} ${w.rain??"–"}%</small></span>${CHEV}</summary><p>${w.rain>=50?"Take an umbrella.":w.lo<=2?"Near freezing: layer up.":"No umbrella needed for now."}</p><p>Chance of ${wet.toLowerCase()}: ${w.rain??"–"}%</p><small>Updated ${new Date(w.at).toLocaleString("en-GB",{dateStyle:"medium",timeStyle:"short"})}</small></details>`;
}
async function loadWeather(d,name=place(d)){
 const k=d+name;
 if(Date.now()-(tried[k]||0)<6e5||Date.now()-(wx[k]?.at||0)<36e5)return;
 tried[k]=Date.now();
 try{
  const [lat,lon]=PLACES[name];
  const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,apparent_temperature_max,apparent_temperature_min,wind_speed_10m_max&hourly=temperature_2m,weather_code,precipitation_probability&timezone=Asia%2FTokyo&start_date=${iso(d)}&end_date=${iso(d)}`);
  if(!r.ok)return;
  const j=await r.json(),y=j.daily;
  if(y.temperature_2m_max[0]==null)return;
  wx[k]={code:y.weather_code[0],hi:Math.round(y.temperature_2m_max[0]),lo:Math.round(y.temperature_2m_min[0]),rain:y.precipitation_probability_max[0],feelHi:Math.round(y.apparent_temperature_max[0]),feelLo:Math.round(y.apparent_temperature_min[0]),wind:Math.round(y.wind_speed_10m_max[0]),hours:[6,9,12,15,18,21].map(h=>[h,Math.round(j.hourly.temperature_2m[h]),j.hourly.weather_code[h],j.hourly.precipitation_probability[h]]),at:Date.now()};
  write("jth-wx2",wx);busy()||render();
 }catch{}
}
const filter=()=>`<div class="tabs">${[["all","All",!ideasOn&&!mine],["ideas","Ideas",ideasOn],["mine","My List",!ideasOn&&mine]].map(([k,t,on])=>`<button data-f="${k}" aria-pressed="${on}">${t}</button>`).join("")}</div>`;
const PENCIL='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3"/></svg>';
let ideasOn=false,ideas=read("jth-ideas",[]),hlPos={d:0,i:0};
const ICONS=["📍","🍜","☕","🍰","🛍️","♨️","⛩️","🦌","🗻","❄️","🎢","🚆","✈️","🏠","🎟️","🎁","🐱","😼"];
// Ideas = the sheet's rows, overlaid with this phone's changes until the CSV shows them.
let remoteIdeas=read("jth-ideas-csv",[]),ideaLocal=read("jth-idea-local",{}),ideaQueue=read("jth-idea-queue",[]),ideaStatus="Saved copy on this phone.";
const saveQueue=()=>{write("jth-idea-local",ideaLocal);write("jth-idea-queue",ideaQueue)};
const wire=x=>({id:x.id,title:x.title||"",city:x.city||"",icon:x.icon||"",notes:x.transit_and_notes||"",maps_url:x.maps_url||"",website_url:x.source_url||"",priority:x.priority||"SUGGESTED",done:!!x.done});
const newId=()=>"idea-"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function mergeIdeas(){
 const map=new Map(remoteIdeas.map(x=>[x.id,x]));
 for(const [id,e] of Object.entries(ideaLocal)){if(e.v)map.set(id,e.v);else map.delete(id)}
 // Time slot has no column in the Ideas sheet, so keep this phone's value.
 ideas=[...map.values()].map(x=>({...x,time_slot:x.time_slot||ideas.find(i=>i.id===x.id)?.time_slot||""}));
 write("jth-ideas",ideas);
}
function changeIdea(action,x){
 if(action==="deleteIdea"){ideaLocal[x.id]={v:null};ideaQueue.push({action,id:x.id})}
 else{
  ideaLocal[x.id]={v:x,isNew:action==="addIdea"||ideaLocal[x.id]?.isNew};
  ideaQueue.push(action==="toggleIdea"?{action,id:x.id,done:x.done}:{action,...wire(x)});
 }
 saveQueue();mergeIdeas();flush();
}
function toIdeas(text){
 const [head,...list]=parseCSV(text),H=head.map(h=>h.trim().replace(/^\uFEFF/,""));
 if(!H.includes("id")||!H.includes("title"))throw Error("Wrong tab");
 return list.map(r=>{const g=n=>(r[H.indexOf(n)]||"").trim();return{id:g("id"),title:g("title"),city:g("city"),icon:g("icon"),transit_and_notes:g("notes"),maps_url:g("maps_url"),source_url:g("website_url"),priority:g("priority"),done:/^(true|yes|1)$/i.test(g("done"))}}).filter(x=>x.id&&x.title);
}
async function loadIdeas(){
 try{
  const r=await fetch(IDEAS_CSV_URL,{cache:"no-store",signal:AbortSignal.timeout?.(10000)});if(!r.ok)throw Error();
  remoteIdeas=toIdeas(await r.text());write("jth-ideas-csv",remoteIdeas);
  for(const [id,e] of Object.entries(ideaLocal)){
   if(ideaQueue.some(b=>b.id===id))continue;
   const x=remoteIdeas.find(i=>i.id===id);
   if(x)e.isNew=false;
   const same=e.v?x&&JSON.stringify(wire(x))===JSON.stringify(wire(e.v)):!x;
   // A change the sheet never shows gives way to the sheet after 30 minutes. New ideas are never dropped.
   if(same||(!e.isNew&&Date.now()-e.t>18e5))delete ideaLocal[id];
  }
  saveQueue();mergeIdeas();
  ideaStatus=`Live, updated ${new Date().toLocaleString("en-GB",{dateStyle:"medium",timeStyle:"short"})}.`;
 }catch{ideaStatus="Couldn’t reach the sheet. Showing the copy on this phone."}
 busy()||render();
}
// Upload ideas that were saved on this phone before syncing existed.
if(!read("jth-ideas-synced",0)){
 for(const old of ideas){
  const x={...old,id:"idea-"+old.id,priority:old.priority||"SUGGESTED"};
  ideaLocal[x.id]={v:x,isNew:true};
  ideaQueue.push({action:"addIdea",...wire(x),done:false});
  if(x.done)ideaQueue.push({action:"toggleIdea",id:x.id,done:true});
 }
 saveQueue();write("jth-ideas-synced",1);
}
mergeIdeas();
function ideasView(){
 const list=[...ideas].sort((a,b)=>a.done-b.done);
 return (list.length?`<div class="card group">${list.map(x=>`<div class="item idea ${x.done?"done":""}" data-id="${esc(x.id)}"><button class="dot" data-idone="${esc(x.id)}" aria-pressed="${x.done}" aria-label="Mark ${esc(x.title)} as done"><span class="bullet">${x.done?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>':""}</span></button><span class="tile">${img(iconFor({icon:x.icon||"",title:""}))}</span><span class="grow">${dest(x.title,x.maps_url,x.source_url,x.city)}<small>${ideaLocal[x.id]?"Not confirmed yet · ":""}${esc(x.city)}${x.transit_and_notes?" · "+esc(x.transit_and_notes):""}</small></span><button class="text" data-iedit="${esc(x.id)}" aria-label="Edit ${esc(x.title)}">${PENCIL}</button><button class="text" data-idel="${esc(x.id)}" aria-label="Remove ${esc(x.title)}">×</button></div>`).join("")}</div>`:empty("No ideas yet. Tap + and choose Ideas."))+sync(ideaStatus);
}
function removeIdea(id){
 const x=ideas.find(i=>i.id===id);
 if(x&&confirm(`Remove “${x.title}” from Ideas?`)){changeIdea("deleteIdea",x);render()}
}
function editIdea(id){
 const x=ideas.find(i=>i.id===id),kindOf=v=>iconFor({icon:v||"",title:""});
 if(!x)return render();
 const icon=ICONS.find(v=>kindOf(v)===kindOf(x.icon))||ICONS[0];
 openSheet("Edit idea",`<form id="idea" data-id="${id}"><label>City<select name="city">${CITIES.map(c=>`<option ${c===x.city?"selected":""}>${c}</option>`).join("")}</select></label>Category${radios("icon",ICONS,icon,v=>img(kindOf(v)))}<label>Title<input name="title" value="${esc(x.title)}" required pattern=".*\\S.*"></label><label>Notes / transit<textarea name="transit_and_notes" rows="3">${esc(x.transit_and_notes)}</textarea></label>${dateField("")}<label>Time slot<input name="time_slot" value="${esc(x.time_slot)}" placeholder="Evening or 18:00"></label><label>Google Maps URL (optional)<input type="url" name="maps_url" value="${esc(x.maps_url)}"></label><label>Website URL (optional)<input type="url" name="source_url" value="${esc(x.source_url)}"></label>Priority${radios("priority",["YOUR LIST","SUGGESTED"],x.priority||"SUGGESTED")}<button class="primary">Save</button></form>`);
 const on=sheet.querySelector("input[name=icon]:checked");
 if(on){const l=on.parentNode;l.parentNode.scrollLeft=l.offsetLeft-l.parentNode.offsetLeft}
}
function schedule(f){
 f.title=f.title.trim();
 f.maps_url||=MAP+encodeURIComponent(f.title+" "+(f.city==="Other"?"Japan":f.city.replace(" (Day Trip)","")));
 const d=+f.date.slice(8);
 pending.push({d,city:f.city,p:f.priority==="YOUR LIST"?1:0,icon:f.icon,time:f.time_slot,title:f.title,notes:f.transit_and_notes,maps:f.maps_url,src:f.source_url,body:{action:"addItinerary",...f},sent:false});
 write("jth-pending",pending);
 sel=d;tab="agenda";cv="day";mine=ideasOn=false;sheet.close();render();
 toast(navigator.onLine?"Yay! Added to your trip!":"Saved on this phone. It sends when you’re online.");
 flush().then(()=>setTimeout(refresh,2500));
}
const img=(n,c="ic")=>`<img class="${c}" src="images/${n}.svg" alt="">`;
const EMOJI=[["✈","plane"],["🏠","stay"],["🎢","theme-park"],["❄","snow"],["🗻","fuji"],["🦌","deer"],["♨","onsen"],["🧖","onsen"],["⛩","torii"],["🏯","torii"],["🚆","train"],["🚄","train"],["🍜","ramen"],["🍢","ramen"],["☕","beverage"],["🍸","beverage"],["🍶","beverage"],["🍰","dessert"],["🍡","dessert"],["🍨","dessert"],["🛍","shopping"],["🎁","other"],["🎟","ticket"],["🐱","cats-playing"],["😼","bad-kitty"]];
const WORDS=[[/bad\s*kitty|bodybreath/i,"bad-kitty"],[/cats?\s*play/i,"cats-playing"],[/universal|usj/i,"theme-park"],[/fujiten|snow/i,"snow"],[/fuji|kawaguchiko/i,"fuji"],[/nara park|deer/i,"deer"],[/onsen|sauna|spaworld|kaikan/i,"onsen"],[/taisha|sens[oō]|shitennoji|shrine|temple/i,"torii"],[/shinkansen|train|yamatoji|ginza line|romancecar/i,"train"],[/dessert|sweets/i,"dessert"],[/ramen|food|market|dinner|brunch/i,"ramen"],[/caf[eé]|matcha|\bbar\b/i,"beverage"],[/shopping|donki|uniqlo/i,"shopping"]];
const iconFor=i=>"icon-"+((EMOJI.find(([e])=>(i.icon||"").includes(e))||WORDS.find(([r])=>r.test(i.title))||[0,"destination"])[1]);
const CAT={Food:"ramen",Transport:"train","Sauna/Onsen":"onsen","Tickets/Activities":"ticket",Accommodation:"stay",Shopping:"shopping",Dessert:"dessert",Drinks:"beverage",Flights:"plane",Cats:"cats-playing","Bad Kitty":"bad-kitty"};
const MOCHI=img("app-icon","mochi");
const empty=t=>`<div class="card empty">${MOCHI}<p>${t}</p></div>`;
const TICK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const timeline=items=>{const list=[...items].sort((a,b)=>!!doneMap[keyOf(a)]-!!doneMap[keyOf(b)]);shown=list;return list.length?`<div class="card group">${list.map((i,x)=>`<details class="${doneMap[keyOf(i)]?"done":""}" data-n="${x}" data-key="${esc(keyOf(i))}" ${opened.has(i.d+i.title)?"open":""}><summary><button class="dot" data-tick="${x}" aria-pressed="${!!doneMap[keyOf(i)]}" aria-label="Mark ${esc(i.title)} as done"><span class="bullet">${doneMap[keyOf(i)]?TICK:""}</span></button><span class="tile c${x%5}">${img(iconFor(i))}</span><span class="grow"><small>${esc(i.time)} · ${esc(i.city)}</small><b>${esc(i.title)}</b>${badge(i.p)}</span><span class="acts"><button class="text" data-pedit="${x}" aria-label="Edit ${esc(i.title)}">${PENCIL}</button><button class="text" data-pdel="${x}" aria-label="Remove ${esc(i.title)}">×</button></span>${CHEV}</summary><div class="body">${warnHtml(alerts(i))}${dest(i.title,i.maps,i.src,i.city)}<p>${esc(i.notes)}</p>${pending.includes(i)?`<p class="mute">Not confirmed in the sheet yet.</p><button data-del="${pending.indexOf(i)}">Remove from this phone</button>`:""}</div></details>`).join("")}</div>`:empty("All caught up ✨ Nothing planned for this view.")};
function dayView(){
 const list=dayList(sel),his=list.filter(i=>i.p===1||/\d:\d\d/.test(i.time));
 if(hlPos.d!==sel)hlPos={d:sel,i:0};
 return `<div class="pills">${Array.from({length:15},(_,x)=>{const d=x+1;return `<button class="${region(d)}${past(d)}" data-pick="${d}" ${d===sel?'aria-current="date"':""}><small>${WD[(d+3)%7]}</small><b>${d}</b><i></i></button>`}).join("")}</div>${legend}${weather(sel)}${warnHtml(dayWarns(sel))}<div class="head"><h2>Day ${sel} · ${label(sel)}</h2><button class="text" data-add="1">+ Activity</button></div>`+
 (his.length?`<div class="hls">${his.map(h=>`<button type="button" class="card hl hl-btn" data-jump="${sel}" data-jkey="${esc(keyOf(h))}" aria-label="Open ${esc(h.title)}">${img(iconFor(h),"hl-ic")}<span class="hl-text"><small>Highlight of the day · ${esc(h.time)}</small><h3>${esc(h.title)}</h3></span></button>`).join("")}</div>${his.length>1?`<div class="dots" aria-hidden="true">${his.map((h,k)=>`<i class="${k===hlPos.i?"on":""}"></i>`).join("")}</div>`:""}`:"")+filter()+timeline(list)+`<button class="dark wide" data-tab="more">Stays & Addresses</button>`+sync(istatus);
}
const rp=n=>"Rp"+Math.round(n).toLocaleString("id"),yen=n=>"¥"+Math.round(n).toLocaleString("en"),total=k=>allExp().reduce((a,e)=>a+e[k],0);
const money=()=>{const b=read("jth-budget",25e6),spent=total("idr");return `<div class="card money"><button class="plain" data-tab="expenses"><small>Total expenses</small><strong>${rp(spent)}</strong><span class="mute">≈ ${yen(total("jpy"))}</span><progress max="${b}" value="${Math.min(spent,b)}"></progress><span class="row"><span>${Math.round(spent/b*100)}% used</span><span>${spent>b?"Over by "+rp(spent-b):"Remaining "+rp(b-spent)}</span></span></button><button class="text" data-budget="1">Budget ${rp(b)} ✎</button></div>`};
const BASES=[["Osaka","Jan 2–9 · 7 nights","Ebisuhonmachi, Naniwa Ward (near Shin-Imamiya Station), Osaka"],["Tokyo","Jan 9–15 · 6 nights","〒111-0032 Tokyo, Taito City, Asakusa, 2-chōme−13−10 神楽屋"]];
const checklist=()=>{
 let l=read("jth-check",null);
 if(!l)l=["Passport","eSIM","USJ tickets","Visit Japan Web","IC card","Power adapter"].map(t=>({t,done:false}));
 else if(!read("jth-check-v2",0))["Visit Japan Web","Power adapter"].forEach(t=>l.some(i=>i.t===t)||l.push({t,done:false}));
 write("jth-check",l);write("jth-check-v2",1);return l;
};

function monthGrid(m){
 const first=(new Date(Date.UTC(2027,m-1,1)).getUTCDay()+6)%7,len=new Date(Date.UTC(2027,m,0)).getUTCDate();
 return "<span></span>".repeat(first)+Array.from({length:len},(_,x)=>{const d=x+1,c=past(d,m);return m===1&&d<=15?`<button class="${region(d)}${c}" data-go="${d}">${d}</button>`:`<span class="${c}">${d}</span>`}).join("");
}
const yearView=()=>`<h2>2027</h2>${legend}<h3>January</h3><div class="grid year">${monthGrid(1)}</div><div class="months">${["Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map((n,x)=>`<div><h3>${n}</h3><div class="mini">${monthGrid(x+2)}</div></div>`).join("")}</div>`;
const CITIES=["Osaka","Tokyo","Kyoto (Day Trip)","Nara (Day Trip)","Kobe (Day Trip)","Kawaguchiko","Other"];
const radios=(name,list,pick,show=v=>v)=>`<div class="pick ${name==="icon"?"iconrow":""}">${list.map(v=>`<label><input type="radio" name="${name}" value="${v}" ${v===pick?"checked":""}><span>${show(v)}</span></label>`).join("")}</div>`;
function openAdd(){
 const name=place(sel),city=CITIES.find(c=>c.startsWith(name));
 openSheet("Add destination",`<form id="add">${radios("kind",["Date","Ideas"],ideasOn?"Ideas":"Date")}${dateField(iso(sel))}<label>City<select name="city">${CITIES.map(c=>`<option ${c===city?"selected":""}>${c}</option>`).join("")}</select></label><div class="dated">Priority${radios("priority",["YOUR LIST","SUGGESTED"],"YOUR LIST")}</div>Category${radios("icon",ICONS,"📍",v=>img(iconFor({icon:v,title:""})))}<label class="dated">Time slot<input name="time_slot" list="slots" placeholder="Evening or 18:00"><datalist id="slots"><option>Morning<option>Afternoon<option>Evening</datalist></label><label>Title<input name="title" required pattern=".*\\S.*"></label><label>Notes / transit<textarea name="transit_and_notes" rows="3"></textarea></label><label>Google Maps URL (optional)<input type="url" name="maps_url"></label><label>Website URL (optional)<input type="url" name="source_url"></label><button class="primary">Add destination</button></form>`);
}
function toast(text){
 const t=document.createElement("div");t.className="toast";t.setAttribute("role","status");t.textContent=text;
 (sheet.open?sheet:document.body).append(t);setTimeout(()=>t.remove(),4000);
}
// no-cors hides the reply, so entries stay "not confirmed" until they show up in the CSV.
const save=()=>{write("jth-pending",pending);write("jth-pexp",pexp)};
const post=body=>fetch(ADD_ITINERARY_URL,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain"},body:JSON.stringify(body)});
let chain=Promise.resolve();
const flush=()=>chain=chain.then(send).catch(()=>{});
async function send(){
 while(itinQueue.length&&navigator.onLine){
  try{await post(itinQueue[0])}catch{return}
  itinQueue.shift();edits.forEach(e=>e.t=Date.now());saveEdits();
 }
 const sendIdea=async()=>{
  const body=ideaQueue[0];
  try{await post(body)}catch{return false}
  ideaQueue.shift();
  if(ideaLocal[body.id])ideaLocal[body.id].t=Date.now();
  if(body.action==="deleteItinerary"){edits.forEach(e=>e.t=Date.now());saveEdits()}
  saveQueue();return true;
 };
 while(navigator.onLine&&ideaQueue.some(b=>b.action==="deleteItinerary"))if(!await sendIdea())return;
 for(const p of [...pending,...pexp]){
  if(p.sent||!navigator.onLine)continue;
  p.sent=true;save();
  try{await post(p.body)}catch{p.sent=false;save()}
 }
 if(pending.some(p=>!p.sent))return;
 while(ideaQueue.length&&navigator.onLine)if(!await sendIdea())return;
}
const CHEV='<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
const COPY='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 9h11v11H9zM5 15H4V4h11v1"/></svg> ';
let catFilter="",pexp=read("jth-pexp",[]),search="",draft={item:"",amount:"",currency:"JPY",category:"Food",custom:"",date:""};
const rates=()=>({jpy:FX,usd:18424,hkd:2362,...read("jth-fx",{})});
const allExp=()=>expenses.concat(pexp);
const busy=()=>view.contains(document.activeElement)&&/INPUT|SELECT/.test(document.activeElement.tagName);
const number=(v,c)=>Number(c==="USD"||c==="HKD"?v.replace(",",".").replace(/[^0-9.]/g,""):v.replace(/\D/g,""))||0;
const convert=(a,c)=>{const r=rates(),idr=c==="IDR"?a:a*(c==="USD"?r.usd:c==="HKD"?r.hkd:r.jpy);return{idr,jpy:c==="JPY"?a:idr/r.jpy}};
const matches=(list,p)=>list.filter(e=>e.item.trim().toLowerCase()===p.item.toLowerCase()&&(p.body.currency==="JPY"?Math.abs(e.jpy-p.jpy)<1:Math.abs(e.idr-p.idr)<=p.idr*.02)).length;
const reconcile=()=>{pexp=pexp.filter(p=>matches(expenses,p)<=p.base);save()};
const category=()=>draft.category==="+"?draft.custom.trim()||"Other":draft.category;
const preview=()=>{const v=convert(number(draft.amount,draft.currency),draft.currency);return `≈ ${yen(v.jpy)} · ${rp(v.idr)}`};
function addExpense(){
 const item=draft.item.trim(),amount=number(draft.amount,draft.currency);
 if(!item||!amount)return toast("Add an item name and amount.");
 const date=draft.date||today(),cat=category(),p={item,cat,date,who:"App",notes:"",...convert(amount,draft.currency),sent:false,body:{action:"addExpense",date,who:"App",item,amount,currency:draft.currency,category:cat,usdToIdr:rates().usd,hkdToIdr:rates().hkd}};
 p.base=matches(expenses,p)+matches(pexp,p);
 pexp.push(p);save();
 draft={...draft,item:"",amount:""};sheet.close();render();
 toast(navigator.onLine?"Saved ✓ Sending to Sheet. Tap Refresh shortly.":"Saved on this phone. It sends when you’re online.");
 flush();
}
function history(){
 const q=search.toLowerCase(),list=allExp().filter(e=>(!catFilter||e.cat===catFilter)&&`${e.item} ${e.cat} ${e.who} ${e.date} ${e.notes}`.toLowerCase().includes(q)).reverse();
 return list.length?`<div class="card group">${list.map((e,x)=>`<div class="item"><span class="tile c${x%5}">${img("icon-"+(CAT[e.cat]||"other"))}</span><span class="grow"><b>${esc(e.item)}</b><small>${rp(e.idr)} · ${esc(e.who)} · ${esc(e.cat)}</small><small>${esc(e.date)} ${esc(e.notes)}</small>${pexp.includes(e)?`<span class="badge">Not confirmed</span> <button class="text" data-xdel="${pexp.indexOf(e)}">Remove</button>`:""}</span><b>${yen(e.jpy)}</b></div>`).join("")}</div>`:empty(q?"No matches.":"No expenses yet ✨");
}
const PICKS=[["Food","ramen"],["Drinks","beverage"],["Dessert","dessert"],["Shopping","shopping"],["Transport","train"],["Flights","plane"],["Accommodation","stay"],["Tickets/Activities","ticket"],["Sauna/Onsen","onsen"],["Cats","cats-playing"],["Bad Kitty","bad-kitty"],["Other","other"]];
// Your own categories show as text, followed by "+ Custom".
const categoryPicker=cats=>`<div class="pick iconrow">${[...PICKS,...cats.filter(c=>!PICKS.some(p=>p[0]===c)).map(c=>[c]),["+"]].map(([v,i])=>`<label title="${esc(v==="+"?"Custom category":v)}"><input type="radio" name="category" value="${esc(v)}" aria-label="${esc(v==="+"?"Custom category":v)}" ${v===draft.category?"checked":""}><span>${i?img("icon-"+i):v==="+"?"+ Custom":esc(v)}</span></label>`).join("")}</div>`;
function expenseForm(){
 const cats=[...new Set(["Food","Transport","Sauna/Onsen","Tickets/Activities","Accommodation","Shopping","Other",...allExp().map(e=>e.cat),...(draft.category==="+"?[]:[draft.category])])];
 const opt=(v,t,cur)=>`<option value="${esc(v)}" ${v===cur?"selected":""}>${esc(t)}</option>`;
 return `<form id="exp"><label>Item<input name="item" value="${esc(draft.item)}" required></label><div class="pair"><label>Amount<input name="amount" inputmode="decimal" value="${esc(draft.amount)}" required></label><label>Currency<select name="currency">${["JPY","IDR","USD","HKD"].map(c=>opt(c,c,draft.currency)).join("")}</select></label></div><p id="preview" class="pill">${preview()}</p>Category${categoryPicker(cats)}<p class="mute" id="catname">${esc(draft.category==="+"?"Custom category":draft.category)}</p><label id="custom" ${draft.category==="+"?"":"hidden"}>Custom category<input name="custom" value="${esc(draft.custom)}"></label><label>Date<input type="date" name="date" value="${draft.date||today()}" required></label><button class="primary">Save expense</button><button type="button" class="wide" data-tg="1">${COPY}Copy Telegram format</button></form>`;
}
function settings(){
 const r=rates();
 return `<div class="card"><h2>Settings</h2>${[["budget","Trip budget (IDR)",read("jth-budget",25e6)],["jpy","1 JPY in IDR",r.jpy],["usd","1 USD in IDR",r.usd],["hkd","1 HKD in IDR",r.hkd]].map(([k,l,v])=>`<label>${l}<input data-cfg="${k}" inputmode="decimal" value="${v}"></label>`).join("")}<div class="pair"><button data-refresh>Refresh data</button><button data-clear="1">Clear offline cache</button></div></div>`;
}
const region=d=>d===1||d===15?"r-f":d<9?"r-o":d===9?"r-s":"r-t";
const legend='<p class="legend"><span><i class="r-o"></i>Osaka, Jan 2–9 (+ Kyoto, Nara, Kobe)</span><span><i class="r-t"></i>Tokyo, Jan 9–15 (+ Kawaguchiko)</span><span><i class="r-f"></i>Flights, Jan 1 & 15</span></p>';
// Photos: first match wins. Titles without a match are tried as written.
const WIKI=[["universal studios","Universal Studios Japan"],["fushimi|kyoto day","Fushimi Inari-taisha"],["kiyomizu","Kiyomizu-dera"],["nara park","Nara Park"],["sumiyoshi","Sumiyoshi taisha"],["kobe","Kobe Harborland"],["d[oō]tonbori","Dōtonbori"],["spaworld","Spa World"],["shinsekai","Shinsekai"],["nakanoshima","Nakanoshima"],["karahori","Karahori"],["hakone","Hakone"],["fujiten","Fujiten Snow Resort"],["lawson|kawaguchiko","Lake Kawaguchi"],["gyoen","Shinjuku Gyo-en"],["ni-chome","Shinjuku Ni-chōme"],["yanaka","Yanaka, Tokyo"],["meiji","Meiji Shrine"],["shibuya sky","Shibuya Scramble Square"],["tsukiji","Tsukiji"],["sens[oō]-?ji","Sensō-ji"],["teamlab","TeamLab"]].map(([re,t])=>[RegExp(re,"i"),t]);
const PHOTOS="jth-photos",inflight={};
let photos={};
try{photos=JSON.parse(localStorage.getItem(PHOTOS))||{}}catch{}
const wikiTitle=i=>/✈|🏠/.test(i.icon)?"":(WIKI.find(([re])=>re.test(i.title))||[])[1]||i.title.split(/[(:&,\/]|->/)[0].trim();
function photoUrl(title){
 const c=photos[title];
 // A miss is retried after a week.
 if(c&&(c.u||Date.now()-c.t<6048e5))return Promise.resolve(c.u);
 return inflight[title]||=fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(title.replace(/ /g,"_")))
 .then(async r=>{
  if(!r.ok&&r.status!==404)return "";
  const j=r.ok?await r.json():{},src=j.type==="standard"&&j.thumbnail?.source||"",u=/\.svg/i.test(src)?"":src;
  photos[title]={u,t:Date.now()};
  try{localStorage.setItem(PHOTOS,JSON.stringify(photos))}catch{}
  return u;
 }).catch(()=>"").finally(()=>delete inflight[title]);
}
async function addPhoto(card,i){
 const title=wikiTitle(i),u=title&&await photoUrl(title);
 if(!u)return;
 const img=new Image();img.className="thumb";img.alt=title;
 img.onload=()=>{if(!card.querySelector(".thumb"))card.prepend(img)};img.src=u;
}
const sync=text=>`<div class="sync"><p class="mute" role="status">${esc(text)}</p><button data-refresh>Refresh</button></div>`;
const views={
home(){
 const t=today(),inTrip=t>=iso(1)&&t<=iso(15),d=inTrip?+t.slice(8):1;
 const hd=heroD(),{name:city,w}=weatherFor(hd),left=Math.round((Date.parse(iso(hd))-Date.parse(t))/864e5);
 const fx=w?`<div class="hero-weather-fx fx-${kind(w.code).replace("partly","cloud")}" aria-hidden="true"></div>`:"";
 const dayItems=rows().filter(i=>i.d===hd).sort((a,b)=>hour(a.time)-hour(b.time));
 const dayIcons=[...new Set(dayItems.map(iconFor))];
 const heroIcons=dayIcons.length?`<div class="hero-icons${dayIcons.length>4?" tight":""}" aria-label="Plans for Jan ${hd}">${dayIcons.slice(0,5).map(n=>{const m=dayItems.find(i=>iconFor(i)===n);return `<button type="button" class="hi-btn" data-jump="${hd}" data-jkey="${esc(keyOf(m))}" aria-label="Open ${esc(m.title)}">${img(n,"hi")}</button>`}).join("")}${dayIcons.length>5?`<span class="more">+${dayIcons.length-5}</span>`:""}</div>`:"";
 const now=+new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Tokyo",hour:"2-digit",hourCycle:"h23"}).format(new Date());
 const mineNext=t>iso(15)?[]:rows().filter(i=>i.p===1&&(!inTrip||i.d>d||(i.d===d&&hour(i.time)>=now-2))).sort((a,c)=>a.d-c.d||hour(a.time)-hour(c.time)).slice(0,3);
 const f=FLIGHTS.find((x,k)=>Date.parse(DEPART[k])>Date.now());
 const map=(k,text,cls="mini-pill")=>`<a class="${cls}" href="${MAP+encodeURIComponent(BASES[k][2])}" target="_blank" rel="noopener">${img("icon-destination")}${text}</a>`;
 return `<div class="slides">
 <section class="slide">${img("hero-1-bg","layer base")}${fx}${img("hero-cat-left","layer cat-l")}${img("hero-cat-right","layer cat-r")}${left>0?`<span class="count">D-${left}</span>`:""}<div class="text"><h2>Japan Trip</h2><label class="datepill"><select id="heroDate" aria-label="Trip date">${Array.from({length:15},(_,x)=>`<option value="${x+1}" ${x+1===hd?"selected":""}>Jan ${x+1}</option>`).join("")}</select><span aria-hidden="true">▾</span></label><span class="pill">${city} ${w?`${wicon(w.code)} ${w.hi}°/${w.lo}° · ${kind(w.code)==="snow"?"Snow":"Rain"} ${w.rain??"–"}%`:"–°"}</span>${heroIcons}</div><div class="foot"><button class="mini-pill" data-pick="${hd}" data-see="1">${img("nav-calendar")}Agenda</button>${map(hd<9?0:1,"Maps")}</div></section>
 <section class="slide">${img("hero-2-bg","layer base")}${fx}${img("hero-2-plane","layer plane")}<div class="text"><small>Next flight · Cathay Pacific</small>${f?`<h2>${f[2]}</h2><b>${f[3]} ${f[5]} → ${f[6]} ${f[8]}</b><small>${f[1]}</small>`:"<h2>All flights done ✨</h2>"}</div><div class="foot">${map(0,"Osaka stay")}${map(1,"Tokyo stay")}</div></section></div>
 <div class="dots" aria-hidden="true"><i class="${slide?"":"on"}"></i><i class="${slide?"on":""}"></i></div>
 <div class="quick">${[['data-add="1"',"icon-destination","Add Spot"],['data-expense="1"',"nav-expense","Expenses"],['data-tab="docs"',"nav-docs","Documents"],['data-flights="1"',"icon-plane","Flights"]].map(([a,i,l],x)=>`<button ${a}><span class="tile c${x}">${img(i)}</span>${l}</button>`).join("")}</div>${money()}
 <div class="card"><div class="head"><h2>Your List</h2><button class="text" data-all="1">View all</button></div>${mineNext.map((i,x)=>`<button class="plain item" data-pick="${i.d}" data-see="1"><span class="tile c${x}">${img(iconFor(i))}</span><span class="grow"><b>${esc(i.title)}</b><small>${label(i.d)}</small></span>${CHEV}</button>`).join("")||"<p>All caught up ✨</p>"}</div>`;
},
agenda(){
 const seg=`<div class="toggle">${["day","month","year"].map(v=>`<button data-cv="${v}" aria-pressed="${cv===v&&!ideasOn}">${v[0].toUpperCase()+v.slice(1)}</button>`).join("")}</div>`;
 if(ideasOn)return seg+filter()+ideasView();
 if(cv==="day")return seg+dayView();
 if(cv==="year")return seg+filter()+`<div class="card">${yearView()}</div>`;
 let cells=WD.map(w=>`<small>${w}</small>`).join("")+"<span></span>".repeat(4);
 for(let d=1;d<=31;d++){
  const l=rows().filter(i=>i.d===d&&(!mine||i.p===1)),y=l.some(i=>i.p===1);
  cells+=`<button class="day ${region(d)} ${y?"yours":l.length?"soft":"none"}${past(d)}" data-day="${d}" aria-label="Jan ${d}, ${l.length} plans${y?", on your list":""}${past(d)?", passed":""}"><span class="num">${d}</span><span class="icons">${l.map(i=>`<span class="${i.p===1?"":"s"}">${img(iconFor(i))}</span>`).join("")}</span></button>`;
 }
 return `${seg}${filter()}<div class="card month"><h2>January 2027</h2>${legend}<div class="grid">${cells}</div></div><p class="mute">Pink outline: your list. Faded: passed.</p>${sync(istatus)}`;
},
flights(){
 return `<div class="warn">⏰ ${LEAVE}</div><p class="mute">Cathay Pacific, Economy Q, A330-300, 1P baggage. Times are local.</p><div class="cards">`+FLIGHTS.map(f=>`<article class="card"><p><b>${f[2]}</b>, ${f[1]} <span class="badge y">Confirmed</span></p><div class="route"><div><b>${f[3].slice(0,3)}</b>${f[5]}<p class="mute">${f[4]}, ${f[3].slice(4)}</p></div><span>${img("icon-plane")}<br><small>${f[9]}</small></span><div><b>${f[6].slice(0,3)}</b>${f[8]}<p class="mute">${f[7]}, ${f[6].slice(4)}</p></div></div><div class="tear">${f[0]}. <b>${f[10]}</b>${f[11]?`. Meal: ${f[11]}`:""}</div></article>`).join("")+"</div>";
},
saunas(){
 return ["Osaka","Tokyo"].map(c=>`<h2>${c}</h2><div class="cards">`+SAUNAS.filter(s=>s[1]===c).map(s=>`<article class="card ${tone(s[2])}">${badge(s[2])}${dest(s[0],"",s[8],s[1])}<p class="mute">${s[3]}</p><p><b>Hours:</b> ${s[4]}</p><p><b>Price:</b> ${s[6]}</p><p class="${s[2]&&s[5].startsWith("Strict")?"warn":""}"><b>Tattoos:</b> ${s[5]}</p><p>${s[7]}</p></article>`).join("")+"</div>").join("");
},
expenses(){
 const cats={};allExp().forEach(e=>{cats[e.cat]=(cats[e.cat]||0)+e.idr});
 return money()+`<div class="pair"><button class="dark" data-refresh>Refresh</button><button data-budget="1">Set Budget</button></div><p class="mute" role="status">${esc(status)}</p><div><button class="chip" data-cat="" aria-pressed="${!catFilter}">All</button>${Object.entries(cats).map(([c,v])=>`<button class="chip" data-cat="${esc(c)}" aria-pressed="${catFilter===c}">${esc(c)} ${rp(v)}</button>`).join("")}</div><h2>History</h2><input type="search" id="search" placeholder="Search expenses" aria-label="Search expenses" value="${esc(search)}"><div id="history">${history()}</div>`;
},
docs(){
 const list=(k)=>docs.filter(f=>f.section===k).map(f=>`<div class="item"><button class="plain grow" data-view="${f.id}"><b>${esc(f.label)}</b><small>${f.type==="application/pdf"?"PDF":"Photo"} · tap to view</small></button><button class="text" data-docdel="${f.id}">Delete</button></div>`).join("")||"<p class='mute'>Nothing added yet.</p>";
 return `<div class="warn">Stored privately on this device only. Keep backups in Photos/Files.</div>`+[["pass","Boarding Pass","icon-ticket"],["passport","Passport Info","icon-passport"],["voucher","Tickets & Vouchers","icon-voucher"]].map(([k,title,icon])=>`<div class="card"><h2>${img(icon)} ${title}</h2>${list(k)}${k==="voucher"?`<input id="label" placeholder="Label, e.g. USJ QR or eSIM QR" aria-label="Label for the next file">`:""}<label class="btn wide">+ Add photo or PDF<input class="file" type="file" accept="image/*,application/pdf" multiple data-section="${k}"></label></div>`).join("")+
 `<div class="card"><h2>${img("icon-stay")} Stays & Addresses</h2>${BASES.map(([c,when,a],x)=>`<div class="base"><b>${c} Base</b> <small>${when}</small><p>${a}</p><div class="pair"><button data-copy="${x}">${COPY}Copy</button><a class="btn" href="${MAP+encodeURIComponent(a)}" target="_blank" rel="noopener">Open in Google Maps</a></div></div>`).join("")}</div>`;
},
more(){
 const list=checklist();
 return `<div id="flights"><h2>Confirmed Flights</h2>${views.flights()}</div>
 <div class="card"><h2>Pre-Trip Checklist</h2>${list.every(i=>i.done)?"<p>All caught up ✨</p>":""}${list.map((i,x)=>`<div class="item"><button class="check grow" data-check="${x}" aria-pressed="${i.done}">${esc(i.t)}</button><button class="text" data-rm="${x}" aria-label="Remove ${esc(i.t)}">×</button></div>`).join("")}<button class="dark wide" data-newitem="1">+ Add</button></div>
 <details class="card" id="saunas" ${saunaOpen?"open":""}><summary><span class="tile c0">${img("icon-onsen")}</span><span class="grow"><b>Saunas & Onsen guide</b><small>SPAWORLD: no tattoos. Daikichi may refuse guests over 50.</small></span>${CHEV}</summary>${views.saunas()}</details>${settings()}`;
}
};
// Private vault: files stay in this browser's IndexedDB.
let docs=[],slide=0;
const DEPART=["2027-01-01T14:30+07:00","2027-01-02T01:50+08:00","2027-01-15T10:10+09:00","2027-01-15T19:05+08:00"];
const idb=(mode,run)=>new Promise((ok,no)=>{const open=indexedDB.open("jth-vault",1);open.onupgradeneeded=()=>open.result.createObjectStore("files",{keyPath:"id",autoIncrement:true});open.onerror=()=>no(open.error);open.onsuccess=()=>{const db=open.result,tx=db.transaction("files",mode),q=run(tx.objectStore("files"));tx.oncomplete=()=>{db.close();ok(q.result)};tx.onabort=tx.onerror=()=>{db.close();no(tx.error)}}});
const loadDocs=async()=>{try{docs=await idb("readonly",st=>st.getAll());if(tab==="docs")render()}catch{toast("This browser can’t open the document vault.")}};
async function addFiles(input){
 const label=$("#label")?.value.trim(),section=input.dataset.section,files=[...input.files];
 try{
  for(const [n,f] of files.entries()){
   const data=await f.arrayBuffer();
   await idb("readwrite",st=>st.add({section,label:section==="voucher"&&label?label+(files.length>1?` ${n+1}`:""):f.name,name:f.name,type:f.type,data}));
  }
  navigator.storage?.persist?.();toast("Saved on this device ✨");
 }catch{toast("Couldn’t save. Check your free storage.")}
 loadDocs();
}
const viewer=document.createElement("dialog");viewer.className="viewer";document.body.append(viewer);
let fileUrl="";
viewer.addEventListener("close",()=>{URL.revokeObjectURL(fileUrl);viewer.innerHTML=""});
function openDoc(f){
 fileUrl=URL.createObjectURL(new Blob([f.data],{type:f.type}));
 viewer.innerHTML=`<button class="x" data-close aria-label="Close">×</button>${f.type==="application/pdf"?`<div class="pdf"><p>${esc(f.label)}</p><a class="btn" href="${fileUrl}" target="_blank">Open PDF</a></div>`:`<div class="stage"><img src="${fileUrl}" alt="${esc(f.label)}" draggable="false"></div>`}`;
 viewer.showModal();
 const st=viewer.querySelector(".stage");if(!st)return;
 const pic=st.firstElementChild,pts=new Map();let z=1,x=0,y=0,last=0;
 const draw=()=>{if(z===1)x=y=0;pic.style.transform=`translate(${x}px,${y}px) scale(${z})`};
 st.onpointerdown=e=>{st.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);if(pts.size===1){if(e.timeStamp-last<300){z=z>1?1:2.5;draw()}last=e.timeStamp}};
 st.onpointermove=e=>{
  const old=pts.get(e.pointerId);if(!old)return;
  const gap=()=>{const[a,b]=[...pts.values()];return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)};
  const before=pts.size===2&&gap();pts.set(e.pointerId,e);
  if(before)z=Math.min(6,Math.max(1,z*gap()/before));
  else if(z>1){x+=e.clientX-old.clientX;y+=e.clientY-old.clientY}
  draw();
 };
 st.onpointerup=st.onpointercancel=e=>pts.delete(e.pointerId);
}
const fab=document.createElement("button");fab.className="fab";fab.innerHTML='<img src="images/icon-plus.svg" alt="">';fab.dataset.add="1";fab.setAttribute("aria-label","Add destination");document.body.append(fab);
const fabExpense=document.createElement("button");fabExpense.className="fab-expense";fabExpense.innerHTML='<img src="images/icon-plus.svg" alt="Add expense">';fabExpense.dataset.addexpense="1";document.body.append(fabExpense);
let heroDay=0;
const heroD=()=>heroDay||(today()>=iso(1)&&today()<=iso(15)?+today().slice(8):1);
// Blur first, so the arriving forecast is allowed to redraw the banner.
document.addEventListener("change",e=>{if(e.target.id==="heroDate"){heroDay=+e.target.value;e.target.blur();render()}});
const NAV=[["home","Home","nav-home"],["agenda","Agenda","nav-calendar"],["expenses","Expenses","nav-expense"],["docs","Documents","nav-docs"],["more","More","nav-more"]];
// Agenda background: Tokyo time of day, plus the selected day's weather.
function theme(){
 const [h,m]=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Tokyo",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date()).split(":").map(Number),t=h*60+m;
 const phase=t>=300&&t<480?"sunrise":t>=480&&t<990?"day":t>=990&&t<1140?"sunset":"night";
 const w=tab==="agenda"&&weatherFor(sel).w,c=document.body.classList;
 c.remove("wx-sun","wx-cloud","wx-rain","wx-snow","tod-sunrise","tod-day","tod-sunset","tod-night");
 if(tab==="agenda")c.add("tod-"+phase);
 if(w)c.add("wx-"+kind(w.code).replace("partly","cloud"));
}
setInterval(theme,60000);
const stars=document.createElement("div");stars.className="sky";stars.innerHTML="<i></i><i></i><i></i>";document.body.append(stars);
function render(){
 view.innerHTML=views[tab]();
 fab.hidden=tab!=="agenda";
 fabExpense.hidden=tab!=="expenses";
 theme();
 requestAnimationFrame(()=>setTimeout(()=>{
  const t=today(),d=t>=iso(1)&&t<=iso(15)?+t.slice(8):1;
  if(tab==="home")loadWeather(heroD());
  else if(tab==="agenda"&&cv==="day")loadWeather(sel);
 }));
 $("#nav").innerHTML=NAV.map(([t,l,i])=>`<button data-tab="${t}" aria-label="${l}" ${t===tab?'aria-current="page"':""}>${img(i)}<small>${l}</small></button>`).join("");
 const on=$(".pills [aria-current]");if(on)on.parentNode.scrollLeft=on.offsetLeft-on.parentNode.clientWidth/2;
 const sl=$(".slides");if(sl)sl.scrollLeft=slide*sl.clientWidth;
 const hl=$(".hls");if(hl)hl.scrollLeft=hlPos.i*hl.clientWidth;
}
function parseCSV(t){
 const rows=[[]];let v="",q=false;
 for(let i=0;i<t.length;i++){const c=t[i];
  if(q){if(c==='"'){if(t[i+1]==='"'){v+='"';i++}else q=false}else v+=c}
  else if(c==='"')q=true;
  else if(c===","){rows.at(-1).push(v);v=""}
  else if(c==="\n"){rows.at(-1).push(v);v="";rows.push([])}
  else if(c!=="\r")v+=c}
 rows.at(-1).push(v);return rows;
}
// Uses columns A–H only, so the summary block in J–L is ignored.
function toExpenses(text){
 const [head,...rows]=parseCSV(text),col=n=>head.findIndex(h=>h.trim()===n);
 if(head.slice(0,8).map(h=>h.trim().replace(/^\uFEFF/,"")).join()!=="timestamp,date,who,item,category,amount_jpy,amount_idr,notes")throw Error("Wrong tab");
 const num=s=>Number(String(s||"").replace(/[^0-9.-]/g,""))||0;
 return rows.map(r=>{const g=n=>r[col(n)]||"",jpy=num(g("amount_jpy"))||num(g("amount_idr"))/rates().jpy;return{date:g("date"),who:g("who"),item:g("item"),cat:g("category")||"Other",jpy,idr:num(g("amount_idr"))||jpy*rates().jpy,notes:g("notes")}}).filter(e=>e.item&&e.jpy);
}
function toItinerary(text){
 const [head,...rows]=parseCSV(text),H=head.map(h=>h.trim().replace(/^\uFEFF/,""));
 const out=rows.map(r=>{const g=n=>(r[H.indexOf(n)]||"").trim(),p=g("priority");return{d:Number((g("date").match(/^(?:2027-01-|0?1\/(?=\d\d?\/2027))(\d\d?)/)||[])[1]),city:g("city"),p:/your list/i.test(p)?1:/optional/i.test(p)?2:0,icon:g("icon"),time:g("time_slot"),title:g("title"),notes:g("transit_and_notes"),maps:g("maps_url"),src:g("source_url")}}).filter(i=>i.d&&i.title);
 if(!out.length)throw Error("No itinerary rows");
 return out;
}
// Show the saved copy first, then replace it with the live sheet if it loads.
async function load(key,url,parse,apply,say){
 let saved;
 try{saved=JSON.parse(localStorage.getItem(key));if(saved){apply(saved.data);say(`Saved copy from ${saved.at}.`);busy()||render()}}catch{}
 try{
  const r=await fetch(url,{cache:"no-store",signal:AbortSignal.timeout?.(10000)});if(!r.ok)throw Error();
  const data=parse(await r.text()),at=new Date().toLocaleString("en-GB",{dateStyle:"medium",timeStyle:"short"});
  apply(data);say(`Live, updated ${at}.`);
  try{localStorage.setItem(key,JSON.stringify({at,data}))}catch{}
 }catch{say("Couldn’t reach the sheet. Showing "+(saved?`the copy saved ${saved.at}.`:"the built-in copy from Dec 27."))}
 busy()||render();
}
const refresh=()=>{
 flush();loadIdeas();
 istatus=status="Refreshing…";busy()||render();
 load("jth-itinerary",ITINERARY_CSV_URL,toItinerary,d=>{itin=d;reconcileEdits(d);pending=pending.filter(p=>!d.some(i=>same(i,p)));write("jth-pending",pending)},t=>istatus=t);
 load("jth-expenses",EXPENSES_CSV_URL,toExpenses,d=>{expenses=d;reconcile()},t=>status=t);
};
const menu=document.createElement("dialog");document.body.append(menu);
const option=(u,t)=>u?`<a class="btn wide" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`:"";
document.addEventListener("click",e=>{
 if(e.target===sheet||e.target===menu){const r=e.target.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)e.target.close();return}
 if(e.target.closest("a.wide"))return menu.close();
 const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.maps){menu.innerHTML=`<div id="detail"></div><div class="top"><h3>${esc(d.name)}</h3><button data-close>Close</button></div>${option(d.maps,"Open in Google Maps")}${option(d.src,"Open website / source")}`;menu.showModal();addPhoto($("#detail"),{icon:"",title:d.name})}
 else if(d.tab){tab=d.tab;render();scrollTo(0,0)}
 else if(d.cleardate)b.previousElementSibling.value="";
 else if(d.tick||d.pedit||d.pdel){
  e.preventDefault();e.stopPropagation();
  const i=shown[d.tick||d.pedit||d.pdel];if(!i)return;
  if(d.pedit)editItem(i);
  else if(d.pdel){if(confirm(`Remove “${i.title}” from the trip?`))changeItem(i,null)}
  else{const k=keyOf(i);if(doneMap[k])delete doneMap[k];else doneMap[k]=1;write("jth-done",doneMap);render()}
 }
 else if(d.f){window.scrollTo(0,0);ideasOn=d.f==="ideas";mine=d.f==="mine";render()}
 else if(d.idone){const x=ideas.find(i=>i.id===d.idone);if(x)changeIdea("toggleIdea",{...x,done:!x.done});render()}
 else if(d.iedit)editIdea(d.iedit);
 else if(d.idel)removeIdea(d.idel);
 else if(d.day)openDay(+d.day);
 else if(d.cv){cv=d.cv;ideasOn=false;render()}
 else if(d.go){sel=+d.go;ideasOn=false;cv="day";tab="agenda";sheet.close();render();scrollTo(0,0)}
 else if(d.step){sel+=+d.step;render()}
 else if(d.add)openAdd();
 else if(d.addexpense)openSheet("Add expense",expenseForm());
 else if(d.del){pending.splice(+d.del,1);write("jth-pending",pending);render()}
 else if(d.jump){sel=+d.jump;tab="agenda";cv="day";ideasOn=mine=false;const target=rows().find(i=>keyOf(i)===d.jkey);if(target)opened.add(target.d+target.title);render();requestAnimationFrame(()=>{const el=[...document.querySelectorAll("details[data-key]")].find(x=>x.dataset.key===d.jkey);if(el){el.scrollIntoView({behavior:"smooth",block:"center"});el.classList.add("flash");setTimeout(()=>el.classList.remove("flash"),1100)}})}
 else if(d.pick){sel=+d.pick;if(d.see){tab="agenda";cv="day";ideasOn=false;scrollTo(0,0)}render()}
 else if(d.expense){tab="expenses";render();scrollTo(0,0)}
 else if(d.all){mine=true;ideasOn=false;tab="agenda";cv="month";render();scrollTo(0,0)}
 else if(d.tg){const a=number(draft.amount,draft.currency),item=draft.item.trim();if(!item||!a)toast("Add an item name and amount.");else{const text=`${item} ${a} ${draft.currency} ${category()}`.toLowerCase().replace(/ (jpy|idr|usd|hkd) /,m=>m.toUpperCase());navigator.clipboard.writeText(text).then(()=>toast("Copied: "+text),()=>toast(text))}}
 else if(d.xdel){pexp.splice(+d.xdel,1);save();render()}
 else if(d.clear){
  if(!navigator.onLine)return toast("Go online first, or the app can’t reload.");
  ["jth-itinerary","jth-expenses","jth-wx2","jth-photos"].forEach(k=>localStorage.removeItem(k));
  Promise.all([caches.keys().then(k=>Promise.all(k.map(n=>caches.delete(n)))),navigator.serviceWorker.getRegistration().then(r=>r?.unregister())]).finally(()=>location.reload());
 }
 else if(d.sauna){saunaOpen=true;tab="more";render();$("#saunas").scrollIntoView()}
 else if(d.budget){const v=Number((prompt("Trip budget in Rupiah",read("jth-budget",25e6))||"").replace(/\D/g,""));if(v){write("jth-budget",v);render()}}
 else if(d.copy)navigator.clipboard.writeText(BASES[d.copy][2]).then(()=>toast("Address copied ✨"),()=>toast("Couldn’t copy. Press and hold the address."));
 else if(d.check||d.rm||d.newitem){
  const l=checklist();
  if(d.check)l[d.check].done=!l[d.check].done;
  else if(d.rm)l.splice(+d.rm,1);
  else{const t=prompt("New checklist item")?.trim();if(t)l.push({t,done:false})}
  write("jth-check",l);render();
 }
 else if(d.flights){tab="more";render();$("#flights").scrollIntoView()}
 else if("cat" in d){catFilter=d.cat;render()}
 else if(d.view)openDoc(docs.find(f=>f.id===+d.view));
 else if(d.docdel){if(confirm("Delete this file from this phone?"))idb("readwrite",st=>st.delete(+d.docdel)).then(loadDocs)}
 else if("close" in d)b.closest("dialog").close();
 else if("stays" in d){sheet.close();openSheet("Where to stay",stays())}
 else if("refresh" in d)refresh();
});
const onField=e=>{
 const el=e.target;
 if(el.id==="search"){search=el.value;$("#history").innerHTML=history()}
 else if(el.form?.id==="exp"){draft[el.name]=el.value;$("#preview").textContent=preview();$("#custom").hidden=draft.category!=="+";$("#catname").textContent=draft.category==="+"?"Custom category":draft.category}
};
document.addEventListener("input",onField);
document.addEventListener("change",e=>{if(e.target.matches(".file"))addFiles(e.target)});
document.addEventListener("scroll",e=>{
 const el=e.target,hero=el.classList?.contains("slides");
 if(!hero&&!el.classList?.contains("hls"))return;
 const k=Math.round(el.scrollLeft/el.clientWidth);
 if(hero)slide=k;else hlPos.i=k;
 el.nextElementSibling?.querySelectorAll("i").forEach((x,n)=>x.classList.toggle("on",n===k));
},true);
document.addEventListener("change",e=>{
 onField(e);
 const k=e.target.dataset.cfg;if(!k)return;
 const v=Number(e.target.value.replace(k==="budget"?/\D/g:/,/g,k==="budget"?"":"."));
 if(!(v>0))return toast("Enter a number above zero.");
 if(k==="budget")write("jth-budget",v);else write("jth-fx",{...rates(),[k]:v});
 toast("Saved ✨");
});
document.addEventListener("toggle",e=>{
 const el=e.target,i=el.matches("details[data-n]")&&shown[el.dataset.n];
 if(el.id==="saunas")saunaOpen=el.open;
 if(el.id==="wxbar")wxOpen=el.open;
 if(!i)return;
 if(el.open){opened.add(i.d+i.title);}else opened.delete(i.d+i.title);
},true);
document.addEventListener("submit",e=>{
 e.preventDefault();
 const form=e.target;
 if(form.id==="exp")return addExpense();
 const f=Object.fromEntries(new FormData(form));
 if(form.id==="itin"){
  const old=editing,title=f.title.trim(),d=+f.date.slice(8);
  const v={d,city:f.city,p:f.priority==="YOUR LIST"?1:f.priority.includes("OPTIONAL")?2:0,icon:f.icon||old.icon,time:f.time_slot,title,notes:f.transit_and_notes,maps:f.maps_url||MAP+encodeURIComponent(title+" "+f.city.replace(" (Day Trip)","")),src:f.source_url};
  if(!f.date){
   changeIdea("addIdea",{id:newId(),title,city:v.city,icon:v.icon,transit_and_notes:v.notes,maps_url:f.maps_url,source_url:v.src,priority:f.priority,time_slot:v.time,done:false});
   sheet.close();changeItem(old,null,ideaQueue);return toast("Moved to Ideas ✨");
  }
  sel=d;sheet.close();changeItem(old,v);return toast("Saved ✓");
 }
 if(form.id==="idea"){
  const id=form.dataset.id,{date,...fields}=f;
  const x={...(ideas.find(i=>i.id===id)||{id,done:false}),...fields,title:f.title.trim()};
  if(!date){changeIdea("updateIdea",x);sheet.close();return render()}
  const {id:_,done,...rest}=x;
  schedule({...rest,date});
  return changeIdea("deleteIdea",x);
 }
 const {kind,date,...item}=f;
 // Time and priority are hidden under "Ideas", so their defaults are not the user's choice.
 const x={...item,...(kind==="Ideas"?{priority:"SUGGESTED",time_slot:""}:{}),title:item.title.trim()};
 if(date)return schedule({...x,date});
 changeIdea("addIdea",{...x,id:newId(),done:false});
 tab="agenda";ideasOn=true;sheet.close();render();toast("Saved to Ideas ✨");
});
let touch=null;
document.addEventListener("touchstart",e=>{const row=e.target.closest?.(".idea");touch=row&&{id:row.dataset.id,x:e.touches[0].clientX,y:e.touches[0].clientY}},{passive:true});
document.addEventListener("touchend",e=>{if(!touch)return;const dx=e.changedTouches[0].clientX-touch.x,dy=e.changedTouches[0].clientY-touch.y,id=touch.id;touch=null;if(dx<-70&&Math.abs(dx)>2*Math.abs(dy))removeIdea(id)});
addEventListener("online",()=>{flush().then(refresh)});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)refresh()});
let lockedAt=null;
function unlock(){
 if(lockedAt===null)return;
 const y=lockedAt;lockedAt=null;
 document.body.classList.remove("modal-open");document.body.style.top="";scrollTo(0,y);
}
for(const box of [sheet,menu,viewer]){
 const show=box.showModal.bind(box),close=box.close.bind(box);
 box.showModal=()=>{
  if(lockedAt===null){lockedAt=window.scrollY;document.body.style.top=`-${lockedAt}px`;document.body.classList.add("modal-open")}
  show();
 };
 // Unlock at once, so a following tab switch can set its own scroll position.
 box.close=()=>{close();if(!document.querySelector("dialog[open]"))unlock()};
 box.addEventListener("close",()=>{if(!document.querySelector("dialog[open]"))unlock()});
}
refresh();flush();loadDocs();
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js");