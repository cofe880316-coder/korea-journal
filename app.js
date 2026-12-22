document.addEventListener('click',e=>{const b=e.target.closest('[data-del],[data-sprm]');if(!b)return;if(b.dataset.arm){clearTimeout(b._t);return}e.stopImmediatePropagation();e.preventDefault();b.dataset.arm=1;b.classList.add('arm');b._o=b.textContent;b.textContent='確定刪除？';b._t=setTimeout(()=>{delete b.dataset.arm;b.classList.remove('arm');b.textContent=b._o},3000)},true);
const K='ktj1',$=s=>document.querySelector(s);
let S={done:{},off:{},note:{},rate:'',exp:[],list:null,diary:''};
try{Object.assign(S,JSON.parse(localStorage.getItem(K)))}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){alert('無法儲存')}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const D=[
['01.16 SAT','初見首爾・東大門購物','0600-0700 前往松山機場;0700-0920 報到、托運;0920-1250 飛往金浦機場;1250-1400 入境、領行李|김포국제공항;1400-1500 前往民宿放行李;1500-1510 前往餐廳;1510-1630 孔府中華料理;1630-1640 前往換錢所;1640-1700 Money Plant 換錢|머니플랜트 환전;1700-1730 前往東大門歷史文化公園站|동대문역사문화공원역;1730-2030 東大門商圈|동대문시장;2030-2130 前往弘大站回民宿|홍대입구역 1번 출구;2130- 就寢'],
['01.17 SUN','冬日浪漫郊區（包車）','0730-0900 前往景點;0900-1000 魚飛冰谷|어비계곡;1000-1030 前往景點;1030-1130 草莓農場;1130-1200 前往餐廳;1200-1330 春川炒雞|춘천 닭갈비;1330-1400 前往景點;1400-1500 南怡島|남이섬;1500-1600 前往景點;1600-1745 江村鐵道自行車|강촌레일파크;1745-1930 前往餐廳;1930-2100 百年百歲人蔘雞;2100-2130 返回民宿;2130- 就寢'],
['01.18 MON','市場美食尋寶（包車）','0800-0830 前往餐廳;0830-0930 佳梅谷手工包子|가메골손왕만두;0930-1130 南大門市場|남대문시장;1130-1200 前往餐廳;1200-1300 金家飯卷|김가네;1300-1430 廣藏市場|광장시장;1430-1500 前往景點;1500-1630 樂天超市|롯데마트;1630-1700 前往景點;1700-1830 望遠市場|망원시장;1830-1900 返回民宿放戰利品;1900-2030 保承會館弘大店|보승회관 홍대;2030-2300 弘大商圈;2300- 就寢'],
['01.19 TUE','首爾再見','0830-0930 前往兒童大公園站|어린이대공원역;0930-1200 兒童大公園|서울어린이대공원;1200-1300 前往餐廳;1300-1500 肉沙龍往十里店|고기싸롱 왕십리점;1500-1600 返回民宿領行李;1600-1700 前往金浦機場;1700-1900 報到、出境;1900-2045 前往松山機場;2045-2200 入境、領行李;2200-2300 返回溫暖的家']];
const W={1:{9:'鐵道園區有多條路線，請確認預約的是哪一站。冬季班次較少，日落約 17:30 後天色暗。'},0:{10:'週六營業時間待確認，部分店家可能傍晚打烊。'},2:{7:'分店與公休日待確認。'},3:{2:'302 公車路線與站牌待確認。',0:'行程未排退房，請確認退房時間與寄放行李。'}};
const todo=['住宿完整韓文地址、入住／退房時間','旅遊人數（房源上限 10 人）','需求提到租車，簡報為包車：是否有租車？','包車時數、費用、集合點（01.18 行程到晚上）','草莓園預約、鐵道自行車場次','各店家地址、營業時間、公休日','航班時刻與行李額度（以長榮訂位紀錄為準）','韓文店名（由我依中文比對，導航前請核對）'];
const DL='保暖衣物:發熱衣,羽絨外套,厚襪,保暖褲;冬季配件:防滑鞋,手套,圍巾,帽子,暖暖包,口罩;電子設備:手機,充電器,行動電源,轉接頭;個人用品:護照,盥洗用品,保養品,常備藥';
const DEF=new Set(DL.split(';').flatMap(s=>{const[c,t]=s.split(':');return t.split(',').map(x=>c+'|'+x)}));
if(!S.list)S.list=DL.split(';').flatMap(g=>{const[c,i]=g.split(':');return i.split(',').map(t=>({c,t,d:0}))});
if(!S.m2){S.m2=1;S.list=S.list.filter(x=>!(x.c=='電子設備'&&x.t=='相機'));if(!S.list.some(x=>x.c=='個人用品'&&x.t=='護照'))S.list.push({c:'個人用品',t:'護照',d:0})}
if(!S.m3){S.m3=1;const k=S.list.findIndex(x=>x.c=='個人用品'&&x.t=='護照');if(k>=0){const[p]=S.list.splice(k,1);S.list.splice(Math.max(0,S.list.findIndex(x=>x.c=='個人用品')),0,p)}}
if(!S.m1){S.m1=1;if(!S.list.some(x=>x.t=='口罩'))S.list.push({c:'冬季配件',t:'口罩',d:0})}
const nv=q=>`<a class="btn" target="_blank" rel="noopener" href="https://map.naver.com/p/search/${encodeURIComponent(q)}">NAVER 地圖</a>`;
const kst=()=>new Date(Date.now()+324e5).toISOString();
const today=()=>['16','17','18','19'].findIndex(d=>kst().startsWith('2027-01-'+d));
let page='home',day=Math.max(0,today()),wx='';
const ART=`<svg class="ph" viewBox="0 0 360 260" role="img" aria-label="下雪中的首爾塔" stroke="#3E3A39" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path class="sky" fill="#D4EAF4" stroke="none" d="M0 0h360v260H0z"/><g class="stars" fill="#FFF3C4" stroke="none"><circle cx="40" cy="30" r="2"/><circle cx="96" cy="70" r="1.6"/><circle cx="150" cy="24" r="2.2"/><circle cx="230" cy="56" r="1.8"/><circle cx="262" cy="22" r="2"/><circle cx="332" cy="96" r="1.6"/><circle cx="24" cy="110" r="1.6"/></g>
<circle class="sun" cx="304" cy="48" r="20" fill="#F6D27A"/><g class="moon"><circle cx="304" cy="48" r="20" fill="#FFF3C4"/><circle class="moonbite" cx="313" cy="42" r="17" stroke="none" fill="#3E4A6E"/></g><g class="bob" fill="#FFFCF6"><path d="M28 62q-2-15 16-14 5-15 24-8 14-4 17 11 13 1 11 11z"/></g>

<path fill="#A8D3E6" d="M-5 205L62 96l42 52 34-34 56 91zM196 205l62-112 44 56 28-30 40 86z"/><path fill="#FFFCF6" d="M62 96l-26 36 13-6 10 12 10-10 12 8 7-10zM258 93l-30 42 15-7 12 12 12-11 14 8 9-14zM330 119l-14 21 8-4 6 7 6-7 8 4z"/><path fill="#B9DAA5" d="M40 222Q180 60 320 222z"/>
<path fill="#FFFCF6" d="M171 146L176 92h8l5 54z"/><path fill="#F6D27A" d="M162 134h36v14h-36z"/>
<rect x="158" y="72" width="44" height="16" rx="8" fill="#F2A497"/><rect x="165" y="60" width="30" height="12" rx="6" fill="#FFFCF6"/><path d="M180 60V22M176 38h8"/>
<path stroke="#F6D27A" stroke-width="4" d="M168 80h2M178 80h2M188 80h2"/>
<path fill="#FFFCF6" d="M-5 212q95-16 190-4t185-6v60H-5z"/>
<g transform="translate(54 216) scale(1)"><path fill="#B9DAA5" d="M0-40L13-22H7L17-9H10L21 4H-21L-10-9H-17L-7-22H-13Z"/><path fill="#FFFCF6" stroke="none" d="M0-36L8-25Q0-28-8-25Z"/><path fill="#F2A497" d="M-3 4h6v8h-6z"/></g><g transform="translate(94 222) scale(0.7)"><path fill="#B9DAA5" d="M0-40L13-22H7L17-9H10L21 4H-21L-10-9H-17L-7-22H-13Z"/><path fill="#FFFCF6" stroke="none" d="M0-36L8-25Q0-28-8-25Z"/><path fill="#F2A497" d="M-3 4h6v8h-6z"/></g><g transform="translate(300 214) scale(0.8)"><path fill="#B9DAA5" d="M0-40L13-22H7L17-9H10L21 4H-21L-10-9H-17L-7-22H-13Z"/><path fill="#FFFCF6" stroke="none" d="M0-36L8-25Q0-28-8-25Z"/><path fill="#F2A497" d="M-3 4h6v8h-6z"/></g><g transform="translate(334 220) scale(1.1)"><path fill="#B9DAA5" d="M0-40L13-22H7L17-9H10L21 4H-21L-10-9H-17L-7-22H-13Z"/><path fill="#FFFCF6" stroke="none" d="M0-36L8-25Q0-28-8-25Z"/><path fill="#F2A497" d="M-3 4h6v8h-6z"/></g>
<g transform="translate(236 232)"><circle r="16" fill="#fff"/><circle cy="-23" r="12" fill="#fff"/><path fill="#F2A497" d="M-12-16h24v7h-24zM4-9h7v15H4zM-10-33q10-16 20 0z"/><path d="M-4-24h.1M4-24h.1"/></g>
<rect class="shade" width="360" height="260" stroke="none" fill="#1d2a4d"/><g class="glow" stroke="none"><ellipse cx="180" cy="80" rx="38" ry="16" fill="#F6D27A" opacity=".45"/><circle cx="168" cy="80" r="3" fill="#FFF6C8"/><circle cx="180" cy="80" r="3" fill="#FFF6C8"/><circle cx="192" cy="80" r="3" fill="#FFF6C8"/></g><g class="snow" style="animation-duration:11s" fill="#fff" stroke="none"><circle cx="52.2" cy="0" r="1.8"/><circle cx="135.2" cy="62" r="1.8"/><circle cx="218.2" cy="134" r="1.8"/><circle cx="301.2" cy="216" r="1.8"/><circle cx="24.19999999999999" cy="48" r="1.8"/><circle cx="107.19999999999999" cy="150" r="1.8"/><circle cx="190.20000000000005" cy="2" r="1.8"/><circle cx="273.20000000000005" cy="124" r="1.8"/><circle cx="356.20000000000005" cy="256" r="1.8"/><circle cx="79.20000000000005" cy="138" r="1.8"/><circle cx="162.20000000000005" cy="30" r="1.8"/><circle cx="245.20000000000005" cy="192" r="1.8"/><circle cx="328.20000000000005" cy="104" r="1.8"/><circle cx="51.200000000000045" cy="26" r="1.8"/><circle cx="134.20000000000005" cy="218" r="1.8"/><circle cx="217.20000000000005" cy="160" r="1.8"/><circle cx="300.20000000000005" cy="112" r="1.8"/><circle cx="23.200000000000045" cy="74" r="1.8"/><circle cx="52.2" cy="-260" r="1.8"/><circle cx="135.2" cy="-198" r="1.8"/><circle cx="218.2" cy="-126" r="1.8"/><circle cx="301.2" cy="-44" r="1.8"/><circle cx="24.19999999999999" cy="-212" r="1.8"/><circle cx="107.19999999999999" cy="-110" r="1.8"/><circle cx="190.20000000000005" cy="-258" r="1.8"/><circle cx="273.20000000000005" cy="-136" r="1.8"/><circle cx="356.20000000000005" cy="-4" r="1.8"/><circle cx="79.20000000000005" cy="-122" r="1.8"/><circle cx="162.20000000000005" cy="-230" r="1.8"/><circle cx="245.20000000000005" cy="-68" r="1.8"/><circle cx="328.20000000000005" cy="-156" r="1.8"/><circle cx="51.200000000000045" cy="-234" r="1.8"/><circle cx="134.20000000000005" cy="-42" r="1.8"/><circle cx="217.20000000000005" cy="-100" r="1.8"/><circle cx="300.20000000000005" cy="-148" r="1.8"/><circle cx="23.200000000000045" cy="-186" r="1.8"/></g><g class="snow" style="animation-duration:7s" fill="#fff" stroke="none"><circle cx="87" cy="0" r="3"/><circle cx="170" cy="62" r="3"/><circle cx="253" cy="134" r="3"/><circle cx="336" cy="216" r="3"/><circle cx="59" cy="48" r="3"/><circle cx="142" cy="150" r="3"/><circle cx="225" cy="2" r="3"/><circle cx="308" cy="124" r="3"/><circle cx="31" cy="256" r="3"/><circle cx="114" cy="138" r="3"/><circle cx="197" cy="30" r="3"/><circle cx="280" cy="192" r="3"/><circle cx="87" cy="-260" r="3"/><circle cx="170" cy="-198" r="3"/><circle cx="253" cy="-126" r="3"/><circle cx="336" cy="-44" r="3"/><circle cx="59" cy="-212" r="3"/><circle cx="142" cy="-110" r="3"/><circle cx="225" cy="-258" r="3"/><circle cx="308" cy="-136" r="3"/><circle cx="31" cy="-4" r="3"/><circle cx="114" cy="-122" r="3"/><circle cx="197" cy="-230" r="3"/><circle cx="280" cy="-68" r="3"/></g><g class="snow" style="animation-duration:5s" fill="#fff" stroke="none"><circle cx="121.80000000000001" cy="0" r="4.2"/><circle cx="204.8" cy="62" r="4.2"/><circle cx="287.8" cy="134" r="4.2"/><circle cx="10.800000000000011" cy="216" r="4.2"/><circle cx="93.80000000000001" cy="48" r="4.2"/><circle cx="121.80000000000001" cy="-260" r="4.2"/><circle cx="204.8" cy="-198" r="4.2"/><circle cx="287.8" cy="-126" r="4.2"/><circle cx="10.800000000000011" cy="-44" r="4.2"/><circle cx="93.80000000000001" cy="-212" r="4.2"/></g></svg>`;
const IC={home:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',day:'<path d="M4 6h16v15H4zM4 10h16M8 3v5M16 3v5"/>',list:'<path d="M4 4h16v16H4zM8 12l3 3 5-6"/>',tool:'<path d="M3 7h18v13H3zM3 7l12-4 2 4M15 13h3"/>',info:'<path d="M12 21s-6-5.2-6-10a6 6 0 0 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',sos:'<path d="M12 3l10 18H2zM12 10v5M12 18h.01"/>'};
const MUST=['0-10','1-1','1-3','1-6','1-8','2-2'];
function tags(t,id){return [['地鐵','green'],['公車','blue'],['專車','pink'],['BR1','blue']].filter(([k])=>t.includes(k)).map(([k,c])=>`<span class="tag ${c}">${k=='BR1'?'飛機':k}</span>`).join('')+(MUST.includes(id)?'<span class="tag yellow">★ 必去</span>':'')}
function cd(){const s=Math.max(0,Math.floor((Date.parse('2027-01-16T09:20:00+08:00')-Date.now())/1000));return [[s/86400,'天'],[s/3600%24,'時'],[s/60%60,'分'],[s%60,'秒']].map(([v,u])=>`<div><b>${String(Math.floor(v)).padStart(2,'0')}</b>${u}</div>`).join('')}
const flights=()=>[['去程','01.16（六）','pink','BR156','09:20','松山 TSA T1','12:50','金浦 GMP','2h30'],['回程','01.19（二）','blue','BR155','19:00','金浦 GMP','20:45','松山 TSA T1','2h45']].map(f=>`<div class="c ${f[2]}"><span class="tag ${f[2]}">${f[0]}</span> ${f[1]}・長榮 ${f[3]}<div class="fl"><div><b>${f[4]}</b>${f[5]}</div><div>✈<br><small>${f[8]}</small></div><div><b>${f[6]}</b>${f[7]}</div></div><div class="fl-in">${['手提 7 公斤','托運 23 公斤','提供餐點'].map(t=>`<span>${t}</span>`).join('')}</div></div>`).join('');
const P={
home(){const t=today(),after=kst().slice(0,10)>'2027-01-19';
return `<div class="c hero">${ART}<div class="in"><div class="ttl-row"><div><span class="tag yellow">OUR WINTER ESCAPE</span><h1>首爾冬日旅行</h1><small class="en">KOREA TRAVEL JOURNAL</small></div><div class="stamp" aria-hidden="true"><b>SEOUL</b><i>2027</i><small>WINTER</small></div></div>
<p class="when">2027.01.16 <small>SAT</small> <span>✈</span> 2027.01.19 <small>TUE</small></p><div class="tear"></div>
${after?'<h2>旅行回憶模式 ♡</h2>':t>=0?`<h2>今天是 DAY ${t+1}</h2>`:`<div class="cd" id="cd">${cd()}</div><small>距離 BR156 松山起飛（01/16 09:20）</small>`}</div></div><h3>✈ 航班資訊</h3>${flights()}`},
day(){const d=D[day],t=kst().slice(11,16).replace(':','');
return `<div class="days">${D.map((x,i)=>`<button class="${i==day?'on':''}" data-day="${i}">${x[0].slice(3,5)}<br>DAY ${i+1}</button>`).join('')}</div><div class="pop"><h2>${d[1]}</h2>${d[0]}・住宿：弘大民宿`+d[2].split(';').map((r,i)=>{const[a,ko]=r.split('|'),[tm,...x]=a.split(' '),[s,e]=tm.split('-'),id=day+'-'+i,f=v=>v.slice(0,2)+':'+v.slice(2);
return `<div class="it ${day==today()&&t>=s&&t<(e||'2400')?'now':''}"><div class="c">${tags(x.join(' '),id)}<small style="display:block">${f(s)}${e?'–'+f(e):' 起'}</small><div class="${S.off[id]?'off':''}"><label><input type="checkbox" data-done="${id}" ${S.done[id]?'checked':''}> ${x.join(' ')}</label></div>
${W[day]?.[i]?`<div class="warn">⚠ ${W[day][i]}</div>`:''}<details><summary>詳細</summary>${ko?`${ko}<br>${nv(ko)} <button data-copy="${ko}">複製韓文名</button><br>`:''}地址・營業時間：待確認<br><textarea data-note="${id}" placeholder="備註">${esc(S.note[id])}</textarea><button data-off="${id}">${S.off[id]?'恢復':'標記取消'}</button></details></div></div>`}).join('')+'</div>'},
stay(){return `<h3>住宿</h3><div class="c green"><h2>🏠 弘大民宿</h2>弘大入口站 1 號出口步行約 8 分<br>3 房・5 雙人床・2 衛浴・約 93 m²<br>洗衣、烘衣、免費寄放行李<br>⚠ 2 樓無電梯，22:00 後降低音量<br>地址與入退房時間：待確認</div>
<h3>待辦事項</h3><div class="c">${todo.map((t,i)=>`<div><label><input type="checkbox" data-td="${i}" ${S.td?.[i]?'checked':''}> ${t}</label></div>`).join('')}</div>`},
sos(){return `<div class="c pink sos"><h2>緊急電話</h2><a class="btn" href="tel:112">警察 112</a> <a class="btn" href="tel:119">急救 119</a> <a class="btn" href="tel:1330">旅遊諮詢 1330</a></div>`},
money(){const r=+S.rate,sum=w=>S.exp.filter(e=>e.w==w).reduce((a,e)=>a+e.a,0),a=sum('我'),b=sum('家人');
return `<h2>匯率與記帳</h2><div class="c">1 TWD = <input id="rate" type="number" value="${esc(S.rate)}" placeholder="你的換匯匯率"> KRW<br>金額 <input id="amt" type="number" placeholder="KRW"> <span id="tw"></span></div>
<div class="c"><input id="what" placeholder="項目"> <select id="who"><option>我</option><option>家人</option></select> <button data-act="exp">以上方金額記帳</button></div>
<div class="c b">總計 ₩${(a+b).toLocaleString()}${r?`（約 NT$${Math.round((a+b)/r)}）`:''}<br>均分：${a>=b?'家人應給我':'我應給家人'} ₩${Math.abs(a-b)/2}</div>${S.exp.map((e,i)=>`<p>${esc(e.t)}・${e.w}・₩${e.a} <button data-del="exp,${i}">刪</button></p>`).join('')}`},
list(){const L=S.list.map((x,i)=>({...x,i})).filter(x=>!/文件|確認/.test(x.c)),cats=[...new Set(L.map(x=>x.c))],n=L.filter(x=>x.d).length,tot=L.length,pc=tot?Math.round(n/tot*100):0,CC={保暖衣物:'#F9DAD3',冬季配件:'#D2E8F2',電子設備:'#F9E7B8',個人用品:'#DCEBD1'};
return `<h2>行李清單</h2><div class="c pk-top"><div class="pk-n"><b>${n}</b> / ${tot} 項已收好</div><div class="pk-bar" role="progressbar" aria-valuenow="${pc}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pc}%"></i></div><small>${n==tot&&tot?'全部收好了，可以出發！':'還剩 '+(tot-n)+' 項沒收'}</small></div>`+cats.map(c=>{const it=L.filter(x=>x.c==c),k=it.filter(x=>x.d).length;return `<div class="c pk"><div class="pk-h" style="background:${CC[c]||'#F2EEE7'}"><b>${esc(c)}</b><span>${k}/${it.length}</span></div>${it.map(x=>`<div class="pk-r${x.d?' ok':''}"><label><input type="checkbox" data-tick="${x.i}" ${x.d?'checked':''}><span>${esc(x.t)}</span></label>${DEF.has(x.c+'|'+x.t)?'':`<button data-del="list,${x.i}" aria-label="刪除 ${esc(x.t)}">×</button>`}</div>`).join('')}</div>`}).join('')+`<div class="c pk-add"><b>新增項目</b><select id="cat">${[...cats,'其他'].filter((v,i,a)=>a.indexOf(v)==i).map(c=>`<option>${esc(c)}</option>`).join('')}</select><div class="pk-in"><input id="item" placeholder="想帶的東西"><button data-act="item">新增</button></div></div>`},
tool(){return P.money()+`<h2>天氣</h2><div class="c"><button data-act="wx">查詢預報</button><div>${wx}</div><a class="btn" target="_blank" href="https://www.weather.go.kr">KMA 氣象廳（警報）</a></div>
<h2>旅行日記</h2><textarea id="diary" rows="6">${esc(S.diary)}</textarea>
<h2>備份</h2><button data-act="out">匯出</button> <input type="file" id="in" accept=".json">`}};
function draw(){const k=P[page]?page:'home',T={home:'首頁',day:'行程',info:'景點',lodge:'住宿',list:'清單',tool:'記帳'};
$('#m').innerHTML=`<header><h1>${T[k]}</h1><span>首爾時間 ${kst().slice(11,16)}</span></header>`+P[k]();
$('#n').innerHTML=Object.entries(T).map(([h,t])=>`<a class="${h==k?'on':''}" href="#${h}"><svg viewBox="0 0 24 24">${IC[h]}</svg>${t}</a>`).join('')}
setInterval(()=>{const e=$('#cd');if(e)e.innerHTML=cd()},1000);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();page=a.getAttribute('href').slice(1);draw();scrollTo(0,0)});
async function weather(){wx='載入中…';draw();try{const out=await Promise.all([['首爾',37.566,126.978],['加平',37.831,127.51],['春川',37.881,127.73]].map(async([n,a,o])=>{const res=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${a}&longitude=${o}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,snowfall_sum,sunset&timezone=Asia%2FSeoul&forecast_days=16`);if(!res.ok)throw 0;const d=(await res.json()).daily;const rows=d.time.map((t,i)=>t>='2027-01-16'&&t<='2027-01-19'?`${t.slice(5)}：${d.temperature_2m_min[i]}～${d.temperature_2m_max[i]}°C・降水 ${d.precipitation_probability_max[i]??'—'}%・雪 ${d.snowfall_sum[i]??'—'}cm・日落 ${d.sunset[i].slice(11)}`:'').filter(Boolean);return `<b>${n}</b><br>${rows.join('<br>')||'旅行日期尚未開放預報'}`}));wx=out.join('<br>')+`<br><small>Open-Meteo・查詢於 ${new Date().toLocaleString()}</small>`}catch(e){wx='載入失敗，請確認網路。'}draw()}
document.addEventListener('click',e=>{const d=e.target.closest('[data-day],[data-copy],[data-off],[data-del],[data-act]')?.dataset;if(!d)return;
if(d.day){day=+d.day;return draw()}if(d.copy)return navigator.clipboard.writeText(d.copy);
if(d.off)S.off[d.off]=!S.off[d.off];
if(d.del){const[k,i]=d.del.split(',');S[k].splice(i,1)}
if(d.act=='wx')return weather();
if(d.act=='exp'){const a=+$('#amt').value;if(!(a>0))return;S.exp.push({t:$('#what').value.trim(),a,n:$('#note').value.trim()})}
if(d.act=='item'){const t=$('#item').value.trim();if(!t)return;S.list.push({c:$('#cat').value.trim()||'其他',t,d:0})}
if(d.act=='out'){const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([JSON.stringify(S)]));l.download='korea-journal.json';return l.click()}
save();draw()});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;if(d.note){S.note[d.note]=t.value}else if(t.id=='diary')S.diary=t.value;else return;save()});
document.addEventListener('change',async e=>{const t=e.target,d=t.dataset;if(d.td)(S.td??={})[d.td]=t.checked;else if(d.done)S.done[d.done]=t.checked;else if(d.tick)S.list[d.tick].d=t.checked;else if(t.id=='in'){try{const j=JSON.parse(await t.files[0].text());if(!Array.isArray(j.list)||!Array.isArray(j.exp))throw 0;j.exp=j.exp.map(x=>({t:String(x.t),a:+x.a||0,w:x.w=='我'?'我':'家人'}));Object.assign(S,j)}catch(err){return alert('檔案格式不符')}}else return;save();draw()});
draw();
const ART_DAY=[
`<g>
<path fill="#FFFCF6" d="M20 42h80v56H20z"/><path fill="#F2A497" d="M14 42h92l-6 18H20z"/><path stroke-width="2" d="M36 42l-2 18M52 42v18M68 42v18M84 42l2 18" fill="none"/><path fill="#A8D3E6" d="M28 68h22v16H28z"/><path fill="#F6D27A" d="M64 70h26v28H64z"/><circle cx="85" cy="85" r="1.6" fill="#3E3A39" stroke="none"/>
<path fill="#A8D3E6" d="M118 24h104v74H118z"/><path fill="#B9DAA5" d="M112 24h116l-6 20H118z"/><path stroke-width="2" d="M138 24l-2 20M158 24v20M178 24v20M198 24v20M218 24l2 20" fill="none"/><path fill="#FFFCF6" d="M130 54h80v26h-80z"/><path fill="#F2A497" stroke-width="2.5" d="M170 74l-10-9q-5-7 3-9 5 0 7 5 2-5 7-5 8 2 3 9z"/>
<path fill="#F6D27A" d="M240 50h82v48h-82z"/><path fill="#A8D3E6" d="M234 50h94l-6 16h-82z"/><path stroke-width="2" d="M252 50l-2 16M268 50v16M284 50v16M300 50v16M316 50l2 16" fill="none"/><path fill="#FFFCF6" d="M250 74h20v24h-20zM284 74h28v16h-28z"/>
</g><path fill="#FFFCF6" d="M-4 98q70-8 140-2t140 0 70-4v32H-4z"/>
<g class="bob"><path fill="#F2A497" d="M98 74h28l3 34H95z"/><path fill="none" d="M105 74q0-12 7-12t7 12"/><path fill="#FFFCF6" d="M214 66h34l3 42h-40z"/><path fill="none" d="M224 66q0-14 10-14t10 14"/><path fill="#F6D27A" stroke-width="2.5" d="M231 92l-9-8q-4-6 3-8 4 0 6 4 2-4 6-4 7 2 3 8z"/></g>`,
`<path fill="#CFE6C0" stroke="none" d="M-4 86q50-34 110-8t120-14 118 22v40H-4z"/>
<g><path fill="#FFFCF6" fill-opacity=".75" d="M40 100V72q50-52 100 0v28z"/><path fill="none" stroke-width="2" d="M60 100V66M90 100V50M120 100V66"/><path fill="none" stroke-width="2" d="M44 82h92"/>
<path fill="#B9DAA5" stroke-width="2.5" d="M52 98q4-10 10 0zM100 98q4-10 10 0z"/><circle cx="60" cy="92" r="3.5" fill="#F2A497" stroke-width="2"/><circle cx="108" cy="92" r="3.5" fill="#F2A497" stroke-width="2"/></g>
<path fill="#FFFCF6" d="M-4 100q70-8 140-2t140 0 70-4v28H-4z"/>
<g class="bob"><path fill="#F2A497" d="M214 52q26-14 52 0 16 12 6 38-12 20-32 20t-32-20q-10-26 6-38z"/><path fill="#B9DAA5" d="M206 50l18 9 12-15 12 15 18-9-12 20h-36z"/><g fill="#F6D27A" stroke="none"><circle cx="226" cy="76" r="2.6"/><circle cx="244" cy="86" r="2.6"/><circle cx="258" cy="72" r="2.6"/><circle cx="234" cy="96" r="2.6"/><circle cx="252" cy="100" r="2.6"/><circle cx="222" cy="88" r="2.6"/></g></g>
<g><path fill="#F6D27A" d="M290 84h34l-4 24h-26z"/><path fill="none" d="M294 84q13-18 26 0"/><circle cx="302" cy="80" r="4.5" fill="#F2A497" stroke-width="2.5"/><circle cx="313" cy="78" r="4.5" fill="#F2A497" stroke-width="2.5"/></g>`,
`<g><path fill="#F2A497" d="M52 20h236l-12 28H64z"/><path stroke="#FFFCF6" stroke-width="5" fill="none" d="M80 20l-4 28M108 20l-2 28M136 20l-1 28M164 20v28M192 20l1 28M220 20l2 28M248 20l4 28M274 20l6 28"/><path fill="none" d="M52 20h236l-12 28H64z"/>
<path fill="none" d="M70 48v54M270 48v54"/></g>
<g class="bob"><path fill="none" stroke-width="2" d="M22 8v14M318 8v14"/><circle cx="22" cy="32" r="11" fill="#F2A497"/><circle cx="318" cy="32" r="11" fill="#F2A497"/><path stroke-width="2" fill="none" d="M18 22h8M18 42h8"/></g>
<path fill="#E8D3B5" d="M56 80h228v26H56z"/><path fill="#FFFCF6" d="M-4 104q70-6 140-2t140 0 70-4v24H-4z"/>
<g><path fill="#F2A497" d="M96 62h64q0 18-32 20-32-2-32-20z"/><path fill="#FFFCF6" d="M92 62h72"/><path fill="none" stroke-width="2.5" d="M116 58q-4-4 0-7t0-6M132 58q-4-4 0-7t0-6M148 58q-4-4 0-7t0-6" class="bob"/>
<circle cx="204" cy="72" r="13" fill="#fff"/><circle cx="204" cy="72" r="6.5" fill="#B9DAA5"/><circle cx="204" cy="72" r="2.4" fill="#F6D27A" stroke="none"/><circle cx="232" cy="76" r="9" fill="#F6D27A"/><path fill="none" stroke-width="2.5" d="M252 78l22-26M258 82l22-26"/></g>`,
`<g class="bob"><path fill="none" stroke-width="2" d="M0 14q85 20 170 4t170 8"/><path fill="#F2A497" stroke-width="2" d="M40 22l8 4-6 10zM90 28l8 2-4 11zM140 28l8-1-2 12zM200 26l8-2-1 11zM250 28l8 2-4 10zM300 26l8 3-6 10z"/></g>
<g><circle cx="220" cy="64" r="44" fill="#FFFCF6"/><path fill="none" stroke-width="2" d="M220 20v88M176 64h88M189 33l62 62M251 33l-62 62"/><circle cx="220" cy="64" r="6" fill="#F6D27A"/><path fill="none" d="M220 64l-26 44M220 64l26 44"/>
<g stroke-width="2.5"><circle cx="220" cy="20" r="6.5" fill="#F2A497"/><circle cx="264" cy="64" r="6.5" fill="#F6D27A"/><circle cx="220" cy="108" r="6.5" fill="#A8D3E6"/><circle cx="176" cy="64" r="6.5" fill="#B9DAA5"/><circle cx="251" cy="33" r="6.5" fill="#F6D27A"/><circle cx="189" cy="33" r="6.5" fill="#A8D3E6"/><circle cx="251" cy="95" r="6.5" fill="#B9DAA5"/><circle cx="189" cy="95" r="6.5" fill="#F2A497"/></g></g>
<g><path fill="#F6D27A" d="M40 94V70h72v24z"/><path fill="#F2A497" d="M32 70l44-30 44 30z"/><path stroke="#FFFCF6" stroke-width="4" fill="none" d="M76 40L52 70M76 40l-0 30M76 40l24 30"/><path fill="none" d="M32 70l44-30 44 30z"/><path fill="#FFFCF6" d="M52 78h8v16h-8zM72 78h8v16h-8zM92 78h8v16h-8z" stroke-width="2"/><path stroke-width="2" d="M76 40V30" fill="none"/><path fill="#F6D27A" stroke-width="2" d="M76 30l12 4-12 4z"/></g>
<path fill="#FFFCF6" d="M-4 100q70-8 140-2t140 0 70-4v28H-4z"/>
<g class="bob"><circle cx="300" cy="44" r="12" fill="#F2A497"/><path fill="none" stroke-width="2" d="M300 56q-5 12 2 24"/><circle cx="324" cy="62" r="9" fill="#F6D27A"/><path fill="none" stroke-width="2" d="M324 71q4 8-1 17"/></g>`];
const SKY=['#FBE0DA', '#DDEFF7', '#FDEFC8', '#D4EAF4'];
const banner=i=>`<svg class="banner" viewBox="0 0 340 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true" stroke="#3E3A39" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path fill="${SKY[i]}" stroke="none" d="M0 0h340v120H0z"/><g fill="#fff" stroke="none" class="snow"><circle cx="30" cy="18" r="2.4"/><circle cx="84" cy="30" r="1.8"/><circle cx="150" cy="14" r="2.2"/><circle cx="214" cy="26" r="1.8"/><circle cx="268" cy="12" r="2.4"/><circle cx="318" cy="30" r="1.8"/><circle cx="46" cy="50" r="1.6"/><circle cx="300" cy="56" r="1.6"/></g>${ART_DAY[i]}</svg>`;
const MODE={'0-0':'機場接送','0-2':'飛機','0-4':'機場接送','0-5':'步行','0-7':'步行','0-9':'地鐵','0-11':'地鐵','1-0':'包車','1-2':'包車','1-4':'包車','1-6':'包車','1-8':'包車','1-10':'包車','1-12':'步行','2-0':'包車','2-3':'包車','2-6':'包車','2-8':'包車','2-10':'包車','3-0':'地鐵','3-2':'302號公車','3-4':'地鐵','3-5':'機場接送','3-7':'飛機','3-9':'機場接送'};
const NOTES={'0-0':['T1'],'0-2':['T1'],'0-9':['1 號出口'],'0-11':['1 號出口'],'3-0':['1 號出口'],'3-4':['1 號出口'],'3-7':['T1'],'3-9':['T2']};
const MC={飛機:'blue',地鐵:'green',公車:'green','302號公車':'green',專車:'pink',機場接送:'pink',包車:'pink',步行:'yellow',待確認:'gray'};
const INFO={
'0-0':'機場接送前往松山機場第一航廈（T1）。請確認護照、機票與行李。',
'0-1':'長榮 BR156 於 09:20 起飛，請依航空公司通知的時間提前報到、托運行李。準備護照與登機資料。',
'0-2':'長榮航空・經濟艙・Airbus A321・機上餐點，從松山機場 T1 出發，飛行約 2 小時 30 分，12:50 抵達金浦國際機場（韓國時間比台灣快 1 小時）。',
'0-3':'預留 12:50–14:00 入境與領行李。入境表格要求請出發前至官方網站確認。',
'0-4':'機場接送到弘大民宿，先放行李。民宿提供免費行李寄放；二樓無電梯，搬運行李請留意。',
'0-5':'步行前往餐廳，約 10 分鐘的時段。',
'0-6':'午晚餐。地址與營業時間待確認。',
'0-7':'步行前往換錢所，約 10 分鐘的時段。',
'0-8':'旅費兌換。換匯需攜帶護照，匯率以現場為準，可在「工具」頁填入實際匯率。',
'0-9':'搭乘地鐵前往東大門歷史文化公園站，從 1 號出口出站。冬天地鐵站內外溫差大，請留意保暖。',
'0-10':'東大門購物時間 17:30–20:30。簡報原本列有玩具市場、NYUNYU、MIMI LINE 飾品與 Migliore，各店位置與營業時間待確認。週六人多，請留意隨身物品。',
'0-11':'搭乘地鐵回弘大，從弘大站 1 號出口出站，再回民宿。晚間 22:00 後請降低音量。',
'0-12':'就寢。民宿 22:00 後請降低音量。',
'1-0':'全天包車。時間為預估，以司機安排與交通狀況為準。郊區較冷，請穿防滑鞋、帶手套。',
'1-1':'冬季限定景點。路面可能結冰，請穿防滑鞋慢行。開放狀況請出發前確認。',
'1-2':'包車前往草莓農場。',
'1-3':'簡報安排草莓採摘體驗。需確認場次與預約。',
'1-4':'包車前往午餐餐廳。',
'1-5':'春川在地特色料理。地址與營業時間待確認。',
'1-6':'包車前往南怡島。前往方式與班次請確認。',
'1-7':'簡報稱為「浪漫冬日島嶼」。前往方式與班次請確認。',
'1-8':'包車前往江村鐵道自行車園區並報到。',
'1-9':'需預約場次，實際時間以預約為準。冬季日落早，傍晚天色變暗，請確認預約的是哪一站。',
'1-10':'包車前往晚餐餐廳。日落後山區道路可能結冰，請注意行車安全。',
'1-11':'簡報安排「百年百歲人蔘雞」，暖心滋補的晚餐。地址與營業時間待確認。',
'1-12':'步行返回弘大民宿。',
'1-13':'就寢。晚間 22:00 後請降低音量。',
'2-0':'包車前往早餐餐廳。全天包車，時間為預估，以司機安排與交通狀況為準。',
'2-1':'早餐。店家地址與營業時間待確認。',
'2-2':'傳統市集尋寶。營業時間與公休日待確認。',
'2-3':'包車前往午餐餐廳。',
'2-4':'午餐。店家地址與營業時間待確認。',
'2-5':'經典街頭小吃。人潮多，請留意隨身物品。',
'2-6':'包車前往樂天超市。',
'2-7':'簡報安排採買人氣伴手禮。分店與公休日待確認。',
'2-8':'包車前往望遠市場。',
'2-9':'探索在地日常的傳統市場。營業時間待確認。',
'2-10':'包車返回民宿，放置購物戰利品。',
'2-11':'簡報安排韓式暖胃料理。用餐前請確認牛肉及湯底成分。',
'2-12':'自由逛街購物時光。人潮多，請留意隨身物品。晚間 22:00 後回民宿請降低音量。',
'2-13':'就寢。晚間 22:00 後請降低音量。',
'3-0':'搭地鐵前往兒童大公園站，從 1 號出口出站。',
'3-1':'簡報安排悠閒漫步。冬天戶外較冷，請注意保暖。開放時間待確認。',
'3-2':'搭乘 302 號公車前往餐廳。路線與站牌待確認。',
'3-3':'簡報稱為「旅程最後一餐」。地址與營業時間待確認。用餐前請確認牛肉及湯底成分。',
'3-4':'搭地鐵返回民宿領取行李，從 1 號出口出站。行程未排退房，請確認退房時間。',
'3-5':'機場接送前往金浦機場。',
'3-6':'依航空公司通知報到、托運及出境。',
'3-7':'長榮 BR155 於 19:00 起飛，飛行約 2 小時 45 分，20:45 抵達松山機場（台灣時間）。',
'3-8':'松山機場入境、領行李。',
'3-9':'機場接送返家，從松山機場 T2 上車。'};
P.day=()=>{const d=D[day],now=kst().slice(11,16).replace(':',''),f=v=>v.slice(0,2)+':'+v.slice(2),min=v=>v.slice(0,2)*60+ +v.slice(2),md=i=>D[i][0].slice(0,5).replace('.','/'),rows=d[2].split(';').map((r,i)=>{const[a,ko]=r.split('|'),[tm,...x]=a.split(' '),[s,e]=tm.split('-');return{i,ko,s,e,t:x.join(' '),id:day+'-'+i}});
return `<div class="days">${D.map((x,i)=>`<button class="${i==day?'on':''}" data-day="${i}">DAY ${i+1}<small>${md(i)}</small></button>`).join('')}</div><div class="pop"><h2 class="dt">DAY ${day+1}・${md(day)}</h2><p class="sub">${d[1].replace('（包車）','')}${/（包車）/.test(d[1])?' <span class="tag pink">全天包車</span>':''}</p><div class="line">`+rows.map(r=>{const{i,ko,s,e,t,id}=r,mode=MODE[id],mv=!!mode,mins=e?min(e)-min(s):0,dur=/BR156/.test(t)?'2 小時 30 分':/BR155/.test(t)?'2 小時 45 分':mins?(mins>=60?Math.floor(mins/60)+' 小時 ':'')+(mins%60?mins%60+' 分':''):'';
return `<div data-at="2027-${d[0].slice(0,5).replace('.','-')}T${f(s)}:00${['0-0','0-1','0-2','3-8','3-9'].includes(id)?'+08:00':'+09:00'}" class="st ${mv?'move':''} ${day==today()&&now>=s&&now<(e||'2400')?'now':''}"><div class="tm">${f(s)}</div><input type="checkbox" aria-label="完成：${t}" data-done="${id}" ${S.done[id]?'checked':''}><details class="c"${spIdx(t,mode)>=0?` data-spot="${spIdx(t,mode)}"`:''}><summary><div class="ttl ${S.off[id]?'off':''}">${t}${spIdx(t,mode)>=0?' <span class="go" aria-hidden="true">↗</span>':''}</div><div class="tg">${mode&&!(mode==='包車'&&/（包車）/.test(d[1]))?`<span class="tag ${MC[mode]}">${mode==='待確認'?'交通方式待確認':mode}</span>`:''}${(NOTES[id]||[]).map(n=>`<span class="tag note">${n}</span>`).join('')}</div></summary><div class="more"><p>${INFO[id]||'詳細資訊待補充'}</p>${W[day]?.[i]?`<p class="warn">⚠ ${W[day][i]}</p>`:''}${ko?`<p>${ko} <button data-copy="${ko}">複製韓文名</button></p>${nv(ko).replace('NAVER 地圖','地圖與導航')}`:''}</div></details></div>`}).join('')+`</div>
<div class="c blue"><h2>注意事項</h2><ul>${[['護照隨身攜帶','郊區較冷，穿防滑鞋','晚間 22:00 後降低音量'],['確認草莓園與鐵道自行車場次','準備手套、暖暖包','確認包車時數與集合點'],['確認包車時數與集合點','用餐前確認牛肉及湯底成分','樂天超市分店待確認'],['確認退房時間與行李寄放','預留前往金浦機場時間','護照與行李再檢查一次']][day].map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`};
function keep(){try{localStorage.setItem(K,JSON.stringify(S));return true}catch(e){return false}}
document.addEventListener('change',e=>{const f=e.target.id=='pic'&&e.target.files[0];if(!f)return;const img=new Image(),url=URL.createObjectURL(f),at=day;img.onload=()=>{const k=Math.min(1,700/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);const list=((S.ph??={})[at]??=[]);list.push(c.toDataURL('image/jpeg',.7));if(!keep()){list.pop();alert('無法儲存照片：空間不足或此預覽不支援儲存')}draw()};img.onerror=()=>alert('無法讀取這張照片');img.src=url});
document.addEventListener('click',e=>{const n=e.target.dataset.rm;if(n===undefined||!true)return;S.ph[day].splice(+n,1);keep();draw()});
draw();

function phase(){const q=new URLSearchParams(location.search).get('t'),s=q&&/^\d{4}$/.test(q)?q.slice(0,2)+':'+q.slice(2):kst().slice(11,16),h=+s.slice(0,2)+ +s.slice(3)/60;return h<6.5||h>=18.5?'night':h<7.5||h>=17?'dusk':'day'}
const PH={day:'白天',dusk:'晨昏',night:'夜晚'};
function applyPhase(){const v=document.querySelector('svg.ph'),p=phase();if(v)v.setAttribute('class','ph ph-'+p);const l=document.querySelector('#phl');if(l)l.textContent=PH[p]}
const _draw=draw;draw=function(){_draw();applyPhase()};
setInterval(applyPhase,60000);
draw();
function nowMs(){const q=new URLSearchParams(location.search).get('n');return q&&/^\d{12}$/.test(q)?Date.parse(`${q.slice(0,4)}-${q.slice(4,6)}-${q.slice(6,8)}T${q.slice(8,10)}:${q.slice(10)}:00+09:00`):Date.now()}
function applyDue(){const t=nowMs();document.querySelectorAll('.st[data-at]').forEach(e=>e.classList.toggle('due',t>=Date.parse(e.dataset.at)))}
const _d2=draw;draw=function(){_d2();applyDue()};setInterval(applyDue,30000);applyDue();
const SPOTS=[{"d": 1, "n": "東大門商圈", "p": ["img/dongdaemun.jpg"], "k": "동대문시장", "i": "首爾具代表性的批發與時尚購物區，以服飾、飾品、雜貨為主，商場和攤位很多。", "t": "", "g": ["NYUNYU", "MIMI LINE", "Migliore"], "e": ["乙支餃子"], "u": "https://naver.me/FWTgxW0S"}, {"d": 1, "n": "孔府中華料理", "p": ["img/gongbu.jpg"], "k": "공부중화요리", "u": "https://naver.me/F4WZDQHC", "i": "融合韓式與中華料理特色，以濃郁炸醬麵、鮮香炒碼麵及酸甜糖醋肉聞名。", "t": "", "g": null, "e": ["韓式炸醬麵", "三鮮海鮮炒碼麵", "韓式糖醋肉"]}, {"d": 2, "n": "魚飛冰谷", "p": ["img/icevalley.jpg"], "k": "어비계곡", "i": "韓國冬季限定冰雪景點，壯觀冰柱與夢幻冰瀑交織，宛如童話般的冰雪世界。", "t": "", "u": "https://naver.me/FFq1drzD"}, {"d": 2, "n": "草莓農場", "p": ["img/strawberry.jpg"], "k": "", "i": "體驗親手採摘香甜多汁的韓國草莓，享受田園採果樂趣，每人可帶走一盒新鮮草莓。", "t": ""}, {"d": 2, "n": "春川炒雞", "p": ["img/dakgalbi.jpg"], "k": "춘천 닭갈비", "i": "以韓式辣醬醃製雞肉，搭配高麗菜、地瓜及年糕在鐵板上拌炒，香辣濃郁，餐後還可加入白飯製成美味炒飯。", "t": "可選擇不辣口味，適合孩童。"}, {"d": 2, "n": "南怡島", "p": ["img/nami.jpg"], "k": "남이섬", "i": "韓劇《冬季戀歌》經典拍攝地，以水杉林道、浪漫湖畔及四季自然美景聞名，冬季雪景更宛如童話世界。", "t": "", "u": "https://naver.me/5p0p36ez"}, {"d": 2, "n": "江村鐵道自行車", "p": ["img/railbike.jpg"], "k": "강촌레일파크", "i": "沿著廢棄鐵道騎乘自行車，穿越特色主題隧道，欣賞北漢江沿岸的山水風光，享受悠閒又有趣的鐵道之旅。", "t": "", "u": "https://naver.me/xEX4KPHt"}, {"d": 2, "n": "百年百歲人蔘雞", "p": ["img/samgyetang.jpg"], "k": "", "i": "以整隻嫩雞填入糯米、人蔘、紅棗及大蒜燉煮，湯頭清甜濃郁，雞肉鮮嫩，是冬季暖身的特色美食。", "t": "", "u": "https://naver.me/FP8EkCyX"}, {"d": 3, "n": "佳梅谷手工包子", "p": ["img/baozi.jpg"], "k": "가메골손왕만두", "i": "首爾南大門市場人氣老店，以現做現蒸的韓式手工包子聞名，外皮鬆軟、內餡飽滿，是逛市場必嚐的傳統小吃。", "t": "", "e": ["韓式泡菜大包子", "韓式手工刀削麵"], "u": "https://naver.me/5xgvXDS6"}, {"d": 3, "n": "南大門市場", "p": ["img/namdaemun.jpg"], "k": "남대문시장", "i": "韓國歷史悠久的大型傳統市場，匯集道地美食、平價服飾、生活雜貨及特色伴手禮，是首爾必逛的購物景點。", "t": "", "e": ["蔬菜冬粉糖餅"], "b": ["韓國童裝", "老爺爺草莓乾"], "u": "https://naver.me/Ix0j6H3A"}, {"d": 3, "n": "金家飯卷", "p": ["img/kimgane.jpg"], "k": "김가네", "i": "韓國連鎖平價餐廳，主打現做韓式飯捲、拉麵、蓋飯及各式韓式小吃，餐點選擇豐富。", "t": "", "u": "https://naver.me/5DZwmeEP"}, {"d": 3, "n": "廣藏市場", "p": ["img/gwangjang.jpg"], "k": "광장시장", "i": "首爾百年傳統市場，以韓國道地街頭小吃聞名，匯集各式美食、傳統服飾及特色商品，充滿濃厚的韓國庶民風情。", "t": "", "e": ["糯米麻花捲", "麻藥飯捲"], "b": ["韓國棉被"], "u": "https://naver.me/xwoHc0cg"}, {"d": 3, "n": "樂天超市", "p": ["img/lotte.jpg"], "k": "롯데마트", "i": "韓國大型連鎖超市，販售各式零食、泡麵、飲品、韓式調味料及生活用品，是採買韓國伴手禮的好去處。", "t": "", "u": "https://naver.me/GQGnAAtl"}, {"d": 3, "n": "望遠市場", "p": ["img/mangwon.jpg"], "k": "망원시장", "i": "首爾深受當地居民喜愛的傳統市場，聚集各式韓國特色小吃、熟食、水果及生活雜貨，充滿道地韓式生活氣息。", "t": "", "e": ["QS 韓式炸雞", "勳勳糖餅", "雨耳樂炸辣椒"], "u": "https://naver.me/FpwYOykt"}, {"d": 3, "n": "保承會館 弘大店", "p": ["img/bosung.jpg"], "k": "보승회관 홍대", "i": "韓國人氣連鎖湯飯專賣店，以豬肉湯飯、血腸湯飯及豬骨醒酒湯聞名，湯頭濃郁、份量十足，是冬季暖胃首選。", "t": "", "u": "https://naver.me/FfsTQqmH"}, {"d": 4, "n": "首爾兒童大公園", "p": ["img/childpark.jpg"], "k": "서울어린이대공원", "i": "首爾大型親子休閒公園，結合動物園、植物園、遊樂園及戶外遊憩空間，是適合全家大小同遊的景點。", "t": "部分遊樂設施需另外付費。", "u": "https://naver.me/xaTS7l22"}, {"d": 4, "n": "肉沙龍 往十里店", "p": ["img/yuksalon.jpg"], "k": "고기싸롱 왕십리점", "i": "韓國人氣炭火烤肉吃到飽，提供多種熟成豬肉、醃製肉品及自助吧，搭配韓式小菜，平價又豐盛。", "t": "", "u": "https://naver.me/5wrQcskw"}];
const SPA={'草莓採摘':'草莓農場','兒童大公園':'首爾兒童大公園','保承會館弘大店':'保承會館 弘大店','肉沙龍往十里店':'肉沙龍 往十里店'};
function spIdx(t,mode){if(mode&&mode!='飛機')return -1;const k=Object.keys(SPA).find(a=>t.includes(a));const n=k?SPA[k]:null;return SPOTS.findIndex(x=>n?x.n===n:t.includes(x.n))}
document.addEventListener('click',e=>{const sm=e.target.closest('details[data-spot] > summary');if(!sm)return;e.preventDefault();const x=sm.parentElement.dataset.spot;page='info';spotDay=0;draw();setTimeout(()=>{const el=document.getElementById('sp-'+x);if(el){el.scrollIntoView({block:'start'});el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),1800)}},30)});
let spotDay=0;
const gl=a=>a.length?`<ul class="gl-l">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`:'<p class="gl-w">待補</p>';
P.info=()=>`<div class="days five">${['全部','DAY 1','DAY 2','DAY 3','DAY 4'].map((t,i)=>`<button class="${i==spotDay?'on':''}" data-sd="${i}">${t}</button>`).join('')}</div>`+SPOTS.map((s,x)=>({...s,x})).filter(s=>!spotDay||s.d==spotDay).map(s=>`<div class="c spot" id="sp-${s.x}">${spPh(s.x,s.n)}<span class="tag blue">DAY ${s.d}</span><h2>${s.k||s.u?`<a class="sp-l" target="_blank" rel="noopener" href="${s.u||'https://map.naver.com/p/search/'+encodeURIComponent(s.k)}">${s.n} <span aria-hidden="true">↗</span></a>`:s.n}</h2>${s.k?`<small class="en">${s.k}</small>`:''}<p>${s.i}</p>${s.m||s.a?`<div class="sp-f">${s.m?`<div><small>用餐時間</small><b>${s.m}</b></div>`:''}${s.a?`<button data-copy="${esc(s.a)}" data-ok="已複製 ✓"><small>地址（點一下複製）</small><b>${esc(s.a)}</b></button>`:''}</div>`:''}${s.t?`<p class="tip">${s.t}</p>`:''}${s.g?`<h3 class="gl gl-g">必逛</h3>${gl(s.g)}`:''}${s.b?`<h3 class="gl gl-b">必買</h3>${gl(s.b)}`:''}${s.e?`<h3 class="gl gl-e">必吃</h3>${gl(s.e)}`:''}</div>`).join('');
const _tool=P.tool;P.tool=()=>_tool()+P.stay();
document.addEventListener('click',e=>{const b=e.target.closest('[data-sd]');if(!b)return;spotDay=+b.dataset.sd;draw()});
draw();
function phs(k){const v=S.sp&&S.sp[k];return(Array.isArray(v)?v:v?[v]:[]).filter(u=>String(u).startsWith('data:image/'))}
function spPh(x,n){const p=SPOTS[x].p;return p&&p.length?`<div class="lg-gal sp-gal">${p.map((u,i)=>`<div class="lg-s"><img src="${u}" alt="${esc(n)}" loading="lazy" decoding="async">${p.length>1?`<em class="cnt">${i+1}/${p.length}</em>`:''}</div>`).join('')}</div>`:''}
const LP=[['客廳',[1,2,3,4]],['廚房',[5,6,7]],['臥室 1',[8,9]],['臥室 2',[10,11]],['臥室 3',[12]],['浴室 1',[13,14]],['浴室 2',[15,16]],['洗脫烘',[17]]],pn=n=>String(n).padStart(2,'0'),LA=[];LP.forEach((c,ci)=>c[1].forEach((n,k)=>LA.push({n:n,c:ci,k:k,t:c[1].length})));
const lbIdx=ci=>LA.findIndex(x=>x.c==ci);
function lgGal(){return `<div class="lg-gal lg-ph">${LA.map((x,i)=>`<div class="lg-s" data-lb="${i}"><img src="img/lodge/${pn(x.n)}.jpg" alt="弘大民宿" ${i?'loading="lazy" ':''}decoding="async"></div>`).join('')}</div>`}
let LB=null;
function lbOpen(i){LB={i:i};let o=document.getElementById('lb');if(!o){o=document.createElement('div');o.id='lb';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');document.body.appendChild(o)}
o.innerHTML=`<div class="lb-top"><b id="lb-cap"></b><button class="lb-x" data-lbx aria-label="關閉">×</button></div><div class="lb-sc" id="lb-sc">${LA.map(x=>`<div class="lb-s"><img src="img/lodge/${pn(x.n)}.jpg" alt="${LP[x.c][0]}" loading="lazy" decoding="async"></div>`).join('')}</div><div class="lb-dots" id="lb-dots"></div><div class="lb-bar" id="lb-bar">${LP.map((x,k)=>`<button data-lbc="${k}">${x[0]}</button>`).join('')}</div><button class="lb-n lb-p" data-lbn="-1" aria-label="上一張">‹</button><button class="lb-n lb-nx" data-lbn="1" aria-label="下一張">›</button>`;
o.style.display='flex';document.body.style.overflow='hidden';const sc=o.querySelector('#lb-sc');sc.style.scrollBehavior='auto';sc.scrollLeft=sc.clientWidth*i;lbCap();sc.addEventListener('scroll',()=>{const n=Math.round(sc.scrollLeft/sc.clientWidth);if(n!=LB.i){LB.i=n;lbCap()}},{passive:true});setTimeout(()=>sc.style.scrollBehavior='',50)}
function lbCap(){const x=LA[LB.i];if(!x)return;document.getElementById('lb-cap').textContent=LP[x.c][0]+'　'+(x.k+1)+' / '+x.t;document.getElementById('lb-dots').innerHTML=x.t>1?LA.filter(y=>y.c==x.c).map(y=>`<i class="${y.k==x.k?'on':''}"></i>`).join('')+`<span>左右滑動看更多</span>`:'';document.querySelectorAll('#lb-bar button').forEach((b,k)=>{b.classList.toggle('on',k==x.c);if(k==x.c)b.scrollIntoView({inline:'center',block:'nearest'})})}
function lbGo(i){const sc=document.getElementById('lb-sc');sc.scrollTo({left:sc.clientWidth*Math.max(0,Math.min(LA.length-1,i)),behavior:'smooth'})}
function lbClose(){const o=document.getElementById('lb');if(o)o.style.display='none';document.body.style.overflow='';LB=null}
document.addEventListener('click',e=>{const t=e.target.closest('[data-lb],[data-lbx],[data-lbn],[data-lbc]');if(!t)return;if(t.dataset.lbx!==undefined)return lbClose();if(t.dataset.lbn)return lbGo(LB.i+ +t.dataset.lbn);if(t.dataset.lbc!==undefined)return lbGo(lbIdx(+t.dataset.lbc));lbOpen(+t.dataset.lb)});
document.addEventListener('keydown',e=>{if(!LB)return;if(e.key=='Escape')lbClose();if(e.key=='ArrowRight')lbGo(LB.i+1);if(e.key=='ArrowLeft')lbGo(LB.i-1)});
function rsz(f){return new Promise(r=>{const img=new Image(),url=URL.createObjectURL(f);img.onload=()=>{const k=Math.min(1,800/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*k;c.height=img.height*k;c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);r(c.toDataURL('image/jpeg',.72))};img.onerror=()=>r(null);img.src=url})}
const _stay=P.stay;
IC.lodge='<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>';
const LODGE_ADDR='';
const EQI={kit:'<path d="M5 3v7a2 2 0 0 0 2 2v9M9 3v7M7 3v7M17 3c-2 2-2 6 0 8v10"/>',wash:'<rect x="4" y="3" width="16" height="18" rx="3"/><circle cx="12" cy="13" r="4.5"/><path d="M8 6.5h1M11 6.5h1"/>',dry:'<rect x="4" y="3" width="16" height="18" rx="3"/><circle cx="12" cy="13" r="4.5"/><path d="M10 13c1-1.5 3 1.5 4 0"/>',ac:'<rect x="3" y="5" width="18" height="7" rx="2"/><path d="M7 16c0 2-1 3-1 4M12 16c0 2-1 3-1 4M17 16c0 2-1 3-1 4"/>',wifi:'<path d="M3 9a14 14 0 0 1 18 0M6 12.5a9.5 9.5 0 0 1 12 0M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19" r="1"/>',proj:'<rect x="2" y="9" width="14" height="8" rx="2"/><circle cx="9" cy="13" r="2.5"/><path d="M19 7v10M22 8v8"/>',bag:'<rect x="6" y="7" width="12" height="14" rx="2"/><path d="M9 7V4h6v3M9 11v6M15 11v6"/>',dish:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M4 8h16M8 5.5h1"/><circle cx="12" cy="15" r="3"/>',robot:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v2"/>',desk:'<rect x="3" y="8" width="18" height="3" rx="1"/><path d="M5 11v9M19 11v9M9 8V4h6v4"/>',baby:'<circle cx="12" cy="7" r="3.5"/><path d="M5 21v-3a7 7 0 0 1 14 0v3z"/>'};
const EQ=[['kit','廚房'],['wash','洗衣機'],['dry','烘衣機'],['ac','冷氣'],['wifi','Wi-Fi'],['proj','投影機與銀幕'],['bag','免費寄放行李'],['dish','洗碗機'],['robot','掃地機器人'],['desk','工作空間'],['baby','嬰兒浴盆・高腳椅']];
for(const k in EQI)EQI[k]=`<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#3E3A39" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${EQI[k]}</svg>`;
document.addEventListener('click',e=>{const b=e.target.closest('button.addr');if(!b)return;const t=b.firstChild.textContent;navigator.clipboard.writeText(b.dataset.copy).then(()=>{b.firstChild.textContent=b.dataset.ok;setTimeout(()=>b.firstChild.textContent=t,1500)})});
const BEDS=[['第一間四人房','4 人',[['弘典','雅萍'],['美眞','崧瑋']]],['第二間四人房','4 人',[['思遑','欣淇'],['月珍','翔廷']]],['雙人房','2 人',[['浚達','育驊']]]];
const BC=['#F9DAD3','#D2E8F2','#DCEBD1','#F9E7B8','#E9E2F5'];
function bedMap(){let n=0;return BEDS.map(([r,c,bs])=>`<div class="rm"><div class="rm-h"><b>${r}</b><span>${c}</span></div><div class="rm-b${bs.length==1?' one':''}">${bs.map(p=>{const col=BC[n++%5];return `<div class="bed" style="--bc:${col}"><div class="pil">${p.map(x=>`<span>${x}</span>`).join('')}</div><div class="blk"></div></div>`}).join('')}</div><i class="door"></i></div>`).join('')}
P.lodge=()=>`<div class="c lg-hero">${lgGal()}<div class="lg-body"><h2 style="margin-top:0">弘大民宿</h2><p class="lg-name">Hongdae Guesthouse</p>
<div class="lg-stats"><div style="background:#F9DAD3"><b>3</b>臥室</div><div style="background:#D2E8F2"><b>5</b>雙人床</div><div style="background:#DCEBD1"><b>2</b>衛浴</div><div style="background:#F9E7B8"><b>10</b>人上限</div></div>
<div class="lg-stay"><div><small>入住</small><b>01.16</b><em>SAT</em><small>16:00 後</small></div><i>3 晚</i><div><small>退房</small><b>01.19</b><em>TUE</em><small>11:00 前</small></div></div>
<a class="btn bl" target="_blank" rel="noopener" href="https://www.airbnb.com.tw/rooms/1459096610852071795">查看 Airbnb 房源 ↗</a></div></div>
<div class="c"><h2>床位安排</h2><div class="rooms">${bedMap()}</div></div>
<div class="c"><h2>設備</h2><div class="lg-eq">${EQ.map(([i,t])=>`<div>${EQI[i]}<span>${t}</span></div>`).join('')}</div></div>
<div class="c"><h2>交通</h2><p class="lg">弘大入口站 1 號出口，步行約 8 分鐘，路面平坦。</p><a class="btn" target="_blank" rel="noopener" href="https://naver.me/FnsQZYix">地圖與導航</a></div>
<div class="c blue"><h2>入住提醒</h2><ul class="lg-rules"><li>二樓無電梯，需爬 10 階樓梯</li><li>室內與樓梯間禁菸</li><li>避免氣味強烈的烹調</li><li>22:00 後請降低音量</li><li>無停車位，附近有收費室外停車場</li><li>入口處有監視器</li></ul></div>`;
P.stay=()=>'<h3>待辦事項</h3>'+_stay().split('<h3>待辦事項</h3>')[1]+P.sos();
/* ===== 工具頁：匯率、記帳、即時天氣 ===== */
const WS='stroke="#3E3A39" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
const CL='<path d="M14 38h21a8 8 0 0 0 1-15.9A11 11 0 0 0 15.5 24 7.5 7.5 0 0 0 14 38z" fill="#fff"/>';
const CLG='<path d="M14 38h21a8 8 0 0 0 1-15.9A11 11 0 0 0 15.5 24 7.5 7.5 0 0 0 14 38z" fill="#DDD8D0"/>';
const WI={
sun:'<circle cx="24" cy="24" r="9" fill="#F6D27A"/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.5 10.5l4 4M33.5 33.5l4 4M10.5 37.5l4-4M33.5 14.5l4-4" fill="none"/>',
moon:'<path d="M30 8a15 15 0 1 0 10 25A13 13 0 0 1 30 8z" fill="#F6D27A"/>',
part:'<circle cx="31" cy="15" r="7" fill="#F6D27A"/><path d="M31 3v3M43 15h-3M40 6l-2 2M22 6l2 2" fill="none"/>'+CL.replace('M14 38','M10 40').replace('21a8','21a8'),
cloud:CL,over:CLG,
fog:'<path d="M8 16h32M12 24h28M8 32h32M14 40h24" fill="none"/>',
rain:CL.replace(/M14 38h21/,'M14 32h21').replace('0 0 0 1-15.9A11 11 0 0 0 15.5 24 7.5 7.5 0 0 0 14 38z','0 0 0 1-15.9A11 11 0 0 0 15.5 18 7.5 7.5 0 0 0 14 32z')+'<path d="M17 38l-2 6M25 38l-2 6M33 38l-2 6" fill="none" stroke="#6DB3D6"/>',
snow:CL.replace(/M14 38h21/,'M14 32h21').replace('0 0 0 1-15.9A11 11 0 0 0 15.5 24 7.5 7.5 0 0 0 14 38z','0 0 0 1-15.9A11 11 0 0 0 15.5 18 7.5 7.5 0 0 0 14 32z')+'<g fill="#fff" stroke-width="2"><circle cx="17" cy="40" r="2.2"/><circle cx="25" cy="44" r="2.2"/><circle cx="33" cy="40" r="2.2"/></g>',
storm:CLG.replace(/M14 38h21/,'M14 32h21').replace('0 0 0 1-15.9A11 11 0 0 0 15.5 24 7.5 7.5 0 0 0 14 38z','0 0 0 1-15.9A11 11 0 0 0 15.5 18 7.5 7.5 0 0 0 14 32z')+'<path d="M26 30l-6 9h5l-3 8 8-11h-5z" fill="#F6D27A"/>'};
const wico=(k,s=48)=>`<svg viewBox="0 0 48 48" width="${s}" height="${s}" ${WS} aria-hidden="true">${WI[k]}</svg>`;
function wc(c,day=1){if(c==0)return[day?'sun':'moon','晴'];if(c<=2)return[day?'part':'cloud','多雲'];if(c==3)return['over','陰'];if(c<=48)return['fog','霧'];if(c<=57)return['rain','毛毛雨'];if(c<=67)return['rain','下雨'];if(c<=77||c==85||c==86)return['snow','下雪'];if(c<=82)return['rain','陣雨'];return['storm','雷雨']}
const CITY={首爾:[37.566,126.978],春川:[37.881,127.73],加平:[37.831,127.51]};
let WX={city:'首爾',busy:false,err:''},FX={busy:false,err:''};
S.wxc=S.wxc||{};
async function loadWx(force){if(WX.busy)return;const c=WX.city,o=S.wxc[c];if(!force&&(o&&Date.now()-o.t<6e5||Date.now()-(WX.f||0)<6e4))return;WX.busy=true;WX.err='';draw();try{const[a,b]=CITY[c],r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${a}&longitude=${b}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day&hourly=temperature_2m,weather_code,is_day&forecast_hours=24&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,snowfall_sum,sunset&timezone=Asia%2FSeoul&forecast_days=16`);if(!r.ok)throw 0;S.wxc[c]={t:Date.now(),d:await r.json()};save()}catch(e){WX.err='目前無法更新天氣。請確認網路；若是在聊天預覽視窗，請改用瀏覽器開啟檔案。';WX.f=Date.now()}WX.busy=false;draw()}
async function loadFx(force){if(FX.busy)return;if(!force&&(S.fx&&Date.now()-S.fx.t<216e5||Date.now()-(FX.f||0)<6e4))return;FX.busy=true;FX.err='';draw();try{let k=0,src='';try{const r=await fetch('https://open.er-api.com/v6/latest/TWD');if(r.ok){const j=await r.json();k=j.rates&&j.rates.KRW;src='ExchangeRate-API'}}catch(e){}if(!(k>0)){const r=await fetch('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/twd.json');if(!r.ok)throw 0;const j=await r.json();k=j.twd&&j.twd.krw;src='Currency API（每日更新）'}if(!(k>0))throw 0;S.fx={r:k,t:Date.now(),s:src};save()}catch(e){FX.err='目前無法更新匯率。請確認網路；若是在聊天預覽視窗，請改用瀏覽器開啟檔案。';FX.f=Date.now()}FX.busy=false;draw()}
const rate=()=>S.fx?S.fx.r:0;
const fmt=n=>Math.round(n).toLocaleString();
const hm=t=>{const d=new Date(t);return `${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`};
function fxCard(){const r=rate(),live=true;return `<div class="c fx"><div class="fx-top"><span class="tag yellow">${live?'即時匯率':'自訂匯率'}</span><button class="fx-rf" data-fxr aria-label="更新匯率">${FX.busy?'更新中…':'↻ 更新'}</button></div>
${r?`<div class="fx-r">1 TWD <i>≈</i> <b>₩${r.toFixed(2)}</b></div><small class="mu">${live&&S.fx?`更新於 ${hm(S.fx.t)}・${S.fx.s||'ExchangeRate-API'}`:''}${FX.err?`<br>${FX.err}`:''}</small>`:`<div class="fx-r">尚未取得匯率</div><small class="mu">${FX.busy?'載入中…':(FX.err||'連上網路後會自動更新')}</small>`}
<div class="fx-in"><label><span>NT$</span><input id="twd" type="number" inputmode="decimal" placeholder="台幣"></label><i>⇄</i><label><span>₩</span><input id="krw" type="number" inputmode="numeric" placeholder="韓元"></label></div>
<div class="fx-q">${[1000,5000,10000,50000].map(v=>`<button data-q="${v}">₩${fmt(v)}<small>${r?'≈ NT$'+fmt(v/r):'—'}</small></button>`).join('')}</div>
</div>`}
function expCard(){const r=rate(),t=S.exp.reduce((a,e)=>a+e.a,0);return `<div class="c ex"><div class="ex-t"><small>目前總花費</small><b>₩${fmt(t)}</b>${r?`<em>≈ NT$${fmt(t/r)}</em>`:''}</div>
<div class="ex-f"><input id="what" placeholder="花在哪裡？例如：咖啡"><div class="ex-r"><input id="amt" type="number" inputmode="numeric" placeholder="金額 ₩"><button data-act="exp">記一筆</button></div><input id="note" placeholder="備註（選填）"></div>
${S.exp.length?`<div class="ex-l">${S.exp.map((e,i)=>`<div class="ex-i"><div><b>${esc(e.t||'未命名')}</b><small>${e.n?esc(e.n):''}${e.n&&r?'・':''}${r?`≈ NT$${fmt(e.a/r)}`:''}</small></div><span>₩${fmt(e.a)}</span><button class="xd" data-del="exp,${i}" aria-label="刪除">×</button></div>`).join('')}</div>`:'<p class="mu ex-e">還沒有紀錄</p>'}</div>`}
function wxCard(){const o=S.wxc[WX.city],chips=`<div class="wx-c">${Object.keys(CITY).map(c=>`<button class="${c==WX.city?'on':''}" data-wc="${c}">${c}</button>`).join('')}</div>`;
if(!o)return `<div class="c wx">${chips}<p class="mu">${WX.busy?'載入天氣中…':(WX.err||'連上網路後會自動載入')}</p></div>`;
const d=o.d,cu=d.current,[ik,lb]=wc(cu.weather_code,cu.is_day),dl=d.daily,tip=cu.apparent_temperature<=-8?'體感非常冷：羽絨外套、發熱衣、手套帽子都帶上，暖暖包記得貼。':cu.apparent_temperature<=0?'體感在冰點以下：外套要擋風，手套與圍巾別忘了。':cu.apparent_temperature<=8?'有點涼，穿件厚外套就夠。':'天氣不算冷，洋蔥式穿搭就好。';
const hr=d.hourly.time.map((t,i)=>{const[k]=wc(d.hourly.weather_code[i],d.hourly.is_day[i]);return `<div><small>${t.slice(11,13)}時</small>${wico(k,30)}<b>${Math.round(d.hourly.temperature_2m[i])}°</b></div>`}).join('');
const trip=dl.time.map((t,i)=>t>='2027-01-16'&&t<='2027-01-19'?i:-1).filter(i=>i>=0),wd='日一二三四五六';
return `<div class="c wx ${cu.is_day?'dy':'ng'}">${chips}<div class="wx-n"><div class="wx-i">${wico(ik,84)}</div><div><b class="wx-t">${Math.round(cu.temperature_2m)}°</b><span class="wx-l">${lb}</span></div></div>
<div class="wx-m"><span>體感 ${Math.round(cu.apparent_temperature)}°</span><span>今日 ${Math.round(dl.temperature_2m_min[0])}～${Math.round(dl.temperature_2m_max[0])}°</span><span>濕度 ${cu.relative_humidity_2m}%</span><span>風 ${Math.round(cu.wind_speed_10m)} km/h</span><span>日落 ${dl.sunset[0].slice(11)}</span></div><p class="wx-tip">${tip}</p></div>
<div class="c"><b>接下來 24 小時</b><div class="wx-h">${hr}</div></div>
<div class="c"><b>旅行期間預報</b>${trip.length?`<div class="wx-d">${trip.map(i=>{const[k,l]=wc(dl.weather_code[i]),t=dl.time[i];return `<div><small>${t.slice(5).replace('-','/')}（${wd[new Date(t).getUTCDay()]}）</small>${wico(k,40)}<span>${l}</span><b>${Math.round(dl.temperature_2m_min[i])}～${Math.round(dl.temperature_2m_max[i])}°</b><small>降水 ${dl.precipitation_probability_max[i]??'—'}%</small></div>`}).join('')}</div>`:'<p class="mu">旅行日期（01.16–01.19）的預報會在出發前 16 天開放，約 2027.01.01 起。</p>'}</div>
<div class="mu wx-s"><span>Open-Meteo・更新於 ${hm(o.t)}${WX.err?`・${WX.err}`:''}</span><span><button class="fx-rf" data-wr>${WX.busy?'更新中…':'↻ 更新'}</button><button class="fx-rf" onclick="window.open(\'https://www.weather.go.kr\',\'_blank\',\'noopener\')">KMA 氣象廳（警報）</button></span></div>`}
P.tool=()=>`<h2>匯率換算</h2>${fxCard()}<h2>消費紀錄</h2>${expCard()}`;
const _dr=draw;draw=function(){_dr();if(page=='tool')loadFx()};
document.addEventListener('click',e=>{const t=e.target.closest('[data-q],[data-fxr],[data-wc],[data-wr]');if(!t)return;const d=t.dataset;if(d.q!==undefined){const r=rate(),k=$('#krw');k.value=d.q;$('#twd').value=r?(d.q/r).toFixed(1):''}if(d.fxr!==undefined)loadFx(true);if(d.wc){WX.city=d.wc;WX.err='';draw()}if(d.wr!==undefined)loadWx(true)});
document.addEventListener('input',e=>{const t=e.target,r=rate();if(t.id=='twd'&&r)$('#krw').value=t.value?Math.round(t.value*r):'';if(t.id=='krw'&&r)$('#twd').value=t.value?(t.value/r).toFixed(1):'';if(t.id=='rate'){S.rate=t.value;save()}});
document.addEventListener('change',e=>{if(e.target.id=='rate')draw()});
draw();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
