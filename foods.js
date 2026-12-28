// Omtrentlige værdier: [navne adskilt af |, kcal pr. 100 g, protein pr. 100 g, gram pr. portion/stk, evt. gram pr. dl]
const FOODS=[
['rugbrødsmad|rugbrødsmadder|rugbrød|rugbrødsskive',215,6,50],['franskbrød|hvidt brød|toastbrød|toast',265,8.5,30],['bolle|boller|rundstykke|grovbolle',270,9,60],['knækbrød',350,10,12],['havregryn|havregrød',370,13,40,40],['mysli|müsli|granola',400,10,50,45],['cornflakes',375,7.5,30,12],
['leverpostej',250,11,30],['hamburgerryg|skinke|kogt skinke',110,19,20],['spegepølse|salami',430,18,15],['rullepølse',250,16,20],['pålægschokolade',540,7,10],['smør|smørbar',730,0.6,7],['smøreost|flødeost',250,6,20],['ost|skæreost|mellemlagret ost|danbo',340,25,20],['hytteost',90,12.5,100],['remoulade',350,1,15],['mayonnaise|mayo',700,1,15],
['æg|kogt æg|spejlæg|røræg',140,12.5,55],['makrel i tomat|makrel',200,13,60],['tun|tun i vand',110,25,75],['laks',210,20,125],['torsk',80,18,150],['rejer',75,17,60],['fiskefilet|fiskefileter',210,12,90],['fiskefrikadelle|fiskefrikadeller',160,11,75],
['kyllingebryst|kylling|kyllingefilet',145,30,150],['kyllingelår',210,24,150],['oksekød|hakket oksekød|oksefars',210,25,125],['bøf|oksebøf|steak',190,28,180],['frikadelle|frikadeller',220,16,70],['flæskesteg',290,24,120],['medister|medisterpølse',270,14,120],['pølse|pølser|wienerpølse',260,12,60],['bacon',400,25,20],['kødsovs|bolognese',120,9,200],['lasagne',150,8.5,350],['leverpostejsmad',228,8,80],
['kartofler|kartoffel|kogte kartofler',80,2,75],['pommes frites|pomfritter|fritter',290,3.5,150],['kartoffelmos',95,2,200],['ris|kogte ris',130,2.7,180],['pasta|spaghetti|kogt pasta|nudler',150,5.5,200],['bulgur|couscous|quinoa',120,4,180],['kikærter|bønner|kidneybønner',125,8,120],['linser',115,9,150],
['salat|grøn salat|blandet salat',20,1.2,80],['agurk',12,0.7,50],['tomat|tomater',18,0.9,80],['gulerod|gulerødder',38,0.8,80],['broccoli',33,3.5,100],['peberfrugt',28,1,100],['ærter',80,5.5,80],['majs',90,3,80],['avocado',180,2,100],['brun sovs|sovs|sauce',90,2,60],
['banan|bananer',90,1.1,110],['æble|æbler',52,0.3,140],['appelsin|appelsiner',47,0.9,150],['pære|pærer',55,0.4,140],['jordbær|blåbær|hindbær|bær',45,0.8,100],['vindruer|druer',70,0.6,100],['rosiner',310,3,25],
['skyr',62,11,200,103],['græsk yoghurt',120,6,150,103],['yoghurt|a38',60,4,200,103],['koldskål',85,3.5,250,103],['minimælk|skummetmælk|letmælk|mælk',42,3.5,200,103],['sødmælk',63,3.4,200,103],['kakaomælk|cocio',65,3.4,250,103],['fløde',350,2.2,50,100],
['proteinpulver|proteinshake|whey',390,78,30],['proteinbar',370,33,55],['mandler|nødder|cashewnødder|peanuts',610,20,25],['peanutbutter',620,25,20],['olivenolie|olie',880,0,10],['honning|syltetøj|marmelade',280,0.4,15],
['pizza',260,11,400],['burger|cheeseburger',250,13,220],['kebab|durum|dürüm|shawarma',215,11,400],['hotdog|fransk hotdog',250,9,150],['sushi',150,6,250],['wrap|tortilla',300,8,60],['suppe',50,3,300],['pandekage|pandekager',220,7,60],
['chokolade',540,7,25],['slik|vingummi|lakrids',345,4,50],['chips',530,6,50],['is|flødeis',210,3.5,75],['kage',380,5,80],['wienerbrød',420,5.5,80],['kiks|småkager',480,6,15],['popcorn',480,9,30],
['øl|pilsner',42,0.4,330,100],['vin|rødvin|hvidvin',80,0.1,150,100],['cola zero|pepsi max|light sodavand|vand|sort kaffe|kaffe|te',1,0.1,250,100],['cola|sodavand|faxe kondi',42,0,330,100],['juice|appelsinjuice|æblejuice',45,0.6,200,100],['caffe latte|latte|cappuccino',45,2.8,300,100]];
const NW={en:1,et:1,to:2,tre:3,fire:4,fem:5,seks:6,halv:.5,halvt:.5,halvanden:1.5};
function estimate(txt){
 const s=' '+txt.toLowerCase().replace(/(\d),(\d)/g,'$1.$2').replace(/\s+/g,' ')+' ',al=FOODS.flatMap(f=>f[0].split('|').map(n=>[n,f])).sort((a,b)=>b[0].length-a[0].length),used=Array(s.length).fill(0),hit=[];
 const L='a-zæøåéü';
 for(const[n,f]of al){const re=new RegExp('(?<!['+L+'])'+n+'(?!['+L+'])','g');let m;while(m=re.exec(s)){if(used.slice(m.index,m.index+n.length).some(Boolean))continue;used.fill(1,m.index,m.index+n.length);hit.push({i:m.index,j:m.index+n.length,n,f})}}
 hit.sort((a,b)=>a.i-b.i);if(!hit.length)return null;
 const AM=/(\d+\/\d+|\d+(?:\.\d+)?)\s*(kg|gram|gr|g|dl|cl|ml|liter|l|stk|stykker|skiver|skive|spsk|tsk|portioner|portion|glas|kop|håndfuld|håndfulde)?(?![a-zæøå])/g,WD=/(?<![a-zæøå])(en|et|to|tre|fire|fem|seks|halvanden|halvt|halv)(?![a-zæøå])\s*(skiver|skive|dl|spsk|tsk|glas|kop|portion|håndfuld)?/g;
 const amts=(a,b)=>{const t=s.slice(a,b),r=[];let m;AM.lastIndex=WD.lastIndex=0;while(m=AM.exec(t))r.push({v:m[1].includes('/')?m[1].split('/').reduce((x,y)=>x/y):+m[1],u:m[2]||'',p:m.index,e:m.index+m[0].length});while(m=WD.exec(t))r.push({v:NW[m[1]],u:m[2]||'',p:m.index,e:m.index+m[0].length});return r.sort((x,y)=>x.p-y.p).map(x=>({...x,tail:t.slice(x.e),head:t.slice(0,x.p)}))};
 const g=(a,f)=>{const u=a.u;if(/^(g|gr|gram)$/.test(u))return a.v;if(u=='kg')return a.v*1000;const d=f[4]||(/^(dl|cl|ml|l|liter|glas|kop)$/.test(u)?60:0);if(u=='dl')return a.v*d;if(u=='cl')return a.v*d/10;if(u=='ml')return a.v*d/100;if(u=='l'||u=='liter')return a.v*d*10;if(u=='glas'||u=='kop')return a.v*d*2;if(u=='spsk')return a.v*15;if(u=='tsk')return a.v*5;if(u.startsWith('håndfuld'))return a.v*30;return a.v*f[3]};
 const isG=a=>/^(g|gr|gram|kg)$/.test(a.u);let total=0;
 hit.forEach((h,k)=>{for(const a of amts(k?hit[k-1].j:0,h.i)){const back=k&&!hit[k-1].amt&&isG(a)&&/[,;.+]|\b(og|med)\b/.test(a.tail);if(back)hit[k-1].amt=a;else h.amt=a}});
 for(const a of amts(hit.at(-1).j,s.length)){const free=hit.filter(h=>!h.amt);if(isG(a)&&free.length>1&&free.length==hit.length)total=g(a);else if(!hit.at(-1).amt)hit.at(-1).amt=a}
 const it=hit.map(h=>({n:h.n,g:h.amt?g(h.amt,h.f):h.f[3],std:!h.amt,f:h.f}));
 if(total){const q=total/it.reduce((x,y)=>x+y.g,0);it.forEach(i=>{i.g*=q;i.std=false})}
 return it.map(i=>({n:i.n[0].toUpperCase()+i.n.slice(1),g:Math.round(i.g),k:Math.round(i.g*i.f[1]/100),p:Math.round(i.g*i.f[2]/10)/10,std:i.std}))}
if(typeof module!='undefined')module.exports={estimate};
