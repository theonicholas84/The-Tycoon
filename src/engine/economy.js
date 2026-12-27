import {districts,types,properties,wage} from '../data/catalog.js';
export const PLAYER='player';
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
export function random(s){s.rng=(Math.imul(s.rng,1664525)+1013904223)>>>0;return s.rng/4294967296}
const names=['Sinar','Maju','Sentosa','Jaya','Makmur','Nusantara'];
export const weekday=day=>['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'][(day-1)%7];
export function ownerName(s,id){return id===PLAYER?s.name:s.owners[id]?.name||'Pemilik tidak dikenal'}
export function businessOwnerName(s,b){return ownerName(s,b.ownerId)}
function event(s,text){s.events.unshift({day:s.day,text});s.events=s.events.slice(0,40)}
export function syncProperty(p){p.offer=p.listing;p.status=p.business?(p.business.owner===PLAYER?'player':'npc'):p.propertyOwner===PLAYER?'owned':p.listing==='sale'?'sale':p.listing==='rent'?'rent':'closed';return p}
function owner(s,id,name,cash=0){s.owners[id]={name,cash};return id}
export function createGame(name='Perusahaan Baru',mode='sandbox',seed=Date.now()>>>0){
 const s={version:2,seed,rng:seed,day:1,name,mode,cash:10000000,cashAtLastTick:10000000,pendingProfit:0,properties:[],owners:{},history:[],ledger:[],events:[],market:[1,1,1,1,1,1],districtMarket:[1,1,1,1,1],lastProfit:0,totalProfit:0,metrics:{opened:0,closed:0,rentReceived:0,rentPaid:0,wagesPaid:0,bought:0,built:0,unpaidNPC:0}};
 for(let d=0;d<5;d++){
  for(let j=0;j<3;j++)owner(s,`landlord-${d}-${j}`,`${['PT Griya','CV Cakra','Properti Bumi'][j]} ${districts[d].name}`,18000000);
  let statuses=['rent','rent','rent','rent','sale','sale','npc','npc','npc','npc','npc','npc'];
  for(let i=11;i>0;i--){let j=Math.floor(random(s)*(i+1));[statuses[i],statuses[j]]=[statuses[j],statuses[i]]}
  let land=false;
  for(let i=0;i<12;i++){
   let status=statuses[i],p={id:d*12+i,d,slot:i,kind:status==='rent'&&!s.properties.some(q=>q.d===d&&q.listing==='rent'&&q.kind===0)?0:i%3,listing:status==='sale'?'sale':status==='npc'&&i%4===0?'sale':'rent',propertyOwner:`landlord-${d}-${i%3}`,built:!(status==='sale'&&!land),traffic:.8+random(s)*.45,business:null};
   if(!p.built)land=true;
   if(status==='npc'){
    let t=districts[d].fav[i%6],id=owner(s,`merchant-${p.id}`,`CV ${names[i%6]} ${districts[d].name}`,0);
    p.business=makeBusiness(s,p,t,names[i%6]+' '+types[t].name,id,1,5000000+Math.floor(random(s)*6000000));
   }
   s.properties.push(syncProperty(p));
  }
 }
 return s;
}
export function rates(s,p){let d=districts[p.d],a=properties[p.kind],occupied=s.properties.filter(q=>q.d===p.d&&q.business).length/12;let f=clamp((.84+.18*(d.power-1)+.16*p.traffic+.14*(occupied-.5))*(s.districtMarket?.[p.d]||1),.72,1.45);return {rent:Math.round(a.rent*f/10000)*10000,buy:Math.round(a.buy*f*(p.built?1:.54)/10000)*10000,build:Math.round(a.buy*.43/10000)*10000,maintenance:Math.round(a.buy*(p.built?.0005:.00012))}}
export function supplier(s,t){return Math.round(types[t].cost*s.market[t])}
export function estimate(s,p,t,staff=1){let a=types[t],r=rates(s,p),stock=supplier(s,t)*a.initial,equipment=a.capital-a.initial*a.cost,hire=staff*250000,purchase=p.propertyOwner!==PLAYER&&p.listing==='sale'?r.buy:0,rent=p.propertyOwner===PLAYER||purchase?0:r.rent;return {equipment,stock,hire,purchase,rent,wages:staff*wage,total:equipment+stock+hire+purchase+rent}}
export function quote(p,t,staff=1,s){return s?estimate(s,p,t,staff).total:types[t].capital+staff*250000+(p.propertyOwner===PLAYER?0:p.offer==='sale'?properties[p.kind].buy:properties[p.kind].rent)}
export function record(s,amount,reason){s.cash+=amount;s.ledger.push({day:s.day,amount,reason});if(s.ledger.length>1000)s.ledger.shift()}
function ownerWallet(s,id,amount,reason){if(id===PLAYER)record(s,amount,reason);else s.owners[id].cash+=amount}
const balance=(s,b)=>b.owner===PLAYER?s.cash:b.cash;
function wallet(s,b,amount,reason){if(b.owner===PLAYER)record(s,amount,reason);else b.cash+=amount}
function makeBusiness(s,p,t,name,id,staff,cash=0){let a=types[t],own=p.propertyOwner===id;return {t,name,owner:id===PLAYER?PLAYER:'npc',ownerId:id,owned:own,price:a.price,stock:a.initial,inventory:a.initial*supplier(s,t),staff,reputation:50,quality:1,opened:s.day,last:{revenue:0,profit:0,sold:0,cost:0,expenses:0,spoil:0},history:[],cash,lossDays:0,rent:own?0:rates(s,p).rent,rentDue:s.day+30,wageDue:s.day+30,wageAccrued:0,repReason:'Usaha baru',repeat:0}}
export function buyProperty(s,id){let p=s.properties[id];if(!p||p.propertyOwner===PLAYER||p.listing!=='sale')return false;let cost=rates(s,p).buy;if(s.cash<cost)return false;record(s,-cost,'Beli properti '+id);ownerWallet(s,p.propertyOwner,cost,'Jual properti '+id);p.propertyOwner=PLAYER;p.listing='none';if(p.business){p.business.owned=p.business.ownerId===PLAYER;if(p.business.owned)p.business.rent=0}syncProperty(p);s.metrics.bought++;return true}
export function buildProperty(s,id){let p=s.properties[id];if(!p||p.propertyOwner!==PLAYER||p.built||p.business)return false;let cost=rates(s,p).build;if(s.cash<cost)return false;record(s,-cost,'Bangun properti '+id);p.built=true;p.listing='none';syncProperty(p);s.metrics.built++;return true}
export function offerRent(s,id,on=true){let p=s.properties[id];if(!p||p.propertyOwner!==PLAYER||!p.built||p.business)return false;p.listing=on?'rent':'none';syncProperty(p);return true}
function openFor(s,p,t,name,staff,actor=null){
 if(!p||p.business||!p.built||!types[t]||!Number.isInteger(staff)||staff<1||staff>8||typeof name!=='string'||!name.trim())return false;
 let id=actor?actor.ownerId:PLAYER,own=p.propertyOwner===id,canBuy=!actor&&p.listing==='sale'&&!own;
 if(!own&&p.listing!=='rent'&&!canBuy)return false;
 let r=rates(s,p),a=types[t],startup=a.capital-a.initial*a.cost+a.initial*supplier(s,t)+staff*250000,rent=own||canBuy?0:r.rent,investment=startup+rent+(canBuy?r.buy:0),reserve=actor?2000000:0;
 if((actor?balance(s,actor):s.cash)<investment+reserve)return false;
 if(canBuy&&!buyProperty(s,p.id))return false;
 if(actor)wallet(s,actor,-startup-rent-reserve,'Ekspansi '+name);else{record(s,-startup-rent,'Buka '+name);s.pendingProfit-=staff*250000;}
 if(rent){ownerWallet(s,p.propertyOwner,rent,'Sewa awal '+name);if(id===PLAYER)s.metrics.rentPaid+=rent;if(p.propertyOwner===PLAYER)s.metrics.rentReceived+=rent}
 p.business=makeBusiness(s,p,t,name.trim().slice(0,40),id,staff,reserve);p.business.rent=rent;syncProperty(p);s.metrics.opened++;return true;
}
export function openBusiness(s,id,t,name,staff=1){return openFor(s,s.properties[id],t,name,staff)}
export function restock(s,id,n){let b=s.properties[id]?.business;if(!b||!Number.isInteger(n)||n<1||n>10000||b.stock+n>100000)return false;let cost=supplier(s,b.t)*n;if(balance(s,b)<cost)return false;wallet(s,b,-cost,'Stok '+b.name);b.stock+=n;b.inventory+=cost;return true}
export function changeStaff(s,id,delta){let b=s.properties[id]?.business;if(!b||![-1,1].includes(delta)||b.staff+delta<0||b.staff+delta>8)return false;if(delta>0){if(balance(s,b)<250000)return false;wallet(s,b,-250000,'Rekrut '+b.name);if(b.owner===PLAYER)s.pendingProfit-=250000;}b.staff+=delta;return true}
function settleWages(s,b){if(!b.wageAccrued)return;let due=b.wageAccrued;wallet(s,b,-due,'Gaji '+b.name);if(b.owner===PLAYER)s.metrics.wagesPaid+=due;b.wageAccrued=0}
function liquidate(s,p,why){let b=p.business;if(!b)return;let proceeds=Math.floor(b.inventory*.5);wallet(s,b,proceeds,'Likuidasi stok '+b.name);if(b.owner===PLAYER){let unused=clamp(b.rentDue-s.day,0,30);if(why.includes('kontrak sewa tidak terbayar'))unused=0;s.pendingProfit-=b.inventory-proceeds+Math.ceil(b.rent*unused/30)}settleWages(s,b);if(b.owner!==PLAYER){if(b.cash<0)s.metrics.unpaidNPC+=-b.cash;else ownerWallet(s,b.ownerId,b.cash,'Sisa likuidasi');}p.business=null;if(p.propertyOwner!==PLAYER&&p.listing==='none')p.listing='rent';syncProperty(p);s.metrics.closed++;event(s,b.name+' '+why)}
export function closeBusiness(s,id){let p=s.properties[id];if(p?.business?.owner!==PLAYER)return false;liquidate(s,p,'ditutup.');return true}
export function demandFor(s,p,variation=1){let b=p.business;if(!b)return 0;let a=types[b.t],d=districts[p.d],peers=s.properties.filter(q=>q!==p&&q.d===p.d&&q.business?.t===b.t&&q.business.staff>0).length,weekend=(s.day-1)%7>=5;let pattern=b.t===2?(weekend?1.32:.95):b.t===4?(1+.3*Math.sin(s.day/12)):(weekend?(p.d===0||p.d===4?.69:p.d===1?1.32:1.12):1);let price=clamp(Math.pow(a.price/Math.max(1,b.price),1.55),.08,2);return Math.max(0,Math.floor((a.demand*d.traffic*p.traffic*d.power*pattern*variation*s.districtMarket[p.d]*price*(.63+b.reputation*.007)*b.quality/(1+.24*peers))+b.repeat*.35))}
export function capacity(p){let b=p.business;return b&&b.staff>0?Math.floor(types[b.t].capacity*properties[p.kind].mult*(1+(b.staff-1)*.65)):0}
function npcPlan(s,p){let b=p.business,a=types[b.t];if(b.staff===0&&b.cash>500000)changeStaff(s,p.id,1);let cap=capacity(p),target=Math.ceil(Math.min(cap,demandFor(s,p))*2.5);if(b.stock<target){let affordable=Math.floor(Math.max(0,b.cash-b.wageAccrued-250000)/supplier(s,b.t));let n=Math.min(affordable,Math.max(0,target-b.stock));if(n>0)restock(s,p.id,n)}if(s.day%7===0){let factor=b.last.sold>=cap*.9&&cap>0?1.03:b.last.sold<cap*.45?.97:1; b.price=clamp(Math.round(b.price*factor/500)*500,Math.ceil(supplier(s,b.t)*1.18/500)*500,Math.round(a.price*1.35));if(b.staff>1&&b.last.sold<cap*.45)changeStaff(s,p.id,-1);else if(b.cash>7000000&&b.staff<3&&demandFor(s,p)>cap*1.25&&b.last.profit>0)changeStaff(s,p.id,1)}}
function updateRep(b,a,demand,sold,cap){let reasons=[],delta=0;if(b.staff===0){delta=-.35;reasons.push('Tutup sementara')}else{if(b.price>a.price*1.18){delta-=.65;reasons.push('Harga di atas pasar')}else if(b.price<=a.price*1.04){delta+=.25;reasons.push('Harga wajar')}if(sold<Math.min(demand,cap)){delta-=.85;reasons.push('Stok tidak mencukupi')}else if(sold>0){delta+=.35;reasons.push('Stok tersedia')}if(demand>cap){delta-=.2;reasons.push('Antrean / kapasitas terbatas')}if(b.quality>=1.1){delta+=.35;reasons.push('Pelayanan baik')}else if(b.quality<.9){delta-=.45;reasons.push('Pelayanan kurang')}else if(sold>0){delta+=.12;reasons.push('Pelayanan standar')}}b.reputation=clamp(Math.round((b.reputation+delta)*100)/100,0,100);b.repReason=`${delta>=0?'+':''}${delta.toFixed(2)} · ${reasons.join('; ')||'Tidak ada perubahan'}`;b.repeat=Math.round((b.repeat*.75+sold*(b.reputation/100)*.25)*100)/100}
export function tick(s){
 s.day++;let before=s.cashAtLastTick,rentBefore=s.metrics.rentReceived,profit=0,revenue=0,cogs=0,expenses=0,rental=0,variation=.82+random(s)*.36;
 if((s.day-1)%7===0){s.market=s.market.map(v=>clamp(v+(random(s)-.5)*.14,.8,1.35));s.districtMarket=s.districtMarket.map(v=>clamp(v+(random(s)-.5)*.12,.78,1.24));event(s,'Harga pemasok dan permintaan distrik berubah.')}
 if(s.day%11===0){variation*=1.2;event(s,'Festival lokal: arus pelanggan meningkat.')}
 for(let p of s.properties){let m=rates(s,p).maintenance;ownerWallet(s,p.propertyOwner,-m,'Perawatan properti '+p.id);if(p.propertyOwner===PLAYER){profit-=m;expenses+=m}}
 // Snapshot customer demand before processing sales to avoid order-dependent closures.
 for(let p of s.properties)if(p.business?.owner==='npc')npcPlan(s,p);
 let daily=s.properties.map(p=>p.business?demandFor(s,p,variation*(.9+random(s)*.2)):0);
 for(let p of s.properties){let b=p.business;if(!b)continue;let a=types[b.t],cap=capacity(p),demand=daily[p.id],sold=Math.min(b.stock,cap,demand),cost=b.stock?Math.round(b.inventory*sold/b.stock):0;b.stock-=sold;b.inventory-=cost;let spoil=Math.floor(b.stock*a.decay),waste=b.stock?Math.round(b.inventory*spoil/b.stock):0;b.stock-=spoil;b.inventory-=waste;let rev=sold*b.price,op=b.staff>0?a.op:Math.round(a.op*.25),salary=b.staff*wage/30;b.wageAccrued+=salary;
  wallet(s,b,rev,'Penjualan '+b.name);wallet(s,b,-op,'Operasional '+b.name);
  let paidLease=b.rent>0&&p.propertyOwner!==b.ownerId,expense=op+salary+(paidLease?Math.floor(b.rent*(30-(b.rentDue-s.day))/30)-Math.floor(b.rent*(29-(b.rentDue-s.day))/30):0),net=rev-cost-waste-expense;
  if(s.day>=b.wageDue){settleWages(s,b);b.wageDue+=30}
  let defaulted=false;if(s.day>=b.rentDue){if(paidLease){if(balance(s,b)>=b.rent){wallet(s,b,-b.rent,'Sewa '+b.name);ownerWallet(s,p.propertyOwner,b.rent,'Sewa '+b.name);if(b.owner===PLAYER)s.metrics.rentPaid+=b.rent;if(p.propertyOwner===PLAYER)s.metrics.rentReceived+=b.rent}else defaulted=true}b.rentDue+=30}
  b.last={sold,revenue:rev,cost:cost+waste,expenses:Math.round(expense),profit:net,spoil};b.history.push({day:s.day,...b.last});if(b.history.length>90)b.history.shift();updateRep(b,a,demand,sold,cap);b.lossDays=net<0?b.lossDays+1:0;
  if(b.owner===PLAYER){profit+=net;revenue+=rev;cogs+=cost+waste;expenses+=Math.round(expense)}
  if(defaulted||balance(s,b)<0)liquidate(s,p,defaulted?'tutup: kontrak sewa tidak terbayar.':'tutup: kas habis.');
 }
 if(s.day%30===0){let p=s.properties.find(p=>p.propertyOwner!==PLAYER&&p.listing!=='sale'&&random(s)<.035);if(p){p.listing='sale';syncProperty(p);event(s,'Properti baru ditawarkan di '+districts[p.d].name)}}
 if(s.day%10===0){let candidates=s.properties.filter(p=>!p.business&&p.built&&p.listing==='rent');let actors=s.properties.filter(p=>p.business?.owner==='npc'&&p.business.cash>6500000&&p.business.last.profit>0);if(candidates.length&&actors.length&&random(s)<.9){let p=candidates[Math.floor(random(s)*candidates.length)],local=actors.filter(q=>q.d===p.d),q=(local.length?local:actors)[Math.floor(random(s)*(local.length||actors.length))],t=q.business.t;if(openFor(s,p,t,q.business.name+' Cabang',1,q.business))event(s,'NPC membuka cabang di '+districts[p.d].name)}}
 rental=s.metrics.rentReceived-rentBefore;let adjustments=s.pendingProfit;profit+=rental+adjustments;s.pendingProfit=0;
 s.lastProfit=Math.round(profit);s.totalProfit+=s.lastProfit;s.history.push({day:s.day,profit:s.lastProfit,revenue,cogs,expenses,rental,adjustments,flow:s.cash-before,cash:s.cash});s.cashAtLastTick=s.cash;if(s.history.length>365)s.history.shift();return s;
}
