// Øvelser, alternativer og tegninger.
// s skulder, h hofte, w hånd, a ankel, hd hoved, k_ knæ: [start, slut]. v:1 set forfra, v:2 set ovenfra.
// k: kg = samlet vægt, db = kg pr. håndvægt, assist = hjælpevægt, sec = sekunder, bw = kropsvægt.
const P={
baenk:{m:['chest','tri','sho'],k:'kg',big:1,l:'Bryst og triceps',n:'Bænkpres',s:[128,142],h:[190,142],hd:[104,138],w:[[130,78],[140,124]],a:[235,208],g:'bench',d:'plate',
 t:['Saml skulderbladene, og sæt fødderne fast i gulvet.','Sænk stangen roligt til midt på brystet.','Pres op, til armene er næsten strakte.'],f:'Albuerne peger lige ud til siden. Hold dem ca. 45-70° fra kroppen. Brug sikkerhedsstop eller en makker.',q:'barbell bench press form'},
skraa:{m:['chest','sho','tri'],k:'db',big:1,l:'Øvre bryst og skuldre',n:'Skrå håndvægtpres',s:[134,124],h:[185,160],hd:[116,110],w:[[138,60],[152,104]],a:[235,208],g:'incl',d:'db',
 t:['Indstil ryglænet til ca. 30°.','Sænk håndvægtene til siden af brystet.','Pres op og let sammen over brystet.'],f:'Ryglænet står for stejlt, så skuldrene tager arbejdet.',q:'incline dumbbell press form'},
lat:{m:['lat','bi'],k:'kg',big:1,l:'Ryg og biceps',n:'Lat pulldown',v:1,sy:100,hy:160,w:[[50,44],[46,100]],k_:[24,174],a:[24,208],g:'pull',d:'bar',
 t:['Tag fat lidt bredere end skuldrene, og lås lårene under puden.','Træk stangen til øverst på brystet med albuerne nedad.','Slip roligt op, til armene er strakte.'],f:'Du svinger bagud med kroppen. Tag mindre vægt på.',q:'lat pulldown form'},
pull:{m:['lat','bi'],k:'assist',big:1,l:'Ryg og biceps',n:'Assisterede pull-ups',v:1,sy:[104,60],hy:[166,122],w:[46,44],pull:1,g:'chin',d:'pad',
 t:['Vælg hjælpevægt, og stil knæene på puden.','Træk dig op, til hagen er over grebet.','Sænk dig langsomt til strakte arme.'],f:'Husk, at mere vægt på maskinen giver mere hjælp, ikke mere modstand.',q:'assisted pull up machine form'},
skulder:{m:['sho','tri'],k:'db',big:1,l:'Skuldre og triceps',n:'Skulderpres',v:1,sy:104,hy:162,w:[[44,82],[26,42]],k_:[26,174],a:[26,208],g:'chair',d:'db',
 t:['Sid med ryggen mod puden og håndvægtene ved ørerne.','Pres op, til armene er næsten strakte.','Sænk roligt til ørehøjde.'],f:'Du svajer i lænden. Spænd maven, og tag mindre vægt.',q:'seated dumbbell shoulder press form'},
pec:{m:['sho'],k:'kg',l:'Bagside af skuldre',n:'Reverse pec deck',v:2,sy:130,w:[[14,68],[84,122]],pol:1,g:'top',d:'hnd',
 t:['Sid med brystet mod puden og armene frem i skulderhøjde.','Før armene ud og bagud med let bøjede albuer.','Hold et øjeblik, og gå roligt tilbage.'],f:'Du trækker skuldrene op mod ørerne. Hold dem nede.',q:'reverse pec deck form'},
side:{m:['sho'],k:'db',l:'Skuldre',n:'Sidehævninger',v:1,sy:50,hy:112,w:[[26,114],[84,56]],pol:1,k_:[13,160],a:[14,208],d:'db',
 t:['Stå med håndvægtene ned langs siden.','Løft ud til siden, til hænderne er i skulderhøjde.','Sænk langsomt på 2-3 sek.'],f:'Du bruger kropssving. Vælg en vægt, du kan styre.',q:'dumbbell lateral raise form'},
tri:{m:['tri'],k:'kg',l:'Triceps',n:'Triceps pushdown',s:[142,54],h:[134,115],hd:[148,31],e:[143,88],w:[[168,69],[154,118]],a:[134,208],g:'tower',d:'cable',
 t:['Hold albuerne tæt ind til kroppen.','Pres ned, til armene er strakte.','Før roligt hånden op til brysthøjde.'],f:'Albuerne vandrer frem og tilbage. Kun underarmene bevæger sig.',q:'triceps cable pushdown form'},
curl:{m:['bi'],k:'db',l:'Biceps',n:'Biceps curls',s:[140,53],h:[136,115],hd:[143,30],e:[142,87],w:[[151,118],[160,61]],a:[136,208],d:'db',
 t:['Stå ret med håndvægtene ned langs siden.','Bøj albuerne, og løft vægtene mod skuldrene.','Sænk langsomt til næsten strakte arme.'],f:'Du svinger med ryggen. Hold albuer og krop i ro.',q:'dumbbell biceps curl form'},
goblet:{m:['quad','glu'],k:'kg',big:1,l:'Forlår og baller',n:'Goblet squat',s:[[142,52],[134,110]],h:[[136,113],[106,165]],hd:[[146,29],[144,89]],w:[[165,68],[158,126]],a:[140,208],d:'dbv',
 t:['Hold håndvægten lodret tæt ved brystet. Fødder i skulderbredde.','Sæt dig ned mellem hofterne, så dybt du kan med ret ryg.','Pres gennem hele foden, og rejs dig.'],f:'Knæene falder indad, eller hælene løfter sig. Lad knæene følge tæerne.',q:'goblet squat form'},
benpres:{m:['quad','glu'],k:'kg',big:1,l:'Forlår og baller',n:'Benpres',s:[76,132],h:[120,175],hd:[61,114],w:[118,180],a:[[186,111],[157,139]],fr:1,g:'press',d:'plat',
 t:['Sæt fødderne i skulderbredde midt på pladen.','Sænk roligt, så langt lænden bliver på puden.','Pres op uden at låse knæene hårdt.'],f:'Bagdelen løfter sig fra sædet i bunden. Stop lidt før.',q:'leg press form'},
legcurl:{m:['ham'],k:'kg',fs:-1,l:'Baglår',n:'Leg curl',s:[95,128],h:[157,128],hd:[73,122],w:[92,180],k_:[205,130],a:[[253,134],[190,85]],fr:-1,g:'prone',d:'roll',
 t:['Læg dig med knæene lige ud for maskinens led.','Bøj knæene, og træk hælene mod ballerne.','Sænk på 2-3 sek.'],f:'Hoften løfter sig fra bænken. Tag mindre vægt. En siddende leg curl er lige så god.',q:'lying leg curl machine form'},
laeg:{m:['calf'],k:'kg',l:'Lægge',n:'Stående lægpres',s:[[138,43],[140,25]],h:[[136,105],[138,87]],hd:[[142,20],[144,2]],w:[[168,46],[170,28]],a:[[136,200],[138,182]],toe:[152,194],g:'step',d:'sh',
 t:['Stå med forfoden på trinnet og hælene fri.','Løft dig helt op på tæerne, og hold 1 sek.','Sænk hælene til et tydeligt stræk.'],f:'Du hopper i bunden. Hold tempoet roligt.',q:'standing calf raise machine form'},
planke:{m:['abs'],k:'sec',fs:-1,l:'Mave',n:'Planke',still:1,s:[98,172],h:[160,180],hd:[76,165],e:[95,206],w:[126,208],a:[254,197],toe:[260,209],
 t:['Sæt albuerne lige under skuldrene.','Spænd mave og baller, så kroppen er en lige linje.','Træk vejret roligt hele tiden.'],f:'Hoften synker eller stikker op. Stop, når du ikke kan holde linjen.',q:'forearm plank form'},
hip:{m:['glu','ham'],k:'kg',big:1,l:'Baller og baglår',n:'Hip thrust',s:[[100,152],[100,150]],h:[[140,197],[162,150]],hd:[[82,136],[78,142]],w:[[134,186],[152,140]],a:[214,208],g:'thrust',d:'hipbar',
 t:['Læg øvre ryg mod bænken og stangen over hoften med en pude imellem.','Pres gennem hælene, til kroppen er vandret.','Spænd ballerne 1 sek., og sænk roligt.'],f:'Du svajer i lænden i toppen. Hold hagen let inde og ribbenene nede.',q:'barbell hip thrust form'},
split:{m:['quad','glu'],k:'db',big:1,l:'Forlår og baller',n:'Split squat',s:[[150,62],[150,98]],h:[[150,124],[150,160]],hd:[[153,39],[153,75]],w:[[152,127],[152,163]],a:[190,208],a2:[100,200],d:'db',
 t:['Stå med ét ben foran og håndvægte langs siden.','Sænk det bagerste knæ lige ned mod gulvet.','Pres op gennem det forreste ben. Tag alle reps, og skift ben.'],f:'Fødderne står på én lige linje, så du vakler. Hold hoftebreddes afstand.',q:'dumbbell split squat form'},
ext:{m:['quad'],k:'kg',l:'Forlår',n:'Leg extension',s:[124,88],h:[130,150],hd:[127,65],w:[136,151],k_:[178,152],a:[[172,199],[225,146]],fr:1,g:'seat',d:'shin',
 t:['Sid med knæene ud for maskinens led.','Stræk benene, og hold 1 sek. i toppen.','Sænk roligt hele vejen ned.'],f:'Du sparker vægten op. Løft kontrolleret.',q:'leg extension machine form'}};

/* Alternativer til "Skift øvelse" */
Object.assign(P,{
brystm:{m:['chest','tri','sho'],k:'kg',big:1,l:'Bryst og triceps',n:'Brystpres i maskine',s:[122,96],h:[130,156],hd:[125,72],w:[[152,106],[184,100]],a:[190,208],g:'seat',d:'grip',t:['Indstil sædet, så grebene er ud for midten af brystet.','Pres frem, til armene er næsten strakte.','Før roligt grebene tilbage.'],f:'Skuldrene ruller frem. Hold skulderbladene samlet mod puden.',q:'machine chest press form'},
armboj:{m:['chest','tri','sho'],k:'bw',big:1,fs:-1,l:'Bryst og triceps',n:'Armbøjninger',s:[[104,142],[104,186]],h:[[164,164],[164,191]],hd:[[84,130],[84,176]],w:[108,208],a:[257,199],toe:[260,210],t:['Sæt hænderne lidt bredere end skuldrene.','Sænk brystet mod gulvet med kroppen i en lige linje.','Pres op igen. Brug en bænk under hænderne, hvis det er for tungt.'],f:'Hoften synker. Spænd mave og baller.',q:'push up form'},
flyes:{m:['chest'],k:'kg',l:'Bryst',n:'Pec deck flyes',v:2,sy:130,w:[[84,122],[14,68]],pol:1,g:'topb',d:'hnd',t:['Sid med ryggen mod puden og let bøjede albuer.','Saml armene foran brystet.','Gå roligt tilbage til et let stræk.'],f:'Du går for langt bagud. Stop, når du mærker et let stræk.',q:'pec deck fly form'},
latsmal:{m:['lat','bi'],k:'kg',big:1,l:'Ryg og biceps',n:'Lat pulldown, smalt greb',v:1,sy:100,hy:160,w:[[9,42],[9,102]],k_:[24,174],a:[24,208],g:'pull',d:'vbar',t:['Brug et smalt, neutralt greb.','Træk grebet til øverst på brystet med albuerne tæt på kroppen.','Slip roligt op, til armene er strakte.'],f:'Du læner dig langt tilbage. Hold kroppen næsten lodret.',q:'close grip lat pulldown form'},
straekpull:{m:['lat'],k:'kg',l:'Ryg',n:'Pulldown med strakte arme',s:[136,56],h:[130,117],hd:[143,33],pol:1,w:[[192,32],[152,119]],a:[132,208],g:'tower',d:'cable',t:['Stå lidt foroverbøjet med næsten strakte arme.','Træk stangen i en bue ned til lårene.','Gå roligt op, til hænderne er lige over skulderhøjde.'],f:'Du bøjer albuerne og gør det til en tricepsøvelse.',q:'straight arm pulldown form'},
skulderm:{m:['sho','tri'],k:'kg',big:1,l:'Skuldre og triceps',n:'Skulderpres i maskine',v:1,sy:104,hy:162,w:[[42,88],[32,46]],k_:[26,174],a:[26,208],g:'chair',d:'hnd',t:['Indstil sædet, så grebene er i skulderhøjde.','Pres op, til armene er næsten strakte.','Sænk roligt.'],f:'Du svajer i lænden. Hold ryggen mod puden.',q:'machine shoulder press form'},
kabelrev:{m:['sho'],k:'kg',l:'Bagside af skuldre',n:'Reverse flyes i kabel',v:2,sy:130,w:[[-10,70],[82,120]],pol:1,d:'hnd',t:['Stå mellem to kabler, og tag fat i det modsatte kabel med hver hånd.','Før armene ud til siden i skulderhøjde.','Gå roligt tilbage, til armene krydser.'],f:'Du trækker med ryggen. Vælg lettere vægt.',q:'cable reverse fly form'},
sidesid:{m:['sho'],k:'db',l:'Skuldre',n:'Siddende sidehævninger',v:1,sy:104,hy:162,w:[[34,166],[83,110]],pol:1,k_:[26,174],a:[26,208],g:'chair',d:'db',t:['Sid ret op med håndvægtene langs siden.','Løft ud til skulderhøjde.','Sænk langsomt på 2-3 sek.'],f:'Du løfter højere end skuldrene. Stop ved skulderhøjde.',q:'seated lateral raise form'},
overhead:{m:['tri'],k:'kg',l:'Triceps',n:'Triceps over hovedet',s:[124,92],h:[130,152],hd:[128,69],e:[134,59],w:[[108,72],[138,27]],a:[190,208],g:'seat',d:'dbv',t:['Hold én håndvægt med begge hænder bag hovedet.','Stræk armene op mod loftet.','Sænk roligt, til du mærker et stræk.'],f:'Albuerne falder ud til siden. Hold dem pegende frem.',q:'overhead dumbbell triceps extension form'},
smalbaenk:{m:['tri','chest'],k:'kg',big:1,l:'Triceps og bryst',n:'Smal bænkpres',s:[128,142],h:[190,142],hd:[104,138],w:[[130,78],[142,122]],a:[235,208],g:'bench',d:'plate',t:['Tag fat i skulderbredde.','Sænk til nederst på brystet med albuerne tæt på kroppen.','Pres op.'],f:'Grebet er for smalt og belaster håndleddene. Skulderbredde er nok.',q:'close grip bench press form'},
hammer:{m:['bi'],k:'db',l:'Biceps og underarme',n:'Hammercurls',s:[140,53],h:[136,115],hd:[143,30],e:[142,87],w:[[151,118],[160,61]],a:[136,208],d:'dbv',t:['Hold håndvægtene med tommelfingrene opad.','Bøj albuerne uden at dreje håndleddene.','Sænk langsomt.'],f:'Du svinger med kroppen.',q:'hammer curl form'},
kabelcurl:{m:['bi'],k:'kg',l:'Biceps',n:'Biceps curls i kabel',s:[140,53],h:[136,115],hd:[143,30],e:[142,87],w:[[153,117],[162,62]],a:[136,208],g:'low',d:'cablelow',t:['Stå tæt på kablet med albuerne ind til kroppen.','Bøj albuerne, og træk op mod skuldrene.','Sænk langsomt.'],f:'Albuerne glider frem. Hold dem ved siden.',q:'cable biceps curl form'},
squat:{m:['quad','glu'],k:'kg',big:1,l:'Forlår og baller',n:'Squat med stang',s:[[140,52],[138,110]],h:[[136,113],[106,165]],hd:[[148,30],[150,89]],w:[[146,56],[144,114]],a:[140,208],d:'platesh',t:['Læg stangen på den øverste del af ryggen, og brug sikkerhedsstop.','Sæt dig ned mellem hofterne med spændt mave.','Pres gennem hele foden, og rejs dig.'],f:'Knæene falder indad. Lad dem følge tæerne.',q:'barbell squat form'},
siddecurl:{m:['ham'],k:'kg',l:'Baglår',n:'Siddende leg curl',s:[124,88],h:[130,150],hd:[127,65],w:[136,151],k_:[178,152],a:[[225,148],[168,199]],fr:1,g:'seat',d:'roll',t:['Sid med knæene ud for maskinens led.','Bøj knæene, og pres puden ned og ind under dig.','Gå roligt tilbage.'],f:'Bagdelen løfter sig. Spænd lårpuden godt.',q:'seated leg curl form'},
bro:{eb:-1,m:['glu','ham'],k:'bw',l:'Baller og baglår',n:'Glute bridge',s:[98,203],h:[[158,205],[152,172]],hd:[75,203],w:[136,209],a:[206,208],t:['Lig på ryggen med bøjede knæ og fødderne i gulvet.','Pres gennem hælene, og løft hoften.','Hold 1 sek., og sænk roligt.'],f:'Du svajer i lænden. Stop, når kroppen er en lige linje.',q:'glute bridge form'},
siddelaeg:{m:['calf'],k:'kg',l:'Lægge',n:'Siddende lægpres',s:[116,98],h:[120,160],hd:[119,75],w:[150,138],k_:[[166,164],[166,152]],a:[[164,206],[164,195]],toe:[181,204],g:'seatlow',d:'knee',t:['Sæt forfoden på trinnet og puden over knæene.','Løft hælene så højt som muligt.','Sænk til et tydeligt stræk.'],f:'Du hopper i bunden. Hold tempoet roligt.',q:'seated calf raise form'},
etben:{m:['calf'],k:'db',l:'Lægge',n:'Lægpres på ét ben',s:[[138,43],[140,25]],h:[[136,105],[138,87]],hd:[[142,20],[144,2]],w:[[141,108],[143,90]],a:[[136,200],[138,182]],toe:[152,194],g:'step',d:'db',t:['Stå med én forfod på et trin, og støt dig med den frie hånd.','Løft dig helt op på tæerne.','Sænk hælen langsomt. Skift ben.'],f:'Du bruger støttehånden til at løfte. Den er kun til balance.',q:'single leg calf raise form'},
crunch:{eb:-1,m:['abs'],k:'bw',l:'Mave',n:'Mavebøjninger',s:[[98,203],[108,178]],h:[158,204],hd:[[75,203],[88,164]],w:[[124,188],[134,172]],a:[206,208],t:['Lig på ryggen med bøjede knæ og hænderne på brystet.','Rul skulderbladene op fra gulvet.','Sænk langsomt.'],f:'Du trækker i nakken. Hold hagen let inde.',q:'crunch exercise form'},
hojplanke:{m:['abs','sho'],k:'sec',still:1,fs:-1,l:'Mave og skuldre',n:'Høj planke',s:[104,142],h:[164,166],hd:[84,130],w:[106,208],a:[254,196],toe:[258,209],t:['Sæt hænderne lige under skuldrene.','Hold kroppen i en lige linje.','Træk vejret roligt.'],f:'Hoften synker. Stop, når du ikke kan holde linjen.',q:'high plank form'}});
Object.assign(P,{
abdukt:{m:['glu'],k:'kg',l:'Siden af ballerne',n:'Hofteabduktion',v:1,sy:104,hy:162,w:[32,166],k_:[[14,178],[46,172]],a:[[14,208],[50,205]],g:'chair',d:'padk',t:['Sid med puderne på ydersiden af knæene og ryggen mod ryglænet.','Pres knæene ud til siden, så langt du kan med kontrol.','Hold 1 sek., og gå langsomt tilbage.'],f:'Du bruger fart og lader vægten falde tilbage. Hold spændingen hele vejen.',q:'hip abduction machine form'},
kick:{m:['glu'],k:'kg',l:'Baller',n:'Kickback i kabel',s:[[166,58],[172,62]],h:[154,118],hd:[[171,35],[180,40]],w:[212,102],a:[[160,204],[98,186]],a2:[162,208],toe2:[177,211],g:'low',d:'cableleg',t:['Sæt remmen om anklen, og hold fast i stativet.','Før benet bagud, til du mærker ballen spænde.','Gå langsomt tilbage. Tag alle reps, og skift ben.'],f:'Du svajer i lænden for at komme højere. Hold overkroppen i ro, og løft kun med ballen.',q:'cable glute kickback form'},
bulgar:{m:['quad','glu'],k:'db',big:1,l:'Baller og forlår',n:'Bulgarsk split squat',s:[[152,62],[158,102]],h:[[148,124],[146,163]],hd:[[156,39],[166,80]],w:[[152,127],[158,167]],a:[192,208],a2:[94,164],toe2:[80,168],g:'bbox',d:'db',t:['Stå et godt skridt foran bænken med den bagerste fod på bænken.','Læn overkroppen lidt frem, og sænk dig lige ned.','Pres op gennem hælen på det forreste ben. Skift ben efter alle reps.'],f:'Den forreste fod står for tæt på bænken. Ryk den frem, så hælen bliver i gulvet.',q:'bulgarian split squat glute form'},
stepup:{m:['quad','glu'],k:'db',big:1,l:'Baller og forlår',n:'Step-up',s:[[142,64],[172,30]],h:[[130,124],[169,92]],hd:[[148,42],[175,7]],w:[[144,129],[174,95]],a:[172,182],a2:[[118,208],[152,184]],g:'sbox',d:'db',t:['Sæt hele foden op på kassen.','Pres gennem hælen, og rejs dig op på kassen.','Sænk dig langsomt ned igen. Tag alle reps, og skift ben.'],f:'Du sætter af med det nederste ben. Lad det øverste ben gøre arbejdet.',q:'dumbbell step up glute form'}});
P.benloft={m:['abs'],k:'bw',l:'Mave',n:'Liggende benløft',s:[98,203],h:[158,204],hd:[75,203],w:[146,209],eb:-1,la:1,a:[[250,199],[172,111]],t:['Lig på ryggen med hænderne ved siden af eller under bagdelen.','Løft de næsten strakte ben, til de peger mod loftet.','Sænk langsomt, så langt lænden bliver i gulvet.'],f:'Lænden slipper gulvet. Bøj knæene lidt, eller sænk benene mindre.',q:'lying leg raise form'};
P.sidem={m:['sho'],k:'kg',l:'Skuldre',n:'Sidehævninger i maskine',v:1,sy:104,hy:162,w:[[42,150],[82,104]],pol:1,k_:[26,174],a:[26,208],g:'chair',d:'hnd',t:['Indstil sædet, så skuldrene er ud for maskinens led.','Løft armene ud til siden, til de er i skulderhøjde.','Sænk langsomt på 2-3 sek.'],f:'Du trækker skuldrene op mod ørerne. Hold dem nede.',q:'machine lateral raise form'};
P.benpreshoj={...P.benpres,m:['glu','ham','quad'],l:'Baller og baglår',n:'Benpres, høje fødder',t:['Sæt fødderne højt på pladen i skulderbredde.','Sænk roligt, så langt lænden bliver på puden.','Pres op gennem hælene uden at låse knæene hårdt.'],f:'Bagdelen løfter sig fra sædet i bunden. Stop lidt før.',q:'leg press high foot placement glutes'};
Object.assign(P.hip,{l:'Baller og baglår'});
const ALT={
abdukt:[['kick','Rammer ballerne ét ben ad gangen.'],['bro','Kræver intet udstyr.']],
crunch:[['benloft','Træner maven med vægt på den nederste del.']],
benloft:[['crunch','Lettere at styre og skånsom for hoften.']],
kick:[['bro','Kræver intet udstyr.'],['stepup','Træner baller og lår samtidig.']],
bulgar:[['split','Samme øvelse med begge fødder i gulvet. Lettere at balancere.'],['stepup','Ét ben ad gangen på en kasse.'],['benpreshoj','Tungt og uden krav til balance.']],
stepup:[['bulgar','Mere stræk i ballen.'],['split','Begge fødder i gulvet.'],['goblet','Træner begge ben samtidig.']],
benpreshoj:[['benpres','Fødderne midt på pladen. Lidt mere forlår.'],['bulgar','Fri vægt og ét ben ad gangen.'],['hip','Rammer ballerne mest direkte.'],['goblet','Kræver kun en håndvægt.']],
baenk:[['brystm','Maskinen styrer banen, så du kan træne tungt uden makker.'],['skraa','Samme muskler med mere vægt på øvre bryst.'],['armboj','Kræver intet udstyr.']],
skraa:[['brystm','Stabil og nem at justere.'],['baenk','Samme pres, bare fladt.'],['flyes','Træner brystet uden at trætte triceps.']],
brystm:[['flyes','Isolerer brystet i maskine.'],['skulderm','Pres i maskine med mere vægt på skuldrene.']],
lat:[['latsmal','Samme maskine med et greb, der er skånsomt for skuldrene.'],['pull','Samme træk med støtte fra maskinen.'],['straekpull','Rammer ryggen uden at trætte biceps.']],
pull:[['lat','Samme bevægelse siddende og let at justere.'],['latsmal','Smalt greb med lidt mere biceps.'],['straekpull','Rammer ryggen uden at trætte biceps.']],
skulder:[['skulderm','Samme pres i en stabil maskine.'],['side','Isolerer skuldrene uden pres.']],
skulderm:[['sidem','Isolerer skuldrene i maskine.'],['brystm','Pres i maskine med mere vægt på brystet.']],
sidem:[['skulderm','Træner skuldrene tungere.'],['pec','Bagsiden af skuldrene i maskine.']],
flyes:[['brystm','Tungere pres, der også tager triceps.']],
kabelrev:[['pec','Samme bevægelse i maskine.']],
latsmal:[['lat','Bredere greb i samme maskine.'],['pull','Samme træk med støtte fra maskinen.']],
pec:[['kabelrev','Samme bevægelse i kabeltårnet.'],['sidem','Træner siden af skuldrene i maskine.']],
side:[['sidesid','Samme øvelse med mindre kropssving.'],['skulderm','Træner skuldrene tungere.']],
tri:[['overhead','Rammer triceps i strakt stilling.'],['smalbaenk','Tungere øvelse, der også tager brystet.']],
curl:[['kabelcurl','Jævn modstand hele vejen.'],['hammer','Tager også underarmene med.']],
goblet:[['benpres','Mindre krav til balance og ryg.'],['squat','Tungere udgave med stang.'],['split','Ét ben ad gangen med lettere vægte.']],
benpres:[['goblet','Kræver kun en håndvægt.'],['squat','Fri vægt og mere krop.'],['split','Ét ben ad gangen.'],['ext','Isolerer forlårene.']],
split:[['goblet','Samme muskler på begge ben.'],['benpres','Stabil og uden balancekrav.']],
ext:[['benpres','Træner forlår og baller tungt.'],['split','Ét ben ad gangen uden maskine.']],
legcurl:[['siddecurl','Samme muskel i siddende maskine.'],['hip','Baller og baglår med fri vægt.'],['bro','Kræver intet udstyr.']],
siddecurl:[['legcurl','Samme muskel liggende.'],['bro','Kræver intet udstyr.']],
laeg:[['siddelaeg','Samme muskelgruppe siddende.'],['etben','Kræver kun et trin og en håndvægt.']],
hip:[['bro','Samme bevægelse på gulvet.'],['benpreshoj','Tungt for ballerne i maskine.'],['bulgar','Baller og lår, ét ben ad gangen.']],
planke:[['hojplanke','Samme øvelse på strakte arme.'],['crunch','Træner maven med bevægelse.']]};

const ln=(p,w,c)=>`<polyline points="${p.map(q=>q.map(v=>v.toFixed(1)).join()).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ci=(p,r,c)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="${c}"/>`;
// Lem, der bliver smallere mod enden.
const limb=(p,q,a,b,c)=>{const x=q[0]-p[0],y=q[1]-p[1],r=Math.hypot(x,y)||1,n=[-y/r,x/r],f=(o,s)=>(o[0]+n[0]*s).toFixed(1)+','+(o[1]+n[1]*s).toFixed(1);return`<polygon points="${f(p,a)} ${f(q,b)} ${f(q,-b)} ${f(p,-a)}" fill="${c}"/>`+ci(p,a,c)+ci(q,b,c)};
const on=(p,q,t,o=0)=>{const x=q[0]-p[0],y=q[1]-p[1],r=Math.hypot(x,y)||1;return[p[0]+x*t-y/r*o,p[1]+y*t+x/r*o]};
const gp=(d,w=8)=>`<path d="${d}" stroke="var(--gear)" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}"/>`,pad=(d,w=11)=>`<path d="${d}" stroke="var(--pad)" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}"/>`;
const gear={bench:gp('M105 162V212M190 162V212M94 212H116M179 212H201',6)+pad('M88 159H205'),incl:gp('M190 178V212M132 146V212M120 212H202',6)+pad('M108 126L172 172H204'),
pull:gp('M160 -10V6M160 180V212M138 212H182',6)+pad('M132 178H188'),chin:gp('M104 212V44H216V212',7),chair:gp('M160 182V212M136 212H184',6)+pad('M144 104V168M176 104V168',14)+pad('M128 180H192'),
top:pad('M140 104H180',14),topb:pad('M140 150H180',14),tower:gp('M216 212V8H194M202 212H230',7),low:gp('M216 212V20M202 212H230M196 206H216',7),
press:gp('M84 160V212M140 190V212M206 212L245 56M70 212H224',6)+pad('M58 126L110 190H142'),prone:gp('M95 146V212M190 146V212M84 212H202',6)+pad('M70 144H200'),
step:`<path d="M143 199h48v17h-48z" fill="var(--pad)"/>`+gp('M200 212V4',6),thrust:`<rect x="56" y="162" width="52" height="54" rx="6" fill="var(--pad)"/>`,seat:gp('M142 170V212M122 212H164',6)+pad('M110 88L116 166H168'),
bbox:`<rect x="58" y="174" width="52" height="42" rx="6" fill="var(--pad)"/>`,sbox:`<rect x="146" y="191" width="56" height="25" rx="4" fill="var(--pad)"/>`,seatlow:gp('M132 178V212M112 212H152',6)+pad('M106 173H152')+`<path d="M176 206h22v10h-22z" fill="var(--pad)"/>`};
const lp=(a,b,t)=>a+(b-a)*t,at=(v,t)=>Array.isArray(v[0])?[lp(v[0][0],v[1][0],t),lp(v[0][1],v[1][1],t)]:v,num_=(v,t)=>Array.isArray(v)?lp(v[0],v[1],t):v;
const arc=(c,v,t)=>{if(!Array.isArray(v[0]))return v;const q=v.map(p=>[Math.hypot(p[0]-c[0],p[1]-c[1]),Math.atan2(p[1]-c[1],p[0]-c[0])]);let d=q[1][1]-q[0][1];if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;const r=lp(q[0][0],q[1][0],t),a=q[0][1]+d*t;return[c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)]};
const ik=(p,q,l,m,dir)=>{const dx=q[0]-p[0],dy=q[1]-p[1],r=Math.hypot(dx,dy)||1,d=Math.min(r,l+m-.1),x=dx/r,y=dy/r,a=(l*l-m*m+d*d)/(2*d),h=Math.sqrt(Math.max(0,l*l-a*a))*dir;return[p[0]+x*a-y*h,p[1]+y*a+x*h]};
const RD='var(--iron)',MU='var(--mus)';
const db=p=>ln([[p[0]-9,p[1]],[p[0]+9,p[1]]],4,'var(--gear)')+ln([[p[0]-11,p[1]-6],[p[0]-11,p[1]+6]],8,RD)+ln([[p[0]+11,p[1]-6],[p[0]+11,p[1]+6]],8,RD);
const dbv=w=>ln([[w[0],w[1]-13],[w[0],w[1]+13]],4,'var(--gear)')+ln([[w[0]-7,w[1]-13],[w[0]+7,w[1]-13]],9,RD)+ln([[w[0]-7,w[1]+13],[w[0]+7,w[1]+13]],9,RD);
const plate=(p,o=1)=>`<g opacity="${o}">${ci(p,22,RD)}<circle cx="${p[0]}" cy="${p[1]}" r="14" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2.500"/>${ci(p,5,'var(--gear)')}</g>`;
const SK='var(--skin)',SH='var(--shirt)',SO='var(--short)',SE='var(--shoe)';
function leg(h,k,a,toe,dim){return limb(k,a,6.5,4.6,dim?'var(--skin2)':SK)+limb(h,k,10,7.4,SO)+limb(a,toe,5.4,4,dim?'var(--gear)':SE)}
function draw(x,t){
 let o=x.v==2?'':'<path d="M18 217H302" stroke="var(--gear)" stroke-width="3" stroke-linecap="round"/>';o+=gear[x.g]||'';const has=q=>x.m.includes(q);
 if(x.v){
  const sy=num_(x.sy,t),S=[22,sy],w=x.pol?arc(S,x.w,t):at(x.w,t),e=ik(S,w,34,32,1),M=(p,s)=>[160+s*p[0],p[1]];
  if(x.v==2)o+=limb([140,sy],[180,sy],13,13,SH)+(has('chest')?ln([[146,sy-7],[174,sy-7]],9,MU):'')+ci([160,sy-5],13,SK)+ci([160,sy-2],12,'var(--hair)')+ln([[160,sy+8],[163,sy+23]],7,'var(--hair)');
  else{const hy=num_(x.hy,t),k=at(x.k_||[13,hy+40],t),a=at(x.a||[13,hy+48],t);
   if(x.d=='pad')o+=gp(`M160 ${hy+58}V212`,8)+pad(`M134 ${hy+56}H186`);
   for(const s of[-1,1])o+=leg(M([10,hy+2],s),M(k,s),M(a,s),M([a[0]+5,a[1]+4],s));
   o+=`<path d="M141 ${sy}Q160 ${sy-6} 179 ${sy}L170 ${lp(sy,hy,.6)}L174 ${hy}H146L150 ${lp(sy,hy,.6)}Z" fill="${SH}" stroke="${SH}" stroke-width="12" stroke-linejoin="round"/>`;
   if(has('glu'))for(const s of[-1,1])o+=ln([M([15,hy-2],s),M([17,hy+7],s)],11,MU);if(x.d=='padk')for(const s of[-1,1])o+=ln([M([k[0]+10,k[1]-10],s),M([k[0]+10,k[1]+12],s)],9,RD);if(has('lat'))for(const s of[-1,1])o+=ln([M([17,sy+12],s),M([9,sy+36],s)],10,MU);
   o+=`<path d="M166 ${sy-38}q17 0 14 28q-3 7 -7 0q0 -14 -9 -18z" fill="var(--hair)"/>`+limb([160,sy-8],[160,sy-16],5,5,SK)+ci([160,sy-26],12,SK)+`<path d="M147.500 ${sy-26}a12.500 12.500 0 0 1 25 0q-12.500 -7 -25 0z" fill="var(--hair)"/>`}
  if(x.d=='bar')o+=ln([[160,6],[160,w[1]]],2,'var(--gear)')+ln([[98,w[1]+7],[108,w[1]],[212,w[1]],[222,w[1]+7]],6,RD);
  if(x.d=='vbar')o+=ln([[160,6],[160,w[1]-8]],2,'var(--gear)')+ln([[148,w[1]],[160,w[1]-9],[172,w[1]]],6,RD);
  for(const s of[-1,1]){if(x.d=='db')o+=db(M(w,s));o+=limb(M(e,s),M(w,s),5.6,4.2,SK)+limb(M(S,s),M(e,s),8,6,SH);
   if(has('sho'))o+=ci(M([S[0]+1,S[1]],s),7.6,MU);if(has('tri')||has('bi'))o+=ln([on(M(S,s),M(e,s),.35),on(M(S,s),M(e,s),.8)],6,MU);
   o+=ci(M(w,s),5.4,SK);if(x.d=='hnd')o+=ln([M([w[0],w[1]-6],s),M([w[0],w[1]+6],s)],6,RD)}
  return o}
 const s=at(x.s,t),h=at(x.h,t),hd=at(x.hd,t),w=x.e?arc(x.e,x.w,t):x.pol?arc(s,x.w,t):at(x.w,t),e=x.e||ik(s,w,34,32,x.eb||1),B=x.fs||1;
 const k0=x.k_&&at(x.k_,t),a=x.la?arc(h,x.a,t):x.k_&&!Array.isArray(x.k_[0])?arc(x.k_,x.a,t):at(x.a,t),k=k0||ik(h,a,48,48,-1);
 let toe=x.toe||[a[0]+15,a[1]+3];if(x.fr){const dx=a[0]-k[0],dy=a[1]-k[1],r=Math.hypot(dx,dy);toe=[a[0]+x.fr*dy/r*14,a[1]-x.fr*dx/r*14]}
 if(x.a2){const z=at(x.a2,t);o+=leg(h,ik(h,z,48,48,-1),z,x.toe2||[z[0]+11,z[1]+(z[1]>200?3:10)],1)}
 if(x.d=='plate')o+=plate(w);if(x.d=='platesh')o+=plate([s[0]-6,s[1]-6]);
 if(x.d=='cable')o+=ln([[194,10],w],2,'var(--gear)');if(x.d=='cableleg')o+=ln([[198,204],a],2,'var(--gear)')+ci(a,7,RD);if(x.d=='cablelow')o+=ln([[198,204],w],2,'var(--gear)');
 if(x.d=='grip')o+=gp(`M${w[0]} ${w[1]}V60H216V212`,5);
 if(x.d=='sh')o+=ln([[s[0]-6,s[1]-14],[200,s[1]-14]],10,RD);if(x.d=='knee')o+=ln([[k[0]-14,k[1]-13],[k[0]+12,k[1]-13]],10,RD);
 if(x.d=='plat'){const c=[a[0]+7,a[1]-6.6];o+=ln([[c[0]-28,c[1]-29],[c[0]+20,c[1]+21]],10,RD)}
 o+=leg(h,k,a,toe)+limb(on(s,hd,.2),on(s,hd,.75),5.5,5.5,SK)+limb(s,h,10,9,SH)+ci(on(h,k,.02,2*B),10.6,SO);
 o+=ci(hd,12.5,SK);{const g=Math.atan2(hd[1]-s[1],hd[0]-s[0])*180/Math.PI+90;o+=`<path transform="translate(${hd[0]} ${hd[1]}) rotate(${g.toFixed(1)}) scale(${B} 1)" d="M-12.500 4a12.500 12.500 0 0 1 21 -12q-10 1 -12 5 -2 6 -9 7z M-9 -8q-15 -1 -14 17q2 6 5 1q1 -9 10 -11z" fill="var(--hair)"/>`}
 if(has('quad'))o+=ln([on(h,k,.2,-4*B),on(h,k,.82,-4*B)],7,MU);if(has('ham'))o+=ln([on(h,k,.3,4*B),on(h,k,.85,4*B)],7,MU);if(has('glu'))o+=ci(on(h,k,.03,5*B),8.200,MU);if(has('calf'))o+=ln([on(k,a,.15,3*B),on(k,a,.5,3*B)],6.500,MU);
 if(has('chest'))o+=ln([on(s,h,.12,-6*B),on(s,h,.32,-6*B)],8,MU);if(has('lat'))o+=ln([on(s,h,.2,5*B),on(s,h,.6,5*B)],8,MU);if(has('abs'))o+=ln([on(s,h,.42,-5*B),on(s,h,.85,-5*B)],8,MU);
 if(x.d=='hipbar')o+=plate([h[0],h[1]-13],.9);
 if(x.d=='roll'||x.d=='shin'){const u=(x.d=='shin'?1:x.fs?1:-1),dx=a[0]-k[0],dy=a[1]-k[1],r=Math.hypot(dx,dy);o+=ci([a[0]-dx/r*7+u*dy/r*13,a[1]-dy/r*7-u*dx/r*13],8.500,RD)}
 o+=ln([s,e,w],17,'var(--halo)')+limb(e,w,5.6,4.2,SK)+limb(s,e,7.6,6,SH);
 if(has('tri'))o+=ln([on(s,e,.3,2.500),on(s,e,.85,2.500)],6,MU);if(has('bi'))o+=ln([on(s,e,.3,-2.500),on(s,e,.85,-2.500)],6,MU);if(has('sho'))o+=ci(s,7,MU);
 if(x.d=='cable'||x.d=='cablelow'||x.d=='grip')o+=ln([[w[0]-6,w[1]],[w[0]+6,w[1]]],7,RD);
 if(x.d=='dbv')o+=dbv(w);if(x.d=='db')o+=db(w);
 return o+ci(w,5.4,SK)}
const fig=(id,t,c='')=>`<svg viewBox="0 -14 320 240" ${c}>${draw(P[id],t)}</svg>`;
