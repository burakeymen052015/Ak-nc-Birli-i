import Phaser from 'phaser';
import './style.css';

const W=1280,H=720,FLOOR=450,LANES=[0,25,50,75,100],MAX_FRIENDS=18,MAX_ENEMIES=20;
const PHI=1.618,TYPE_SCALE={body:14,section:Math.round(14*PHI),display:Math.round(14*PHI*PHI)};
const BASE_LEVELS=[
 {name:'SINIR OVASI',sky:0x637f92,horizon:0xd0b98e,mountain:0x687d79,far:0x526b61,ground:0x6e8051,path:0x8b7956,detail:0xa49a60},
 {name:'ÇAMLI GEÇİT',sky:0x667b8b,horizon:0xb7c7ce,mountain:0x596d75,far:0x40565d,ground:0x64775a,path:0x827c68,detail:0xd7e0df},
 {name:'KIZIL KANYON',sky:0x9b7664,horizon:0xd9ad82,mountain:0x875a48,far:0x684638,ground:0x8a7049,path:0xa17b50,detail:0xd6a06c},
 {name:'KIYI HİSARI',sky:0x4f8297,horizon:0xb5c9bf,mountain:0x66847b,far:0x416d70,ground:0x718052,path:0x9b916b,detail:0xd6c99b},
 {name:'BAŞKENT SURLARI',sky:0x4d5666,horizon:0x887d76,mountain:0x53515a,far:0x393d48,ground:0x5d624e,path:0x766b58,detail:0xb99a70},
 {name:'KARLI UÇLAR',sky:0x536b83,horizon:0xb6cbd7,mountain:0x82939b,far:0x566c78,ground:0x788b8c,path:0xaeb9b5,detail:0xe2e8e2},
 {name:'BATI LİMANI',sky:0x4c8094,horizon:0xc0c9b1,mountain:0x657c79,far:0x426d73,ground:0x687b66,path:0x9a9474,detail:0xd5c69a},
 {name:'KARA ORMAN',sky:0x405b56,horizon:0x8d9b7c,mountain:0x455e50,far:0x304c3c,ground:0x465b3f,path:0x76694b,detail:0x9b9b65},
 {name:'KIZIL BOZKIR',sky:0x98705d,horizon:0xd2a47a,mountain:0x875844,far:0x694333,ground:0x826747,path:0xa07b50,detail:0xd0a16a},
 {name:'DAĞ KALESİ',sky:0x596879,horizon:0xb0a99b,mountain:0x626b72,far:0x414e55,ground:0x666b60,path:0x8b806b,detail:0xc2b7a1},
 {name:'AKARSU GEÇİDİ',sky:0x56869a,horizon:0xc0d2c4,mountain:0x698c83,far:0x426c69,ground:0x637e5c,path:0x8d967b,detail:0xb7c8b0},
 {name:'YIKIK KALE',sky:0x716b68,horizon:0xb5a18b,mountain:0x70645b,far:0x51483f,ground:0x67604d,path:0x8b795f,detail:0xbba27e},
 {name:'GECE MUHASARASI',sky:0x202d43,horizon:0x596174,mountain:0x343b50,far:0x242c3d,ground:0x343c38,path:0x5a5147,detail:0x9b8c6b},
 {name:'SİS VADİSİ',sky:0x71818a,horizon:0xc0c9c4,mountain:0x7b8888,far:0x596b6b,ground:0x6c7a67,path:0x928d79,detail:0xc3c9bb},
 {name:'TAŞLIK YAYLA',sky:0x78818a,horizon:0xc4bda9,mountain:0x777b78,far:0x5b625e,ground:0x77715e,path:0x9b8b70,detail:0xc6b99d},
 {name:'KUŞATMA OVASI',sky:0x7b786b,horizon:0xc7b58f,mountain:0x766c59,far:0x585341,ground:0x76694b,path:0x9c8158,detail:0xc9a875},
 {name:'GÜNEY LİMANI',sky:0x54899a,horizon:0xd0c3a0,mountain:0x6b8279,far:0x47716c,ground:0x6e7c5c,path:0xa08b65,detail:0xd7c59a},
 {name:'KARANLIK GEÇİT',sky:0x353f4b,horizon:0x77756d,mountain:0x4c5355,far:0x333b3b,ground:0x4f594c,path:0x706553,detail:0xa69a7a},
 {name:'SON HİSAR',sky:0x5b6572,horizon:0xb59c83,mountain:0x6a625c,far:0x4a4948,ground:0x5f614e,path:0x88755d,detail:0xc0a47a},
 {name:'PAYİTAHT KAPISI',sky:0x444b5d,horizon:0x9e887b,mountain:0x55515b,far:0x3b3d48,ground:0x555a4c,path:0x796b59,detail:0xc3a678}
];
const STAGE_NAMES=["SINIR OVASI","ÇAMLI GEÇİT","KIZIL KANYON","KIYI HİSARI","BAŞKENT SURLARI","KARLI UÇLAR","BATI LİMANI","KARA ORMAN","KIZIL BOZKIR","DAĞ KALESİ","AKARSU GEÇİDİ","YIKIK KALE","GECE MUHASARASI","SİS VADİSİ","TAŞLIK YAYLA","KUŞATMA OVASI","GÜNEY LİMANI","KARANLIK GEÇİT","SON HİSAR","PAYİTAHT KAPISI"];
const MISSION_STORY=[["HUDUTTA İLK AKIN","Söğüt'ten gelen ulak, sınır karakolunun düşman eline geçmek üzere olduğunu bildirdi. Geçidi tut ve sancağı yere düşürme.","Hafif piyade savunması","Yaya ile ön hattı kur; okçularla geriden destekle."],["TAŞ KÖPRÜNÜN EMNİYETİ","Düşman, Rumeli yoluna açılan taş köprüyü tutuyor. Köprü düşerse ikmal kervanları kesilecek.","Dar geçit ve sık hücum","Birliklerini tek hatta yığma; sipahi hücumlarını vakitlice kullan."],["KIZIL KANYON PUSUSU","Kanyon geçidinde keşif kolumuzun izine rastlandı. Düşman kayalıkların ardında kuvvet topluyor.","Hızlı düşman birlikleri","Hücum emrini düşman hattı inceldiğinde ver."],["KIYI HİSARININ FETHİ","Kıyı hisarı, denizden gelen erzakı düşman kuvvetlerine ulaştırıyor. Sahil yolu emniyete alınmalı.","Dengeli piyade ve menzilli birlikler","Okçuları koru; kule kurarak savunma hattını güçlendir."],["BAŞKENT SURLARI","Büyük surların önündeyiz. Düşman kumandanı, başkente giden yolu kapatmak için seçkin askerlerini topladı.","Ağır zırhlı muhafızlar","Silah ve zırh talimini ihmal etme; erzak gelirini artır."],["KARLI UÇLARDA KIŞ SEFERİ","Kar yolları kapanmadan dağ geçidini aşmalıyız. Soğuk, iki ordunun da direncini sınayacak.","Dayanıklı düşman öncüleri","Siper emrini düşman baskısı yoğunlaştığında kullan."],["BATI LİMANI","Batı limanındaki tersane düşmanın elinde. Leventlerin hücumu, kıyıdaki ikmal düzenini bozacak.","Menzilli savunma ve hızlı akınlar","Levent ve akıncı birliklerini birlikte sevk et."],["KARA ORMANDA TAKİP","Orman patikaları düşman keşifçileriyle dolu. Birliğimiz izini kaybettirmeden karargâha ulaşmalı.","Dalga hâlinde baskınlar","Hatların boş kalmasın; yeni birlikleri düzenli yetiştir."],["KIZIL BOZKIR MEYDAN MUHAREBESİ","Açık ovada iki ordu karşı karşıya geldi. Bu muharebe çevredeki sancakların kime bağlanacağını tayin edecek.","Karışık sınıflardan büyük ordu","Atlı hücumunu okçu desteğiyle birleştir."],["DAĞ KALESİ MUHASARASI","Dağ kalesinin burçları uzun zamandır aşılmaz sayılıyor. Kuşatma uzarsa erzakımız tükenecek.","Güçlü kale savunması","Topçu ve humbaracı birliklerini açtıysan menzilli üstünlük kur."],["AKARSU GEÇİDİ","Taşkın suların yanındaki geçit, düşmanın son ikmal damarlarından biridir. Geçidi tutan kuvvet dağıtılmalı.","Hızlı karşı taarruzlar","Ön hatta dayanıklı asker, geride menzilli birlik bulundur."],["YIKIK KALEDE SON DİRENİŞ","Harap surların ardında düşmanın son büyük garnizonu saklanıyor. Bu kale düşerse batı yolu açılacak.","Yoğun ve karışık savunma","Birlik ocağındaki yedekleri kullan; hücum ve müdafaayı dengele."],["AY IŞIĞINDA BASKIN","Gece karanlığında düşman karargâhına yaklaşan öncü birliklerimiz işaret bekliyor. Tedbir, cesaret kadar mühimdir.","Gece baskınları ve hızlı birlikler","Siper emrini sakla; baskın dalgasında kullan."],["SİS VADİSİ","Yoğun sis görüşü daraltıyor. Keşifçiler, düşman sancaklarının vadinin ötesinde toplandığını bildirdi.","Beklenmedik hat değişimleri","Her üç hattı gözet; zayıf kalan hattı takviye et."],["TAŞLIK YAYLA","Kayalık yaylada ilerlemek güç. Düşman, geçitleri tutarak ordumuzu yıpratmak istiyor.","Dayanıklı düşman birlikleri","Silah ustalığını yükselt; güçlü birlikleri ön safta kullan."],["BÜYÜK KUŞATMA OVASI","Düşman ordusu son kez geniş ovada toplandı. Kuşatma makineleri surlarımıza yaklaşmadan hücumu başlatmalıyız.","Ağır menzilli birlikler","Topçu tehdidine karşı hızlı akıncıları sevk et."],["GÜNEY LİMANI","Güney limanındaki düşman donanması ikmal yolumuzu kesiyor. Leventler kıyı savunmasını aşmalı.","Menzilli ve çevik savunma","Menzilli birliklerini koru, ön safta kalkanlı asker bulundur."],["KARANLIK GEÇİT","Dar geçitte meşaleler söndü. Düşman son savunma hattını burada kurmuş; geri dönüş yolu kapanmak üzere.","Sert ve sık düşman dalgaları","Akçe ve zümrüt yedeğini dikkatli kullan."],["SON HİSAR","Payitaht yolundaki son hisar önündeyiz. Düşman kumandanı bütün kuvvetini surların arkasına toplamış.","Seçkin birliklerden oluşan garnizon","En güçlü birliklerini destekli dalgalar hâlinde gönder."],["PAYİTAHT KAPISI","Uzun seferin son safhası başladı. Sancağımız payitaht kapısında dalgalanacak; bu muharebe bütün seferin hükmünü verecek.","En yüksek düşman kuvveti","Bütün talimlerini tamamla; hücum ile siperi vakitlice kullan."]];
const LEVELS=Array.from({length:20},(_,i)=>({...BASE_LEVELS[i%BASE_LEVELS.length],name:STAGE_NAMES[i],stage:i+1,enemyScale:1+i*.1,castleScale:1+i*.07}));
const TYPES={
sword:{name:'YAYA',cost:38,food:6,hp:120,damage:19,speed:43,range:38,rate:.82,unlock:1,stock:12,color:0x3f6b50},
bow:{name:'OKÇU',cost:48,food:7,hp:88,damage:17,speed:36,range:190,rate:1.35,unlock:1,stock:7,color:0x426d85},
horse:{name:'SİPAHİ',cost:95,food:13,hp:180,damage:30,speed:68,range:45,rate:.92,unlock:5,stock:5,color:0x8a663d},
levent:{name:'LEVENT',cost:78,food:10,hp:135,damage:24,speed:48,range:44,rate:.9,unlock:7,stock:6,color:0x3e7180},
janissary:{name:'YENİÇERİ',cost:125,food:12,hp:175,damage:34,speed:42,range:42,rate:.78,unlock:9,stock:5,color:0x8d4939},
serdengeci:{name:'SERDENGEÇTİ',cost:145,food:14,hp:155,damage:43,speed:55,range:43,rate:.72,unlock:11,stock:4,color:0x6b4c83},
akinji:{name:'AKINCI',cost:112,food:12,hp:140,damage:28,speed:78,range:42,rate:.82,unlock:13,stock:5,color:0x9b7040},topcu:{name:'TOPÇU',cost:185,food:16,hp:115,damage:48,speed:25,range:230,rate:2.2,unlock:15,stock:3,color:0x6b6254},humbaraci:{name:'HUMBARACI',cost:165,food:15,hp:130,damage:42,speed:34,range:125,rate:1.8,unlock:17,stock:3,color:0x8a5b42},
 azap:{name:'AZAP',cost:72,food:8,hp:105,damage:22,speed:48,range:40,rate:.82,unlock:1,stock:2,color:0x9a5542},
 deliler:{name:'DELİLER',cost:210,food:16,hp:205,damage:46,speed:72,range:44,rate:.72,unlock:1,stock:1,color:0x7b5639},
 musellem:{name:'MÜSELLEM',cost:88,food:9,hp:145,damage:25,speed:43,range:42,rate:.9,unlock:1,stock:2,color:0x58724c},
 bostanci:{name:'BOSTANCI',cost:175,food:13,hp:190,damage:38,speed:46,range:44,rate:.8,unlock:1,stock:1,color:0x416b58},
 sekban:{name:'SEKBAN',cost:105,food:10,hp:125,damage:28,speed:49,range:48,rate:.82,unlock:1,stock:2,color:0x5b6680},
 kapikulu:{name:'KAPIKULU AĞASI',cost:280,food:18,hp:270,damage:58,speed:52,range:48,rate:.68,unlock:1,stock:1,color:0x9a7845}
};
const PACKS=[
 {id:'copper',name:'BAŞLANGIÇ PAKETİ',cost:1,quantity:15,detail:'15 aynı tür asker • En düşük ücret',weights:{common:99,rare:1,epic:0,legendary:0}},
 {id:'iron',name:'NEFER PAKETİ',cost:2,quantity:20,detail:'20 aynı tür asker • Ucuz paket',weights:{common:97,rare:3,epic:0,legendary:0}},
 {id:'field',name:'AKINCI PAKETİ',cost:3,quantity:25,detail:'25 aynı tür asker',weights:{common:94,rare:5,epic:1,legendary:0}},
 {id:'nefer',name:'SERHAT PAKETİ',cost:8,quantity:30,detail:'30 aynı tür asker',weights:{common:82,rare:16,epic:2,legendary:0}},
 {id:'basic',name:'USTA PAKETİ',cost:18,quantity:35,detail:'35 aynı tür asker',weights:{common:70,rare:25,epic:5,legendary:0}},
 {id:'elite',name:'SEÇKİN PAKET',cost:45,quantity:40,detail:'40 aynı tür asker',weights:{common:35,rare:42,epic:20,legendary:3}},
 {id:'royal',name:'SULTAN PAKETİ',cost:95,quantity:45,detail:'45 aynı tür asker',weights:{common:10,rare:35,epic:40,legendary:15}}
];
const PACK_POOL=[
 {type:'azap',rarity:'common'},{type:'levent',rarity:'common'},{type:'musellem',rarity:'common'},{type:'sekban',rarity:'common'},
 {type:'horse',rarity:'rare'},{type:'akinji',rarity:'rare'},{type:'janissary',rarity:'rare'},{type:'bostanci',rarity:'rare'},
 {type:'serdengeci',rarity:'epic'},{type:'topcu',rarity:'epic'},{type:'humbaraci',rarity:'epic'},{type:'deliler',rarity:'epic'},
 {type:'kapikulu',rarity:'legendary'}
];
const SPECIALS={sword:'DÜZENLİ VURUŞ',bow:'UZAKTAN ATIŞ',horse:'SÜVARİ HÜCUMU',levent:'DENİZCİ KESİŞİ',janissary:'AĞIR YENİÇERİ DARBESİ',serdengeci:'ÇİFT KILIÇ',akinji:'AKINCI SIÇRAYIŞI',topcu:'ALAN TOP ATIŞI',humbaraci:'PATLAYICI ALAN ATIŞI',azap:'KALKANLI VURUŞ',deliler:'COŞKUN HÜCUM',musellem:'MIZRAK VURUŞU',bostanci:'SERT BALTA VURUŞU',sekban:'KESKİN ATIŞ',kapikulu:'AĞIR MUHAFIZ VURUŞU'};
const STRUCTURES=[{id:'barracks',name:'KIŞLA',cost:125,unlock:1,stock:2},{id:'tower',name:'OKÇU KULESİ',cost:110,unlock:2,stock:2},{id:'farm',name:'ÇİFTLİK',cost:100,unlock:3,stock:2},{id:'stable',name:'AHIR',cost:150,unlock:5,stock:1}];
class AkıncıScene extends Phaser.Scene{
 constructor(){super('battle');this.resetState();}
 init(data){this.startFresh=!!data?.fresh;this.pendingLevel=data?.level??1;this.campaignData=data?.carry??null;this.campaignContext=data?.campaign??null;this.showMenu=data?.menu!==false;this.resetMeta=!!data?.resetMeta;}
 resetState(){
  this.level=this.pendingLevel||1;this.gold=420+Math.max(0,this.level-1)*22;this.gems=this.resetMeta?65:Math.max(0,this.gems??65);this.food=160;this.wave=1;this.age=1;this.kills=0;this.playerHp=1500;this.enemyHp=1500;
  this.friends=[];this.enemies=[];this.buildings=[];this.friendSpawnIndex=0;this.enemySpawnIndex=0;this.elapsed=0;this.enemyClock=0;this.nextRecruitAt=0;this.paused=false;this.ended=false;
  this.weaponLevel=0;this.armorLevel=0;this.unlockedUnits={sword:true,bow:true};this.reserves={};this.structureStock={};this.armoryOpen=true;this.chargeTime=0;this.chargeCooldown=0;this.guardTime=0;this.guardCooldown=0;this.enemySiegeClock=0;
  Object.assign(this.reserves,Object.fromEntries(Object.keys(TYPES).map(k=>[k,(k==='sword'||k==='bow')?999999:0])));Object.assign(this.structureStock,Object.fromEntries(STRUCTURES.map(v=>[v.id,v.stock])));
 }
 create(){
  this.resetState();
  if(!this.startFresh&&!this.campaignData){try{const saved=JSON.parse(localStorage.getItem('akinci-birligi-campaign-v1')||'null');if(saved?.level)this.level=Math.max(1,Math.min(LEVELS.length,saved.level));if(saved?.carry)this.campaignData=saved.carry;}catch(e){}}
  if(this.campaignData){this.gold=this.campaignData.gold??210;this.food=this.campaignData.food??110;this.reserves={...this.reserves,...(this.campaignData.reserves||{})};this.structureStock={...this.structureStock,...(this.campaignData.structureStock||{})};this.age=this.campaignData.age??1;this.kills=this.campaignData.kills??0;this.weaponLevel=this.campaignData.weaponLevel??0;this.armorLevel=this.campaignData.armorLevel??0;}
  this.loadMeta();this.unlockedUnits={sword:true,...(this.unlockedUnits||{}),...(this.campaignData?.unlockedUnits||{})};
  this.enemyCastleMax=Math.round(1500*(1+(this.level-1)*.055));this.playerCastleMax=1500;this.enemyHp=this.enemyCastleMax;
  this.isNight=[13,17,20].includes(this.level);
  this.paintLand();this.playerCastle=this.castle(72,false);this.enemyCastle=this.castle(1040,true);this.decor();this.nightAmbience();
  this.hud();this.controls();this.makeBuilding('barracks',258);this.armoryTab='units';this.armoryScroll=0;this.armoryOpen=true;this.drawArmory();this.startFresh=false;this.campaignData=null;
  if(this.showMenu)this.showMainMenu();else this.showMissionBriefing();
  this.time.addEvent({delay:1000,loop:true,callback:()=>this.economy()});
  this.time.addEvent({delay:2000,loop:true,callback:()=>this.saveProgress()});

  this.input.keyboard.on('keydown-ONE',()=>this.recruit('sword'));this.input.keyboard.on('keydown-TWO',()=>this.recruit('bow'));this.input.keyboard.on('keydown-THREE',()=>this.recruit('horse'));this.input.keyboard.on('keydown-SPACE',()=>this.pause());
  this.input.keyboard.on('keydown-Q',()=>this.activateCharge());this.input.keyboard.on('keydown-E',()=>this.activateGuard());this.input.keyboard.on('keydown-R',()=>this.upgradeWeapons());this.input.keyboard.on('keydown-T',()=>this.upgradeArmor());
  this.say('Sınır karakolu hazır. İlk birliğini yetiştir!');
 }
 paintLand(){
  const map=LEVELS[(this.level-1)%LEVELS.length],g=this.add.graphics().setDepth(0);
  const night=[13,17,20].includes(this.level),water=[4,7,11,17].includes(this.level);
  // Atmospheric sky: layered dusk, sunlight and soft cloud banks.
  g.fillGradientStyle(map.sky,map.sky,night?0x30384a:map.horizon,night?0x30384a:map.horizon,1).fillRect(0,0,W,FLOOR+8);
  if(!night){
   const sunX=this.level%3===0?940:1000,sunY=126;
   g.fillStyle(0xffdba0,.055).fillCircle(sunX,sunY,150);
   g.fillStyle(0xffe3ad,.09).fillCircle(sunX,sunY,102);
   g.fillStyle(0xffe8c1,.86).fillCircle(sunX,sunY,42);
   g.fillStyle(0xffffff,.16).fillEllipse(245,105,190,25).fillEllipse(300,96,130,18);
   g.fillStyle(0xffffff,.12).fillEllipse(690,170,220,22).fillEllipse(748,163,135,16);
   // Moving cloud wisps add life without distracting from the battle.
   for(let i=0;i<3;i++){
    const cloud=this.add.container(180+i*390,90+(i%2)*72).setDepth(1);
    const cg=this.add.graphics();cg.fillStyle(0xf5e8d0,.12).fillEllipse(0,0,120,19).fillEllipse(-28,-5,58,17).fillEllipse(30,-4,65,16);
    cloud.add(cg);this.tweens.add({targets:cloud,x:cloud.x+(i%2?90:-90),duration:18000+i*3600,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});
   }
  }else{
   g.fillStyle(0xe5edf5,.09).fillCircle(1010,112,108);g.fillStyle(0xe8eff7,.9).fillCircle(1010,112,43);
   g.fillStyle(0xb6c6d8,.45).fillCircle(996,99,8);g.fillStyle(0xb6c6d8,.3).fillCircle(1028,125,6);
  }
  // Distant ridges and a layered valley horizon.
  g.fillStyle(map.mountain).fillTriangle(-100,FLOOR,135,205,395,FLOOR).fillTriangle(190,FLOOR,480,238,765,FLOOR).fillTriangle(585,FLOOR,910,176,1220,FLOOR).fillTriangle(1000,FLOOR,1190,240,1390,FLOOR);
  g.fillStyle(map.far).fillTriangle(-70,FLOOR,220,315,500,FLOOR).fillTriangle(350,FLOOR,665,295,960,FLOOR).fillTriangle(780,FLOOR,1085,290,1370,FLOOR);
  g.fillStyle(0xffffff,.09).fillTriangle(98,246,135,205,179,251).fillTriangle(438,281,480,238,524,282).fillTriangle(860,220,910,176,958,222);
  if(this.level===2||this.level===6){for(const [x,y] of [[135,260],[480,292],[910,230]]){g.fillStyle(0xe8eeee,.9).fillTriangle(x-48,y+34,x,y-48,x+48,y+34);g.fillStyle(0xffffff,.55).fillTriangle(x-23,y+5,x,y-48,x+18,y+5);}}
  if(this.level===3||this.level===9){for(const x of [105,350,660,930,1160]){g.fillStyle(0x694536).fillTriangle(x-76,FLOOR,x,FLOOR-188,x+80,FLOOR);g.fillStyle(0xb27b55,.5).fillTriangle(x-28,FLOOR-25,x,FLOOR-145,x+33,FLOOR-25);}}
  // A distant Ottoman-inspired settlement gives each battlefield a sense of place.
  const town=this.add.graphics().setDepth(2);
  for(let i=0;i<13;i++){
   const x=18+i*101,h=40+(i*37+this.level*13)%52,w=48+(i%3)*10;
   town.fillStyle(i%2?0x4b5148:0x55554b,.72).fillRect(x,355-h,w,h);
   town.fillStyle(0x333b37,.8).fillTriangle(x-6,355-h,x+w/2,333-h,x+w+6,355-h);
   town.fillStyle(0x232d2c,.8).fillRoundedRect(x+w*.38,355-h+18,10,23,5);
   if(i%3===0){town.fillStyle(0x5a5548,.75).fillEllipse(x+w/2,355-h,34,15);town.fillStyle(0x554d42,.8).fillRect(x+w/2-3,355-h-17,6,18);}
   if(i%4===1){town.fillStyle(0x4a5049,.8).fillRect(x+w-4,355-h-34,5,36);town.fillStyle(0x5c6258,.8).fillTriangle(x+w-11,355-h-34,x+w-2,355-h-54,x+w+7,355-h-34);}
  }
  // Distant walls and watchtowers, varied by stage.
  const wallY=365;
  town.fillStyle(0x343f3a,.55).fillRect(0,wallY, W,13);
  for(let i=0;i<18;i++){const x=i*76;town.fillStyle(0x50564d,.72).fillRect(x,wallY-9,35,22);town.fillStyle(0x414a43,.75).fillRect(x+4,wallY-16,8,9);town.fillStyle(0x414a43,.75).fillRect(x+22,wallY-16,8,9);}
  for(const x of [180,560,900,1160]){town.fillStyle(0x4b5149,.82).fillRect(x,wallY-72,25,85);town.fillStyle(0x5d6257,.86).fillTriangle(x-8,wallY-72,x+12,wallY-99,x+33,wallY-72);town.fillStyle(0x202a28,.9).fillRoundedRect(x+8,wallY-49,9,19,5);}
  // Water and coastal structures on maritime stages.
  if(water){
   g.fillGradientStyle(0x477d91,0x477d91,0x294e60,0x294e60,1).fillRect(0,340,W,110);
   for(let i=0;i<17;i++){const x=(i*83+this.level*17)%W,y=354+(i*19)%82;g.lineStyle(2,0xdce8e2,.2).lineBetween(x,y,x+42+(i%3)*12,y);}
   for(const x of [150,450,820,1110]){g.fillStyle(0x4b3929,.9).fillRect(x,303,8,55);g.fillStyle(0x9b493b,.9).fillTriangle(x+8,305,x+8,340,x+58,322);g.fillStyle(0x6a5338,.9).fillTriangle(x-24,359,x+4,333,x+32,359);}
  }
  // Ground: layered soil, a broad worn road and distinct lanes.
  g.fillGradientStyle(map.ground,map.ground,0x28372e,0x28372e,1).fillRect(0,FLOOR,W,H-FLOOR);
  g.fillStyle(0x171f1b,.24).fillEllipse(640,FLOOR+30,1160,108);
  g.fillStyle(map.path,.96).fillEllipse(640,FLOOR+31,1100,103);
  g.fillStyle(map.detail,.18).fillEllipse(640,FLOOR+22,910,56);
  g.fillStyle(0xffffff,.07).fillEllipse(640,FLOOR+5,820,12);
  for(let i=0;i<7;i++){
   const x=110+i*176,y=FLOOR+18+(i%3)*20;
   g.fillStyle(0x3a3028,.25).fillEllipse(x,y+6,58,12);
   g.fillStyle(i%2?0xb6a17d:0x706b58,.7).fillEllipse(x,y,Phaser.Math.Between(18,34),Phaser.Math.Between(7,12));
   g.fillStyle(0xe1d1ae,.32).fillEllipse(x-5,y-3,10,3);
  }
  // Five clear marching lanes, with fine dashed separators.
  for(let lane=0;lane<LANES.length;lane++){
   const y=FLOOR+LANES[lane]+8;
   g.lineStyle(1,0xf0dfb8,.13).lineBetween(210,y,1010,y);
   for(let x=230;x<1010;x+=54){g.fillStyle(0xf0dfb8,.17).fillCircle(x,y,1.35);}
  }
  // Foreground grass tufts, scrub and small rocks.
  for(let i=0;i<150;i++){
   const x=(i*83+this.level*29)%W,y=FLOOR+12+(i*37)%245;
   const h=4+(i*11)%10;
   g.lineStyle(1,i%5?0x344d32:map.detail,.32+(i%3)*.1).lineBetween(x,y,x+((i%3)-1)*4,y-h);
  }
  for(let i=0;i<45;i++){
   const x=(i*137+51)%W,y=FLOOR+24+(i*53)%224;
   g.fillStyle(i%2?0x2d392f:0x8e886e,.25).fillEllipse(x,y,4+(i%4)*2,2);
  }
  // Mid-ground trees with individually layered foliage.
  const forest=this.level%5===2||this.level%5===4;
  const trees=forest?[[245,1.15],[335,1.05],[445,1.2],[700,1.15],[835,1.1],[980,1.2],[1100,1.05]]:[[320,.8],[415,.95],[720,.9],[815,1.05],[930,.82],[1010,.88]];
  for(const [x,scale] of trees){
   const trunk=54*scale,cy=FLOOR-trunk;
   g.fillStyle(0x1d2822,.38).fillEllipse(x+5,FLOOR-3,48*scale,12);
   g.fillStyle(0x382e25).fillRoundedRect(x-5,FLOOR-trunk,10,trunk,3);
   g.fillStyle(0x1f3b2d).fillEllipse(x,cy-22*scale,67*scale,68*scale);
   g.fillStyle(this.level%5===0?0x4b5145:0x315a3e).fillEllipse(x-17*scale,cy-35*scale,43*scale,49*scale);
   g.fillStyle(this.level%5===0?0x667052:0x56804f).fillEllipse(x+15*scale,cy-39*scale,38*scale,44*scale);
   g.fillStyle(0x9ba86c,.28).fillEllipse(x-12*scale,cy-49*scale,19*scale,15*scale);
  }
  // Broken fences, carts and stage-specific field dressing.
  for(const x of [500,520,540,560]){
   g.fillStyle(0x30271f,.9).fillRoundedRect(x,FLOOR-18,34,10,3);
   g.fillStyle(0x9a754b,.95).fillRoundedRect(x+2,FLOOR-17,30,6,2);
   g.lineStyle(2,0x4a3626).lineBetween(x+7,FLOOR-14,x+27,FLOOR-14);
  }
  if(this.level%4===0){
   for(let i=0;i<4;i++){const x=270+i*205;g.fillStyle(0x45382b,.92).fillRoundedRect(x,492,58,38,4);g.fillStyle(0x8c704d,.9).fillRect(x+6,498,46,7);g.fillStyle(0x302a24,.9).fillCircle(x+13,533,7).fillCircle(x+45,533,7);}
  }
  // Small standards on both sides mark the battlefront.
  for(const x of [300,980]){
   g.fillStyle(0x342a22,.9).fillRect(x,285,4,95);
   g.fillStyle(0x9b493b,.95).fillTriangle(x+4,290,x+4,324,x+48,307);
   g.fillStyle(0xd5b56e,.9).fillCircle(x+4,285,3);
  }
  // Ambient birds in daylight.
  if(!night){
   for(let i=0;i<4;i++){
    const bird=this.add.graphics().setDepth(4);bird.lineStyle(2,0x29353a,.45).beginPath().moveTo(0,0).lineTo(7,-4).lineTo(14,0).moveTo(14,0).lineTo(21,-4).lineTo(28,0).strokePath();
    bird.setPosition(220+i*75,145+(i%2)*32);this.tweens.add({targets:bird,x:bird.x+110,duration:11000+i*1700,repeat:-1,ease:'Sine.easeInOut'});
   }
  }
 }

  nightAmbience(){
  if(!this.isNight)return;
  // Karanlık katman araziyi örter; askerler, kaleler ve arayüz net kalır.
  this.add.rectangle(640,225,W,450,0x071326,.38).setDepth(2);
  const sky=this.add.graphics().setDepth(3);
  sky.fillStyle(0xdce8f3,.12).fillCircle(980,104,74);
  sky.fillStyle(0xe7edf2,.96).fillCircle(980,104,43);
  sky.fillStyle(0xc5d5e5,.55).fillCircle(966,91,7);
  sky.fillStyle(0xc5d5e5,.38).fillCircle(994,116,5);
  for(let i=0;i<46;i++){
   const x=(i*173+47)%1260+10,y=22+(i*67)%275,r=i%7===0?2.3:1.25;
   const star=this.add.circle(x,y,r,0xe5edfa,.72).setDepth(4);
   this.tweens.add({targets:star,alpha:{from:.22,to:.9},scale:{from:.75,to:1.35},duration:900+(i%5)*260,yoyo:true,repeat:-1,delay:i*23});
  }
  // Sis, savaş hattının gerisinde ağır ağır akar.
  for(let i=0;i<3;i++){
   const mist=this.add.ellipse(220+i*390,424+(i%2)*24,420,30,0xb9c9d0,.075).setDepth(18);
   this.tweens.add({targets:mist,x:mist.x+(i%2?150:-150),alpha:{from:.035,to:.11},duration:6200+i*900,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});
  }
  // Kale yolundaki meşaleler ışık ve alev titreşimiyle canlanır.
  for(const x of [205,455,825,1080]){
   const glow=this.add.circle(x,FLOOR-68,30,0xffa64d,.16).setDepth(16);
   const pole=this.add.graphics().setDepth(17);
   pole.fillStyle(0x38291f,1).fillRoundedRect(x-3,FLOOR-72,6,36,2);
   pole.fillStyle(0xb58a52,1).fillRect(x-5,FLOOR-74,10,5);
   const flame=this.add.triangle(x,FLOOR-83,0,-13,8,9,-8,9,0xffb34f,1).setDepth(18);
   const core=this.add.circle(x,FLOOR-82,4,0xffe2a0,.95).setDepth(19);
   this.tweens.add({targets:glow,alpha:{from:.1,to:.32},scale:{from:.85,to:1.28},duration:420+(x%3)*90,yoyo:true,repeat:-1});
   this.tweens.add({targets:flame,scaleY:{from:.82,to:1.18},scaleX:{from:.9,to:1.12},angle:{from:-5,to:5},duration:170+(x%4)*25,yoyo:true,repeat:-1});
   this.tweens.add({targets:core,alpha:{from:.55,to:1},duration:230,yoyo:true,repeat:-1});
  }
  for(let i=0;i<12;i++){
   const x=80+(i*97)%1120,y=365+(i*31)%145;
   const mote=this.add.circle(x,y,2,i%3===0?0xffd98c:0x9ed8b7,.72).setDepth(20);
   this.tweens.add({targets:mote,x:x+Phaser.Math.Between(-45,45),y:y-Phaser.Math.Between(18,55),alpha:0,duration:1800+(i%4)*400,repeat:-1,yoyo:true,delay:i*110});
  }
 }

 decor(){
  const g=this.add.graphics();
  const forest=this.level%5===2||this.level%5===4;const trees=forest?[[250,1.2],[340,1.1],[450,1.25],[700,1.2],[835,1.15],[980,1.25],[1100,1.1]]:[[325,.8],[415,1],[720,.9],[815,1.1],[930,.85],[1010,.9]];
  const landmarkCount=2+(this.level%5);for(let i=0;i<landmarkCount;i++){const x=105+i*(1060/Math.max(1,landmarkCount-1)),h=26+((this.level*19+i*27)%68);if(this.level%4===0){g.fillStyle(0x4d5148,.9).fillRect(x,FLOOR-h,18,h);g.fillStyle(0x9c8b6a,.7).fillTriangle(x-8,FLOOR-h,x+9,FLOOR-h-18,x+26,FLOOR-h);}else if(this.level%4===1){g.fillStyle(0x4a3929,.9).fillRect(x,FLOOR-h,7,h);g.fillStyle(0x9a493b,.85).fillTriangle(x+7,FLOOR-h,x+7,FLOOR-h+26,x+37,FLOOR-h+12);}else if(this.level%4===2){g.fillStyle(0x314e3d,.9).fillTriangle(x-17,FLOOR,x,FLOOR-h-18,x+17,FLOOR);g.fillStyle(0x5b7650,.75).fillTriangle(x-10,FLOOR-10,x,FLOOR-h,x+10,FLOOR-10);}else{g.fillStyle(0x7a735f,.9).fillEllipse(x,FLOOR-7,35+(i%2)*12,15);g.fillStyle(0xb2a88d,.55).fillEllipse(x-5,FLOOR-11,14,5);}}
  for(const [x,scale] of trees){
   const trunk=50*scale,cy=FLOOR-trunk;
   g.fillStyle(0x2c3028).fillRoundedRect(x-6,FLOOR-trunk,12,trunk,3);
   g.fillStyle(0x1e392f).fillEllipse(x,cy-22*scale,65*scale,64*scale);
   g.fillStyle(this.level%5===0?0x4b5548:0x315c43).fillEllipse(x-17*scale,cy-35*scale,42*scale,49*scale);
   g.fillStyle(this.level%5===0?0x62674f:0x568052).fillEllipse(x+15*scale,cy-39*scale,37*scale,44*scale);
   g.fillStyle(0x91a06a,.35).fillEllipse(x-11*scale,cy-48*scale,19*scale,16*scale);
  }
  // Low rocks, shrubs and grass clumps add scale to the battlefield.
  for(const [x,y] of [[270,535],[470,543],[680,538],[860,545],[1020,532]]){
   g.fillStyle(0x29332c,.45).fillEllipse(x,y+7,45,13);g.fillStyle(0x77735b,.9).fillEllipse(x,y,35,14);g.fillStyle(0xa69a76,.65).fillEllipse(x-6,y-3,17,6);
  }
  for(let i=0;i<22;i++){const x=35+i*56,y=Phaser.Math.Between(538,558);g.lineStyle(2,0x304c34,.8).lineBetween(x,y,x-4,y-9);g.lineStyle(2,0x476c3d,.8).lineBetween(x,y,x+5,y-11);}
  // Small timber barricade details.
  for(const x of [500,520,540]){g.fillStyle(0x352b22).fillRoundedRect(x,FLOOR-18,34,10,3);g.fillStyle(0x98734a).fillRoundedRect(x+2,FLOOR-17,30,6,2);g.lineStyle(2,0x4a3626).lineBetween(x+7,FLOOR-14,x+27,FLOOR-14);}
 }

 castle(x,enemy){
  const c=this.add.container(x,FLOOR).setDepth(10),g=this.add.graphics();
  const wall=enemy?0x75635b:0x92958a,light=enemy?0xb09280:0xc8c3ad,shade=enemy?0x453a35:0x4a5149,roof=enemy?0x713d38:0x31566a;
  // Broad shadow and foundation stones.
  g.fillStyle(0x101815,.48).fillEllipse(84,3,282,34);
  g.fillStyle(0x262d29,1).fillRoundedRect(-28,-185,242,177,7);
  g.fillStyle(shade,1).fillRoundedRect(-22,-190,232,166,5);
  g.fillStyle(wall,1).fillRect(-22,-190,226,160);
  g.fillStyle(light,.24).fillRect(-18,-186,216,8);
  // Individually laid masonry with alternating joints and corner blocks.
  for(let row=0;row<8;row++){
   const y=-176+row*19;
   g.lineStyle(1,shade,.52).lineBetween(-18,y,199,y);
   for(let col=0;col<7;col++){
    const xx=-13+col*32+(row%2?14:0);
    g.lineStyle(1,shade,.3).lineBetween(xx,y,xx,y+18);
    if((row+col)%4===0){g.fillStyle(light,.16).fillRect(xx+3,y+3,20,2);}
   }
  }
  for(let i=0;i<11;i++){
   g.fillStyle(i%2?light:wall,.85).fillRect(-23+i*21,-202,17,13);
   g.fillStyle(shade,.55).fillRect(-23+i*21,-189,17,2);
  }
  // Gatehouse: deep stone arch, timber doors, iron studs and raised threshold.
  g.fillStyle(shade,1).fillRoundedRect(42,-112,78,101,31);
  g.fillStyle(0x1c2422,1).fillRoundedRect(49,-105,64,94,28);
  g.fillStyle(enemy?0x704335:0x76543a,1).fillRoundedRect(57,-96,48,83,22);
  g.lineStyle(3,0xc6aa78,.82).strokeRoundedRect(57,-96,48,83,22);
  g.fillStyle(0x32251d,1).fillRoundedRect(62,-88,38,76,18);
  g.fillStyle(enemy?0x633a2d:0x79583c,1).fillRoundedRect(66,-83,30,70,15);
  g.lineStyle(2,0x3c2b21,.95).lineBetween(81,-82,81,-14);
  for(const y of [-70,-48,-27]){g.fillStyle(0xd5b777,.88).fillCircle(73,y,2);g.fillCircle(90,y,2);}
  g.fillStyle(0x40352b,1).fillRect(52,-13,60,5);
  // Two flanking towers with crenellations, tiled roofs and arrow slits.
  for(const tx of [-18,148]){
   g.fillStyle(0x282e2a,1).fillRect(tx-5,-229,65,229);
   g.fillStyle(wall,1).fillRect(tx-10,-235,62,225);
   g.fillStyle(light,.38).fillRect(tx-6,-231,8,213);
   for(let i=0;i<5;i++){g.fillStyle(wall,1).fillRect(tx-10+i*14,-250,10,17);g.fillStyle(shade,.45).fillRect(tx-10+i*14,-234,10,3);}
   g.fillStyle(roof,1).fillTriangle(tx-15,-235,tx+20,-291,tx+56,-235);
   g.fillStyle(0xd6c19a,.4).fillTriangle(tx-7,-236,tx+20,-282,tx+26,-236);
   g.fillStyle(0x202724,1).fillRoundedRect(tx+12,-202,15,36,7);
   g.fillStyle(0x3c3028,1).fillRoundedRect(tx+15,-199,9,29,5);
   g.fillStyle(0xd6b777,.8).fillRect(tx+17,-191,3,9);
   g.fillStyle(0x5b5548,.7).fillRect(tx+4,-222,35,3);
  }
  // Central keep, upper battlements and tall arched windows.
  g.fillStyle(shade,1).fillRect(29,-294,108,119);
  g.fillStyle(wall,1).fillRect(23,-300,108,119);
  g.fillStyle(light,.4).fillRect(28,-296,8,110);
  g.fillStyle(roof,1).fillTriangle(17,-300,77,-357,139,-300);
  g.fillStyle(0xd7c29b,.35).fillTriangle(31,-300,77,-345,82,-300);
  for(let i=0;i<5;i++){g.fillStyle(wall,1).fillRect(25+i*22,-315,15,16);}
  for(const [wx,wy] of [[45,-270],[91,-270],[68,-224],[111,-224]]){
   g.fillStyle(0x1c2724,1).fillRoundedRect(wx,wy,13,25,7);
   g.fillStyle(0xe5c98d,.85).fillRect(wx+5,wy+5,3,11);
   g.fillStyle(0x7b674b,.9).fillRect(wx+2,wy+20,9,2);
  }
  // Stone quoins and a royal standard.
  for(let i=0;i<9;i++){g.fillStyle(i%2?light:wall,.95).fillRect(-20+i*25,-202,15,13);}
  g.fillStyle(0x40352b,1).fillRect(75,-410,5,103);
  g.fillStyle(enemy?0xb34b3e:0x2f6e91,1).fillTriangle(80,-407,80,-362,143,-385);
  g.fillStyle(0xe0c27e,.95).fillCircle(77,-413,4);
  g.fillStyle(0xe3ca8b,.7).fillTriangle(77,-415,73,-427,81,-427);
  // Health bar mounted on a separate plaque.
  c.add(g);
  c.setScale((enemy?1+(this.level-1)*.012:1)*1.12,enemy?1+(this.level-1)*.012:1);
  c.add(this.add.text(85,-432,enemy?'DÜŞMAN KALESİ':'AKINCI KALESİ',{fontFamily:'Georgia',fontSize:'15px',fontStyle:'bold',color:'#fff0cf',stroke:'#29231d',strokeThickness:5}).setOrigin(.5));
  const plaque=this.add.graphics();plaque.fillStyle(0x151c1a,.92).fillRoundedRect(-6,-17,220,23,5);plaque.lineStyle(1,0xd4b87e,.75).strokeRoundedRect(-6,-17,220,23,5);c.add(plaque);
  const bar=this.add.graphics();this.paintBar(bar,1,enemy);c.add(bar);if(enemy)this.enemyBar=bar;else this.playerBar=bar;return c;
 }

  paintBar(g,r,enemy){g.clear();g.fillStyle(0x241f1a).fillRoundedRect(0,0,204,15,5);g.fillStyle(enemy?0xb54c40:0x77a95d).fillRoundedRect(3,3,198*Math.max(0,r),9,3);g.lineStyle(1,0xd5bd89).strokeRoundedRect(0,0,204,15,5);}
 hud(){
  const panel=(x,y,w,h)=>{const p=this.add.graphics().setDepth(110);p.fillStyle(0x101a20,.96).fillRoundedRect(x,y,w,h,13);p.fillStyle(0xffffff,.035).fillRoundedRect(x+5,y+5,w-10,22,7);p.lineStyle(2,0xc4a36b,.92).strokeRoundedRect(x,y,w,h,13);p.lineStyle(1,0x6b7a6b,.35).strokeRoundedRect(x+5,y+5,w-10,h-10,9);};
  panel(18,14,310,68);panel(952,14,310,68);panel(350,14,580,68);
  this.goldText=this.add.text(36,24,'✦ '+this.gold+' AKÇE',{fontSize:'22px',fontStyle:'bold',color:'#f8d98f',stroke:'#1a1b16',strokeThickness:2}).setDepth(112);
  this.foodText=this.add.text(38,55,'ERZAK  '+this.food,{fontSize:'14px',fontStyle:'bold',color:'#e0e8d4'}).setDepth(112);
  this.gemsText=this.add.text(177,55,'◆ '+this.gems+' ZÜMRÜT',{fontSize:'13px',fontStyle:'bold',color:'#8fe2c0'}).setDepth(112);
  this.waveText=this.add.text(1105,26,'DALGA 1',{fontSize:'21px',fontStyle:'bold',color:'#f5dda0'}).setOrigin(.5).setDepth(112);
  this.enemyHint=this.add.text(1105,55,'Düşman keşifte',{fontSize:'13px',color:'#f0d2c5'}).setOrigin(.5).setDepth(112);
  this.ageText=this.add.text(640,25,'ÇAĞ I • SINIR BEYLİĞİ',{fontSize:'17px',fontStyle:'bold',color:'#fff0ce'}).setOrigin(.5).setDepth(112);
  this.stageText=this.add.text(640,53,LEVELS[(this.level-1)%LEVELS.length].name+'  •  BÖLÜM '+this.level+'/20',{fontSize:'12px',fontStyle:'bold',color:'#d7c29a',letterSpacing:1.5}).setOrigin(.5).setDepth(112);
  if(this.isNight)this.nightText=this.add.text(640,146,'AY IŞIĞINDA SEFER  •  HER 4. DALGA GECE BASKINI',{fontSize:'11px',fontStyle:'bold',color:'#c9d9ef',stroke:'#101b2a',strokeThickness:3}).setOrigin(.5).setDepth(112);
  this.actionButton(360,'HÜCUM','Q',()=>this.activateCharge());this.actionButton(490,'SİPER','E',()=>this.activateGuard());this.actionButton(620,'SİLAH USTASI','R',()=>this.upgradeWeapons());this.actionButton(750,'ZIRH USTASI','T',()=>this.upgradeArmor());
  this.toast=this.add.text(640,188,'',{fontSize:'18px',fontStyle:'bold',color:'#fff4d8',stroke:'#30271e',strokeThickness:4,backgroundColor:'#182329',padding:{x:18,y:9}}).setOrigin(.5).setDepth(210).setAlpha(0);
 }

  actionButton(x,label,key,fn){
  const c=this.add.container(x,100).setDepth(120),g=this.add.graphics();g.fillStyle(0x17272b,.98).fillRoundedRect(0,0,122,42,8);g.fillStyle(0xffffff,.04).fillRoundedRect(4,4,114,13,4);g.lineStyle(1.5,0xc6a66e).strokeRoundedRect(0,0,122,42,8);const t=this.add.text(61,12,label,{fontSize:'12px',fontStyle:'bold',color:'#fff0ce'}).setOrigin(.5);const k=this.add.text(61,29,key,{fontSize:'13px',color:'#d9c69e'}).setOrigin(.5);const hit=this.add.rectangle(61,21,122,42,0xffffff,0).setInteractive({useHandCursor:true}).on('pointerdown',fn);c.add([g,t,k,hit]);
 }
 button(x,w,label,cost,fn){
  const c=this.add.container(x,632).setDepth(120),g=this.add.graphics();
  g.fillStyle(0x202c31,.98).fillRoundedRect(0,0,w,62,9);g.lineStyle(2,0xb18c52).strokeRoundedRect(0,0,w,62,9);g.fillStyle(0x35463e,.7).fillRoundedRect(4,4,w-8,25,6);
  const t=this.add.text(w/2,17,label,{fontSize:'17px',fontStyle:'bold',color:'#fff0ce'}).setOrigin(.5),s=this.add.text(w/2,43,cost,{fontSize:'14px',color:'#e0e6dc'}).setOrigin(.5);
  const hit=this.add.rectangle(w/2,31,w,62,0xffffff,0).setInteractive({useHandCursor:true}).on('pointerdown',fn);c.add([g,t,s,hit]);
 }
 controls(){
  this.armoryToggle=this.add.container(1090,585).setDepth(145);
  const bg=this.add.graphics();bg.fillStyle(0x8d4436,.98).fillRoundedRect(-112,-16,224,32,8);bg.lineStyle(1.5,0xe1bd80).strokeRoundedRect(-112,-16,224,32,8);
  const label=this.add.text(0,0,'OCAĞI KAPAT  ▲',{fontSize:'12px',fontStyle:'bold',color:'#fff0d5'}).setOrigin(.5);
  const hit=this.add.rectangle(0,0,224,32,0xffffff,0).setInteractive({useHandCursor:true});
  this.armoryToggle.add([bg,label,hit]);this.armoryToggleLabel=label;
  this.add.text(1236,100,'Ⅱ',{fontSize:'26px',fontStyle:'bold',color:'#f6e4bd',backgroundColor:'#202b31',padding:{x:11,y:4}}).setOrigin(1,0).setDepth(140).setInteractive({useHandCursor:true}).on('pointerdown',()=>this.pause());
 }
 toggleArmory(){this.armoryOpen=!this.armoryOpen;if(this.armoryOpen)this.drawArmory();else{this.armoryLayer?.destroy(true);this.armoryLayer=null;}this.armoryToggleLabel?.setText(this.armoryOpen?'OCAĞI KAPAT  ▲':'OCAĞI AÇ  ▼');}

 drawArmoryIcon(g,kind,color){
  g.lineStyle(3,color,1);g.fillStyle(color,1);
  if(kind==='sword'){g.fillRoundedRect(5,14,12,20,3);g.lineBetween(3,28,20,11);g.lineBetween(0,20,12,32);g.lineBetween(1,34,9,26);}
  else if(kind==='bow'){g.beginPath();g.moveTo(8,5);g.lineTo(22,18);g.lineTo(8,31);g.strokePath();g.lineBetween(8,5,8,31);g.lineBetween(7,18,29,18);g.fillTriangle(29,18,23,14,23,22);}
  else if(kind==='horse'){g.fillEllipse(14,18,19,13);g.fillTriangle(14,17,19,2,25,17);g.fillCircle(23,7,5);g.lineBetween(22,3,26,0);g.lineBetween(17,25,15,32);g.lineBetween(8,24,6,32);}
  else if(kind==='levent'){g.fillEllipse(15,13,17,17);g.lineBetween(15,22,15,34);g.lineBetween(15,13,5,5);g.lineBetween(15,13,25,5);g.fillCircle(15,13,4);}
  else if(kind==='janissary'){g.fillEllipse(15,19,22,13);g.fillRoundedRect(7,8,16,10,4);g.fillTriangle(9,8,15,0,21,8);g.lineBetween(15,1,23,0);}
  else if(kind==='serdengeci'){g.lineBetween(4,30,25,7);g.lineBetween(3,8,26,30);g.lineBetween(1,25,9,33);g.lineBetween(20,3,29,11);g.lineBetween(1,3,9,11);g.lineBetween(21,25,29,33);}
  else if(kind==='akinji'){g.fillTriangle(3,29,15,4,27,29);g.lineBetween(15,5,15,34);g.lineBetween(15,10,27,3);g.fillTriangle(27,3,21,4,25,10);}
  else if(kind==='topcu'){g.fillCircle(9,26,7);g.fillCircle(25,26,7);g.lineBetween(8,19,25,10);g.lineBetween(20,7,30,2);g.lineBetween(13,21,25,21);}
  else if(kind==='humbaraci'){g.fillCircle(15,18,9);g.lineBetween(15,2,15,7);g.lineBetween(15,29,15,34);g.lineBetween(0,18,5,18);g.lineBetween(25,18,31,18);g.lineBetween(5,7,9,11);g.lineBetween(22,25,27,30);}
  else if(kind==='barracks'){g.fillRect(5,15,22,17);g.fillTriangle(2,15,16,3,30,15);g.fillRect(13,22,7,10);}
  else if(kind==='tower'){g.fillRect(7,12,18,20);g.fillRect(3,8,7,6);g.fillRect(12,8,7,6);g.fillRect(21,8,7,6);g.fillTriangle(5,8,16,0,27,8);}
  else if(kind==='farm'){g.lineBetween(15,32,15,7);g.lineBetween(15,15,6,8);g.lineBetween(15,20,25,11);g.lineBetween(6,8,3,13);g.lineBetween(25,11,28,16);g.lineBetween(15,25,7,20);g.lineBetween(15,27,24,21);}
  else if(kind==='stable'){g.fillRect(4,13,24,19);g.fillTriangle(2,13,16,3,30,13);g.fillRect(12,21,8,11);g.fillCircle(24,25,3);}
 }

 drawArmory(){
  this.armoryLayer?.destroy(true);this.armoryMaskShape?.destroy();
  const root=this.armoryLayer=this.add.container(0,0).setDepth(135);
  const panel=this.add.graphics();
  panel.fillStyle(0x070d11,1).fillRoundedRect(28,570,1224,134,14);
  panel.lineStyle(3,0xf0cc87,1).strokeRoundedRect(28,570,1224,134,14);
  panel.fillStyle(0x8d4436,1).fillRoundedRect(42,580,5,25,2);
  root.add(panel);
  root.add(this.add.text(58,575,'OCAK',{fontFamily:'Georgia',fontSize:'23px',fontStyle:'bold',color:'#fff0c9',stroke:'#000000',strokeThickness:2}));
  root.add(this.add.text(58,602,'BİRLİK VE İNŞAAT TEŞKİLATI',{fontSize:'10px',fontStyle:'bold',letterSpacing:1.2,color:'#f2d9a9',stroke:'#000000',strokeThickness:1}));
  const tabs=this.add.container(310,577);root.add(tabs);
  const viewport={x:42,y:610,w:1196,h:88};
  const strip=this.add.container(viewport.x,viewport.y);root.add(strip);
  const maskShape=this.armoryMaskShape=this.make.graphics({x:0,y:0,add:false});
  maskShape.fillStyle(0xffffff).fillRect(viewport.x,viewport.y,viewport.w,viewport.h);
  strip.setMask(maskShape.createGeometryMask());
  const selected=this.armoryTab||'units';
  const drawTab=(label,x,active,fn)=>{
   const bg=this.add.graphics();
   bg.fillStyle(active?0x8d4436:0x202d32,1).fillRoundedRect(x,0,116,29,6);
   bg.lineStyle(1,active?0xe0bd83:0x66716b,.9).strokeRoundedRect(x,0,116,29,6);
   const t=this.add.text(x+58,14,label,{fontSize:'13px',fontStyle:'bold',color:active?'#ffffff':'#f0e5d0',stroke:'#000000',strokeThickness:1}).setOrigin(.5);
   const hit=this.add.rectangle(x+58,14,116,29,0xffffff,0).setInteractive({useHandCursor:true}).on('pointerup',fn);
   tabs.add([bg,t,hit]);
  };
  drawTab('ASKERLER',0,selected==='units',()=>{this.armoryTab='units';this.armoryScroll=0;this.drawArmory();});
  drawTab('YAPILAR',124,selected==='buildings',()=>{this.armoryTab='buildings';this.armoryScroll=0;this.drawArmory();});
  drawTab('PAKETLER',248,selected==='packs',()=>{this.armoryTab='packs';this.armoryScroll=0;this.drawArmory();});
  const card=(x,w,title,detail,locked,fn,iconColor,kind,subline)=>{
   const box=this.add.container(x,0),g=this.add.graphics();
   g.fillStyle(locked?0x20272a:0x263a32,.99).fillRoundedRect(0,0,w,88,9);
   g.lineStyle(1.5,locked?0x625f57:0xb18c52,.95).strokeRoundedRect(0,0,w,88,9);
   g.fillStyle(locked?0x4d4b45:iconColor,.95).fillRoundedRect(8,8,56,70,7);
   g.fillStyle(0x101a1d,.48).fillRoundedRect(11,11,50,64,5);
   const emblem=this.add.graphics();this.drawArmoryIcon(emblem,kind,locked?0x8a877e:iconColor);emblem.setPosition(21,32);emblem.setScale(1.22);
   const titleText=this.add.text(72,8,title,{fontSize:'15px',fontStyle:'bold',color:locked?'#e2ddd2':'#fff4d8',stroke:'#080d0f',strokeThickness:1,wordWrap:{width:w-82},lineSpacing:1}).setOrigin(0,0);
   const detailText=this.add.text(72,35,detail,{fontSize:'12px',fontStyle:'bold',color:locked?'#e0d9ca':'#fff0d5',stroke:'#080d0f',strokeThickness:1,wordWrap:{width:w-82},lineSpacing:2});
   detailText.setOrigin(0,0);
   const foot=this.add.text(72,69,subline,{fontSize:'10px',fontStyle:'bold',color:locked?'#d0c8b9':'#f2d18d',stroke:'#080d0f',strokeThickness:1}).setOrigin(0,0);
   box.add([g,emblem,titleText,detailText,foot]);
   if(selected==='units'&&TYPES[kind]){
    // Portre artık kartın çocuğu: kart kaydığında asker resmi de onunla birlikte gider.
    emblem.setAlpha(0);
    const portrait=this.soldier(0,kind,false,1,2);
    portrait.setPosition(34,45).setScale(.43);
    portrait.meta.walk?.forEach(t=>t.stop());
    if(portrait.meta.body)this.tweens.killTweensOf(portrait.meta.body);
    box.add(portrait);
   }
   const hit=this.add.rectangle(w/2,44,w,88,0xffffff,0).setInteractive({useHandCursor:true}).on('pointerup',()=>{if(!this.armoryDragMoved)fn();});
   box.add(hit);strip.add(box);
  };
  if(selected==='units'){
   Object.entries(TYPES).sort(([ka],[kb])=>{const rank=k=>(k==='sword'||k==='bow')?3:(this.unlockedUnits[k]&&(this.reserves[k]??0)>0?2:(this.unlockedUnits[k]?1:0));return rank(kb)-rank(ka);}).forEach(([key,v],i)=>{
    const ok=!!this.unlockedUnits[key],n=this.reserves[key]??0,unlimited=key==='sword'||key==='bow';
    const available=unlimited||(ok&&n>0),detail=(unlimited?'Sınırsız asker • Akçe ile yetiştir':(available?'Yerleştirme hakkı: '+n:(ok?'Hak tükendi • Yeniden paket aç':'Paketlerden elde edilir')))+'\n'+(SPECIALS[key]||'ÖZEL SALDIRI');
    const foot=unlimited?'İŞE AL  •  '+v.cost+' AKÇE':(available?'YERLEŞTİR  •  ÜCRETSİZ':(ok?'HAK TÜKENDİ':'PAKETTEN ÇIKAR'));
    card(i*238,226,v.name,detail,!available,()=>{
     if(unlimited){this.recruit(key);return;}if(ok&&n){this.recruit(key);return;}this.armoryTab='packs';this.armoryScroll=0;this.drawArmory();this.say('Bu askeri elde etmek için bir paket aç.');
    },v.color,key,foot);
   });
  }else if(selected==='buildings'){
   STRUCTURES.forEach((v,i)=>{
    const ok=this.level>=v.unlock,n=this.structureStock[v.id]??0;
    const detail=ok?(n?'Kalan hak: '+n:'İnşa hakkı tükendi'):'Bölüm '+v.unlock+' itibarıyla açılır';
    const foot=ok?(n?'İNŞA ET  •  '+v.cost+' AKÇE':'YENİLE  •  '+v.cost*2+' AKÇE'):'KİLİTLİ';
    card(i*272,260,v.name,detail,!ok,()=>{
     if(!ok){this.say(v.unlock+'. bölümde açılacak.');return;}if(n){this.build(v.id);return;}
     const fee=v.cost*2;if(this.gold<fee){this.say(fee+' akçe gerekli.');return;}
     this.gold-=fee;this.structureStock[v.id]=Math.max(1,Math.ceil(v.stock/2));this.refresh();this.drawArmory();this.say(v.name+' hakkı yenilendi.');
    },0xc3a36b,v.id,foot);
   });
  }else{
   PACKS.forEach((p,i)=>{const chances=Object.entries(p.weights).filter(([,w])=>w>0).map(([k,w])=>({common:'Yaygın',rare:'Nadir',epic:'Destansı',legendary:'Efsanevi'}[k]+' %'+w)).join('  •  ');card(i*390,360,p.name,p.detail+'\n'+chances,false,()=>this.openPack(p),0x4c9a83,'sword','AÇ  •  '+p.cost+' ZÜMRÜT');});
  }
  const contentWidth=selected==='units'?Object.keys(TYPES).length*238:selected==='buildings'?STRUCTURES.length*272:PACKS.length*390;
  const maxScroll=Math.max(0,contentWidth-viewport.w);
  this.armoryScroll=Phaser.Math.Clamp(this.armoryScroll||0,0,maxScroll);
  strip.x=viewport.x-this.armoryScroll;
  // İnce kaydırma izi, içerikte ne kadar ilerlediğini gösterir.
  const track=this.add.graphics().setDepth(1);
  track.fillStyle(0x34413b,.95).fillRoundedRect(viewport.x,700,viewport.w,3,2);
  const thumbW=maxScroll>0?Math.max(76,viewport.w*viewport.w/contentWidth):viewport.w;
  const thumbX=viewport.x+(maxScroll>0?(this.armoryScroll/maxScroll)*(viewport.w-thumbW):0);
  track.fillStyle(0xd1ad70,1).fillRoundedRect(thumbX,697,thumbW,5,3);
  root.add(track);
  root.add(this.add.text(1218,578,'KAYDIR  ◀  ▶',{fontSize:'11px',fontStyle:'bold',color:'#fff0cf',stroke:'#000000',strokeThickness:1}).setOrigin(1,0));
  this.armoryPointerDown=false;this.armoryDragMoved=false;
  if(this.armoryPointerDownHandler)this.input.off('pointerdown',this.armoryPointerDownHandler);
  if(this.armoryPointerMoveHandler)this.input.off('pointermove',this.armoryPointerMoveHandler);
  if(this.armoryPointerUpHandler)this.input.off('pointerup',this.armoryPointerUpHandler);
  this.armoryPointerDownHandler=p=>{
   if(this.armoryOpen&&p.x>=viewport.x&&p.x<=viewport.x+viewport.w&&p.y>=viewport.y&&p.y<=viewport.y+viewport.h){
    this.tweens.killTweensOf(strip);
    this.armoryPointerDown=true;this.armoryDragMoved=false;this.armoryDragStartX=p.x;this.armoryStartScroll=this.armoryScroll;
    this.armoryLastX=p.x;this.armoryLastMoveAt=this.time.now;this.armoryVelocity=0;
   }
  };
  this.armoryPointerMoveHandler=p=>{
   if(!this.armoryOpen||!this.armoryPointerDown)return;
   const d=this.armoryDragStartX-p.x,step=p.x-this.armoryLastX,now=this.time.now,elapsed=Math.max(8,now-this.armoryLastMoveAt);
   if(Math.abs(d)>4)this.armoryDragMoved=true;
   this.armoryVelocity=(-step/elapsed)*16;
   this.armoryScroll=Phaser.Math.Clamp(this.armoryStartScroll+d,0,maxScroll);
   strip.x=viewport.x-this.armoryScroll;
   this.armoryLastX=p.x;this.armoryLastMoveAt=now;
   track.clear();track.fillStyle(0x34413b,.95).fillRoundedRect(viewport.x,700,viewport.w,3,2);
   const tx=viewport.x+(maxScroll>0?(this.armoryScroll/maxScroll)*(viewport.w-thumbW):0);
   track.fillStyle(0xd1ad70,1).fillRoundedRect(tx,697,thumbW,5,3);
  };
  this.armoryPointerUpHandler=()=>{
   if(this.armoryPointerDown&&this.armoryDragMoved&&Math.abs(this.armoryVelocity)>0.25){
    const destination=Phaser.Math.Clamp(this.armoryScroll+this.armoryVelocity*115,0,maxScroll);
    this.tweens.add({targets:strip,x:viewport.x-destination,duration:Math.min(520,180+Math.abs(this.armoryVelocity)*90),ease:'Cubic.easeOut',onUpdate:()=>{
     this.armoryScroll=viewport.x-strip.x;
     track.clear();track.fillStyle(0x34413b,.95).fillRoundedRect(viewport.x,700,viewport.w,3,2);
     const tx=viewport.x+(maxScroll>0?(this.armoryScroll/maxScroll)*(viewport.w-thumbW):0);
     track.fillStyle(0xd1ad70,1).fillRoundedRect(tx,697,thumbW,5,3);
    },onComplete:()=>{this.armoryScroll=destination;}});
   }
   this.armoryPointerDown=false;
   this.time.delayedCall(100,()=>{this.armoryDragMoved=false;});
  };
  this.input.on('pointerdown',this.armoryPointerDownHandler);
  this.input.on('pointermove',this.armoryPointerMoveHandler);
  this.input.on('pointerup',this.armoryPointerUpHandler);
  if(this.armoryWheelHandler)this.input.off('wheel',this.armoryWheelHandler);
  this.armoryWheelHandler=(p,objects,dx,dy)=>{
   if(!this.armoryOpen||p.y<viewport.y||p.y>viewport.y+viewport.h)return;
   const delta=Math.abs(dx)>Math.abs(dy)?dx:dy;
   this.tweens.killTweensOf(strip);
   const destination=Phaser.Math.Clamp(this.armoryScroll+delta*1.15,0,maxScroll);
   this.tweens.add({targets:strip,x:viewport.x-destination,duration:180,ease:'Sine.easeOut',onUpdate:()=>{
    this.armoryScroll=viewport.x-strip.x;
    track.clear();track.fillStyle(0x34413b,.95).fillRoundedRect(viewport.x,700,viewport.w,3,2);
    const tx=viewport.x+(maxScroll>0?(this.armoryScroll/maxScroll)*(viewport.w-thumbW):0);
    track.fillStyle(0xd1ad70,1).fillRoundedRect(tx,697,thumbW,5,3);
   },onComplete:()=>{this.armoryScroll=destination;}});
  };
  this.input.on('wheel',this.armoryWheelHandler);
 }
 makeBuilding(type,x,row=0){
  const baseY=FLOOR-3-row*100,c=this.add.container(x,baseY).setDepth(row?7:9),g=this.add.graphics();
  g.fillStyle(0x111914,.35).fillEllipse(0,2,130,18);
  g.fillStyle(0x252c27,.95).fillRoundedRect(-54,-13,108,14,3);
  g.fillStyle(0x9a8b70,.8).fillRect(-49,-12,98,4);
  if(type==='barracks'){
   // Timber barracks with a stone footing, roof tiles and a lit command doorway.
   g.fillStyle(0x51483a,1).fillRect(-47,-68,94,57);g.fillStyle(0x8a7656,1).fillRect(-43,-64,86,49);
   g.fillStyle(0x4c3a2b,1).fillTriangle(-55,-63,0,-116,55,-63);g.fillStyle(0x9a754b,1).fillTriangle(-45,-64,0,-106,45,-64);
   for(let i=0;i<7;i++){const y=-101+i*6;g.lineStyle(1,0x5d442d,.65).lineBetween(-39+i*0,-0+y,-34,y+3);}
   g.fillStyle(0x352d26,1).fillRoundedRect(-13,-43,26,31,8);g.fillStyle(0xb68e58,.9).fillRoundedRect(-3,-41,6,29,2);
   g.fillStyle(0x1e2824,1).fillRoundedRect(-34,-52,12,18,5);g.fillStyle(0xf0c982,.85).fillRect(-29,-47,3,8);
   g.fillStyle(0x1e2824,1).fillRoundedRect(22,-52,12,18,5);g.fillStyle(0xf0c982,.85).fillRect(27,-47,3,8);
   g.fillStyle(0x9b4438,1).fillRect(-39,-60,12,12);g.fillStyle(0xd2b16d,1).fillCircle(-33,-54,2);
   g.lineStyle(4,0x493426,1).lineBetween(-43,-62,-43,-13);g.lineBetween(43,-62,43,-13);
   for(let i=0;i<5;i++){g.lineStyle(1,0x3b3025,.8).lineBetween(-40+i*20,-62,-40+i*20,-14);}
  }else if(type==='tower'){
   // Stone watchtower with a crenellated crown and an elevated archer platform.
   g.fillStyle(0x424844,1).fillRect(-27,-100,54,88);g.fillStyle(0x9b9b8e,1).fillRect(-22,-96,44,81);
   g.fillStyle(0xd1c7aa,.35).fillRect(-18,-92,6,72);
   for(let row=0;row<5;row++){const y=-85+row*14;g.lineStyle(1,0x59605a,.7).lineBetween(-21,y,21,y);g.lineStyle(1,0x59605a,.55).lineBetween(-6,y,-6,y+12);g.lineBetween(11,y,11,y+12);}
   g.fillStyle(0x333b37,1).fillRect(-34,-104,68,9);g.fillStyle(0xaaa898,1).fillRect(-32,-111,12,12);g.fillRect(-6,-111,12,12);g.fillRect(20,-111,12,12);
   g.fillStyle(0x5b5147,1).fillTriangle(-34,-104,0,-139,34,-104);g.fillStyle(0x9b6848,1).fillTriangle(-23,-105,0,-130,23,-105);
   g.fillStyle(0x1e2926,1).fillRoundedRect(-8,-70,16,24,7);g.fillStyle(0xe5c27e,.8).fillRect(-2,-66,4,10);
   g.fillStyle(0x5b4734,1).fillRect(-39,-42,78,6);g.lineStyle(3,0x6a5338).lineBetween(-34,-36,-34,-12);g.lineBetween(34,-36,34,-12);
  }else if(type==='stable'){
   // Stable with separate stalls, hay loft, timber framing and horse silhouette.
   g.fillStyle(0x4b3b2d,1).fillRect(-55,-63,110,52);g.fillStyle(0x8b6c48,1).fillRect(-50,-59,100,45);
   g.fillStyle(0x42352a,1).fillTriangle(-61,-58,0,-112,61,-58);g.fillStyle(0x805d3d,1).fillTriangle(-50,-59,0,-102,50,-59);
   for(const x of [-37,-12,13,38]){g.fillStyle(0x513a28,1).fillRect(x,-56,4,42);g.lineStyle(2,0xc09a62,.7).lineBetween(x+4,-54,x+4,-15);}
   g.fillStyle(0x30271f,1).fillRoundedRect(-17,-42,34,29,8);g.fillStyle(0x5c4732,1).fillRoundedRect(-13,-39,26,25,6);
   g.fillStyle(0x9e7a4c,1).fillEllipse(24,-32,26,16);g.fillStyle(0x9e7a4c,1).fillEllipse(35,-43,14,17);g.fillStyle(0x34261e,1).fillCircle(40,-45,2);
   g.fillStyle(0xc4a36c,1).fillTriangle(-46,-61,-34,-75,-21,-61);g.fillStyle(0xe2c37f,.8).fillEllipse(-34,-65,15,6);
  }else if(type==='farm'){
   // Farm plot with furrows, crop rows, a granary and a small windbreak.
   g.fillStyle(0x6d5738,1).fillRoundedRect(-58,-28,116,17,3);
   g.fillStyle(0x9b7b4b,1).fillRect(-52,-24,104,9);
   for(let row=0;row<3;row++){const y=-18+row*7;g.lineStyle(2,0x51432d,.9).lineBetween(-49,y,49,y);}
   for(let i=0;i<7;i++){const x=-42+i*14;g.lineStyle(3,0x41633b,1).lineBetween(x,-24,x-2,-48);g.lineStyle(2,0x7b9a52,1).lineBetween(x-2,-38,x-10,-45);g.lineBetween(x-2,-41,x+7,-48);g.fillStyle(0xd1ad5c,.9).fillEllipse(x-2,-49,8,11);}
   g.fillStyle(0x55432f,1).fillRect(-22,-67,44,39);g.fillStyle(0x9a7951,1).fillRect(-18,-63,36,33);
   g.fillStyle(0x4c3828,1).fillTriangle(-27,-63,0,-91,27,-63);g.fillStyle(0x967044,1).fillTriangle(-21,-64,0,-85,21,-64);
   g.fillStyle(0x2b2922,1).fillRoundedRect(-6,-47,12,19,5);g.fillStyle(0xd2b16d,.85).fillRect(-2,-44,3,10);
  }
  // Small props and a hanging standard distinguish the garrison buildings.
  g.fillStyle(0x4a3527,1).fillRoundedRect(-58,-20,15,18,3);g.lineStyle(1,0xb9945e,.8).strokeRoundedRect(-58,-20,15,18,3);
  g.fillStyle(0x80613e,1).fillRoundedRect(45,-19,13,17,3);g.lineStyle(1,0xc6a36b,.7).strokeRoundedRect(45,-19,13,17,3);
  g.fillStyle(0x3d3025,1).fillRect(48,-99,3,35);g.fillStyle(0x9b4438,1).fillTriangle(51,-97,51,-78,73,-87);
  c.add(g);
  const buildingName={barracks:'KIŞLA',tower:'OKÇU KULESİ',stable:'AHIR',farm:'ÇİFTLİK'}[type]??'YAPI';
  c.add(this.add.text(0,-147,buildingName,{fontSize:'12px',fontStyle:'bold',color:'#fff3d5',stroke:'#31271d',strokeThickness:3}).setOrigin(.5));
  if(type==='barracks'||type==='farm'){
   for(let i=0;i<3;i++){const smoke=this.add.circle(-17+i*9,-116-i*5,3+i*.4,0xc9c5b4,.2);c.add(smoke);this.tweens.add({targets:smoke,y:smoke.y-28,alpha:0,scale:2.1,duration:1900+i*240,repeat:-1,delay:i*420});}
  }
  this.buildings.push({type,x,row,cool:0,c});
 }

  recruit(type,enemy=false){
  if(this.ended)return;const spec=TYPES[type];if(!spec)return;
  const team=enemy?this.enemies:this.friends;
  
  if(!enemy&&(type==='sword'||type==='bow')&&this.gold<spec.cost){this.say('Yaya yetiştirmek için '+spec.cost+' akçe gerekli.');return;}
  if(team.length>=(enemy?MAX_ENEMIES:MAX_FRIENDS)){if(!enemy)this.say('Birlik safları dolu. Önce mevcut askerlerin ilerlesin.');return;}
  if(!enemy){if(type!=='sword'&&type!=='bow'&&!this.unlockedUnits[type]){this.say(spec.name+' henüz koleksiyonunda yok. Paketlerden çıkar.');return;}if(type!=='sword'&&type!=='bow'&&(this.reserves[type]??0)<=0){this.say(spec.name+' yerleştirme hakkı bitti. Yeniden paket açmalısın.');return;}if(type==='sword'||type==='bow'){this.gold-=spec.cost;}else{this.reserves[type]--;this.saveMeta();}this.refresh();if(this.armoryOpen)this.drawArmory();}
  const lane=enemy?(this.enemySpawnIndex++%LANES.length):(this.friendSpawnIndex++%LANES.length),rank=Math.floor((enemy?this.enemySpawnIndex:this.friendSpawnIndex)/LANES.length);
  const spawn=enemy?1015+rank*46:205-rank*46;
  const u=this.soldier(spawn,type,enemy,enemy?-1:1,lane);if(enemy&&this.nightRaidWave)u.meta.nightRaid=true;team.push(u);
 }
 soldier(x,type,enemy,dir,lane=2){
  const s=TYPES[type],c=this.add.container(x,FLOOR-8+LANES[lane]).setDepth(30+lane*.15),cloth=enemy?0x8f4038:(s.color??0x3f6b50),skin=0xd9ae86,legs=[],arms=[];
  const shadow=this.add.ellipse(0,3,type==='horse'?60:34,10,0x172019,.38),body=this.add.container(0,0);
  if(type==='horse'){
   // A complete mounted cavalry silhouette: neck, chest, hindquarters, joints,
   // hooves, mane, tack, saddle cloth and a separately readable rider.
   const coat=enemy?0x59402f:0x80583a,coatLight=enemy?0x79543c:0xa87549,coatShade=0x38291f;
   const horse=this.add.graphics();
   // Tail and rump, then the long muscular barrel.
   horse.lineStyle(7,coatShade,1).lineBetween(-25,-28,-43,-17);
   horse.lineStyle(4,coatLight,1).lineBetween(-42,-18,-48,-7);
   horse.fillStyle(coatShade).fillEllipse(-17,-29,34,32);
   horse.fillStyle(coat).fillEllipse(-4,-31,49,34);
   horse.fillStyle(coatLight,.8).fillEllipse(-7,-39,27,11);
   // Shoulder, rising neck and distinct head profile.
   horse.fillStyle(coatShade).fillEllipse(15,-32,26,35);
   horse.fillStyle(coat).fillTriangle(5,-42,22,-78,35,-45);
   horse.fillStyle(coatLight).fillEllipse(27,-67,17,25);
   horse.fillStyle(coatShade).fillEllipse(34,-76,17,12);
   horse.fillStyle(coatLight).fillEllipse(39,-71,11,7);
   horse.fillStyle(coatShade).fillTriangle(26,-82,25,-94,33,-83);
   horse.fillStyle(coatShade).fillTriangle(35,-82,41,-92,41,-79);
   horse.fillStyle(0x171512).fillCircle(39,-76,1.8);
   horse.fillStyle(0x241b16).fillEllipse(43,-69,5,3);
   // Mane and forelock.
   horse.fillStyle(0x241d18).fillTriangle(13,-49,17,-84,26,-72);
   horse.fillStyle(0x33251d).fillTriangle(17,-75,22,-91,29,-78);
   horse.fillStyle(0x33251d).fillTriangle(22,-80,32,-89,30,-76);
   // Saddle, blanket, girth and decorated bridle.
   horse.fillStyle(0x3b2921).fillRoundedRect(-3,-53,30,12,4);
   horse.fillStyle(enemy?0x7b3830:0x9a3430).fillRoundedRect(-5,-50,27,9,2);
   horse.fillStyle(0xd6b36e).fillRect(0,-49,19,2);
   horse.fillStyle(0x34271f).fillRoundedRect(-2,-60,22,8,3);
   horse.lineStyle(2,0xd0b47a,.95).lineBetween(33,-76,43,-65);
   horse.lineStyle(2,0x33251d,1).lineBetween(30,-69,40,-60);
   horse.fillStyle(0xc7a15e).fillCircle(35,-67,2);
   // Subtle musculature and chest highlights.
   horse.lineStyle(2,coatLight,.8).beginPath().moveTo(-24,-35).lineTo(-13,-45).lineTo(1,-43).strokePath();
   horse.lineStyle(2,coatShade,.65).beginPath().moveTo(9,-36).lineTo(17,-48).lineTo(25,-46).strokePath();
   body.add(horse);
   // Four articulated legs with upper joints and dark hooves.
   for(const [lx,rot] of [[-22,-5],[-8,4],[13,-4],[25,5]]){
    const leg=this.add.container(lx,-15);
    const upper=this.add.rectangle(0,4,8,16,coat);upper.setRotation(rot*Math.PI/180);
    const lower=this.add.rectangle(0,15,5,12,coatLight);lower.setRotation(-rot*.5*Math.PI/180);
    const hoof=this.add.rectangle(0,22,8,5,0x211b17);
    leg.add([upper,lower,hoof]);legs.push(leg);body.add(leg);
   }
   // Rider with layered Ottoman-inspired armour and a clear helmet silhouette.
   const rider=this.add.graphics();
   rider.fillStyle(0x3a2b20).fillRoundedRect(-13,-65,27,13,5);
   rider.fillStyle(enemy?0x7e3830:0x315d49).fillRoundedRect(-12,-83,24,28,5);
   rider.fillStyle(enemy?0x542923:0x244637).fillTriangle(-12,-62,0,-69,12,-62);
   rider.fillStyle(0xb78d50).fillRect(-11,-78,22,3);
   rider.fillStyle(0xdbc18a).fillRect(-2,-81,5,6);
   rider.fillStyle(0x4a3425).fillRoundedRect(-15,-84,8,18,3);
   rider.fillStyle(0x4a3425).fillRoundedRect(8,-84,8,18,3);
   rider.fillStyle(skin).fillCircle(0,-91,8);
   rider.fillStyle(0x352a22).fillRoundedRect(-7,-94,14,4,2);
   rider.fillStyle(enemy?0x745b50:0xbba06b).fillEllipse(0,-99,24,9);
   rider.fillStyle(enemy?0x57332d:0x315f48).fillTriangle(-10,-100,0,-114,10,-100);
   rider.fillStyle(0xe0c17b).fillCircle(0,-101,2);
   // Stirrup, boot, reins and curved cavalry sabre.
   rider.lineStyle(3,0x34271f).lineBetween(-12,-62,-17,-39);
   rider.fillStyle(0x29231d).fillRoundedRect(-22,-43,10,6,2);
   rider.lineStyle(2,0xd4b77a).lineBetween(14,-78,39,-68);
   rider.lineStyle(4,0x4b3323).lineBetween(12,-79,27,-96);
   rider.lineStyle(3,0xd9d5c7).beginPath().moveTo(27,-96).lineTo(35,-110).lineTo(33,-98).strokePath();
   rider.fillStyle(0xd0b16d).fillCircle(12,-79,3);
   body.add(rider);
   // Face the enemy and friendly cavalry toward their respective objectives.
   body.setScale(dir,1);
  }else{
   for(const lx of [-7,6]){const leg=this.add.container(lx,-27);const shin=this.add.rectangle(0,10,7,20,0x6c5b43).setOrigin(.5,0);const boot=this.add.rectangle(0,27,10,7,0x25241f).setOrigin(.5,.5);leg.add([shin,boot]);legs.push(leg);body.add(leg);}
   const art=this.add.graphics();
   // Articulated legs sit beneath the layered tunic.
      art.fillStyle(cloth).fillRoundedRect(-14,-57,28,34,5);
   art.fillStyle(enemy?0x5c2926:0x927443).fillRect(-13,-30,26,5);
   art.fillStyle(enemy?0x6c3730:0x557b57).fillTriangle(-13,-23,0,-29,13,-23);
   art.fillStyle(0x2d2b25).fillRect(-14,-38,28,4);art.fillStyle(0xc3a36c).fillRect(-3,-40,6,7);
   // Shoulder plates and chest lamellar armour.
   art.fillStyle(enemy?0x603b34:0x4d5849).fillRoundedRect(-17,-57,9,13,3).fillRoundedRect(8,-57,9,13,3);
   for(let row=0;row<3;row++){art.lineStyle(1,0xdbc18a,.8).lineBetween(-10,-53+row*7,10,-53+row*7);}
   art.fillStyle(skin).fillCircle(0,-67,8);
   art.fillStyle(0x3c3028).fillRoundedRect(-8,-70,16,5,2);
   // Ottoman-style helmet, cheek guards and plume.
   art.fillStyle(enemy?0x62534b:0xb5a06c).fillRoundedRect(-12,-79,24,10,5);
   art.fillStyle(enemy?0x8a5548:0xd4bd82).fillEllipse(0,-81,23,9);
   art.fillStyle(enemy?0x713b32:0x2f694c).fillTriangle(-2,-84,3,-100,8,-83);
   art.fillStyle(0xe3c985).fillCircle(0,-79,2);
   art.fillStyle(0x5d4731).fillRoundedRect(-18,-55,7,24,3);
   art.fillStyle(0x9d7c4d).fillRoundedRect(-20,-49,10,15,3);
   if(type==='bow'){
    art.lineStyle(3,0x65442e).strokeCircle(17,-51,14);art.lineStyle(2,0xe0c58a).lineBetween(17,-65,17,-37);art.lineStyle(2,0x6e4c30).lineBetween(11,-61,23,-41);
    art.fillStyle(0x8c6a3d).fillRoundedRect(-5,-61,5,18,2);
   }else{
    // Yakın dövüş silahı artık omuzdan değil, elden başlar; mızraklı/topçu sınıfları kendi teçhizatını kullanır.
    if(!['topcu','humbaraci','musellem','bostanci'].includes(type)){
     art.lineStyle(4,0x65442e).lineBetween(8,-49,17,-41);
    }
   }
   // Unit-specific silhouettes and equipment make each troop readable at a glance.
   if(type==='janissary'){
    art.fillStyle(0xe7dfc8).fillRoundedRect(-8,-101,16,25,7);art.fillStyle(0xb94435).fillEllipse(0,-101,18,7);art.fillStyle(0xd6bd7d).fillRect(-2,-111,4,10);
   }else if(type==='azap'){
    art.fillStyle(0x9c4438).fillRoundedRect(-23,-57,12,25,4);art.lineStyle(2,0xd6b878).strokeCircle(-17,-45,5);art.fillStyle(0x7f3930).fillRoundedRect(-9,-60,18,31,4);
   }else if(type==='deliler'){
    art.fillStyle(0x4a3528).fillTriangle(-11,-78,-18,-100,-3,-88);art.fillStyle(0x4a3528).fillTriangle(11,-78,18,-100,3,-88);art.fillStyle(0x9a7650).fillEllipse(0,-82,30,9);art.fillStyle(0x7b5639).fillRoundedRect(-17,-56,34,30,5);
   }else if(type==='musellem'){
    art.fillStyle(0x315f43).fillRoundedRect(-10,-98,20,16,5);art.fillStyle(0xc4a66c).fillRect(-12,-84,24,3);art.lineStyle(3,0x765333).lineBetween(18,-55,23,-108);
   }else if(type==='bostanci'){
    art.fillStyle(0x254b39).fillRoundedRect(-13,-83,26,8,4);art.fillStyle(0xd1b77a).fillRect(-2,-85,4,15);art.fillStyle(0x355c45).fillTriangle(-13,-57,0,-67,13,-57);
   }else if(type==='sekban'){
    art.fillStyle(0x3d5274).fillRoundedRect(-15,-57,30,34,5);art.fillStyle(0xb5a06c).fillRoundedRect(-10,-84,20,7,3);art.lineStyle(3,0x60452e).lineBetween(19,-53,27,-100);
   }else if(type==='serdengeci'){
    art.fillStyle(0x292d31).fillRoundedRect(-13,-83,26,13,5);art.fillStyle(0x4d5050).fillTriangle(-13,-79,0,-99,13,-79);art.lineStyle(4,0xb9c1bf).lineBetween(-17,-50,-29,-77);art.lineStyle(4,0xb9c1bf).lineBetween(17,-50,29,-77);
   }else if(type==='akinji'){
    art.fillStyle(0x8d6a3f).fillEllipse(0,-82,25,9);art.fillStyle(0x9a4939).fillTriangle(-2,-84,2,-110,8,-84);art.lineStyle(3,0x765333).lineBetween(18,-53,28,-111);
   }else if(type==='topcu'){
    art.fillStyle(0x625b4e).fillRoundedRect(-12,-84,24,11,4);art.fillStyle(0xc5a86f).fillRect(-3,-87,6,15);art.fillStyle(0x75654f).fillRoundedRect(-18,-28,36,6,3);
   }else if(type==='humbaraci'){
    art.fillStyle(0x8c5c3f).fillCircle(18,-48,8);art.lineStyle(2,0xe1c27d).lineBetween(18,-56,22,-65);art.fillStyle(0x5b4736).fillRoundedRect(-15,-57,30,34,5);
   }
   body.add(art);
   // Layered cloak and articulated arms sit behind the armour, then swing while marching.
   const cape=this.add.graphics();cape.fillStyle(enemy?0x542d2a:0x294c3b,.98).fillTriangle(-12,-55,-22,-20,1,-26);cape.fillStyle(enemy?0x8a453b:0x5e7a4e,.65).fillTriangle(-12,-52,-16,-29,-3,-31);body.addAt(cape,0);
   const leftArm=this.add.container(-12,-49),leftArt=this.add.graphics();leftArt.lineStyle(8,cloth,1).lineBetween(0,0,-10,15);leftArt.lineStyle(5,0x6c5b43,1).lineBetween(-10,15,-13,23);leftArt.fillStyle(skin,1).fillCircle(-13,24,4);leftArm.add(leftArt);body.addAt(leftArm,1);arms.push(leftArm);
   const rightArm=this.add.container(12,-49),rightArt=this.add.graphics();rightArt.lineStyle(8,cloth,1).lineBetween(0,0,10,14);rightArt.lineStyle(5,0x6c5b43,1).lineBetween(10,14,13,22);rightArt.fillStyle(skin,1).fillCircle(13,23,4);
   if(type!=='bow'&&!['topcu','humbaraci','musellem','bostanci'].includes(type)){
    // Kabza avuç içinde; kabza, balçak ve namlu kol ile beraber hareket eder.
    rightArt.lineStyle(3,0x6b482b,1).lineBetween(13,22,16,14);
    rightArt.lineStyle(3,0xd7bd83,1).lineBetween(10,19,19,23);
    rightArt.lineStyle(4,0xbfc8c8,1).lineBetween(16,14,27,-8);
    rightArt.lineStyle(2,0xf2e4c2,1).lineBetween(18,12,27,-8);
   }
   rightArm.add(rightArt);body.addAt(rightArm,2);arms.push(rightArm);
  }
  c.add([shadow,body]);body.setScale(dir,1);c.setSize(type==='horse'?70:42,100);
  const eliteEnemy=enemy&&['janissary','serdengeci','deliler','topcu','humbaraci','kapikulu','bostanci'].includes(type),scale=enemy?(1+(this.level-1)*.065)*(eliteEnemy?1.18:1):1,ageHpBonus=enemy?0:(this.age===2?10:this.age>=3?25:0),ageDamageBonus=enemy?0:(this.age===2?3:this.age>=3?7:0);c.meta={type,enemy,dir,lane,laneY:LANES[lane],hp:Math.round((s.hp+ageHpBonus+this.armorLevel*12)*scale),max:Math.round((s.hp+ageHpBonus+this.armorLevel*12)*scale),damage:Math.round((s.damage+ageDamageBonus+this.weaponLevel*4)*scale),speed:s.speed*(enemy?1+(this.level-1)*.018:1),range:s.range,cool:Phaser.Math.FloatBetween(.1,.8),specialCooldown:Phaser.Math.FloatBetween(1,3),body,legs,arms,dead:false,moving:false,walkPhase:Phaser.Math.FloatBetween(0,Math.PI*2)};c.setScale(enemy?1.035:1.055);c.meta.walk=[];
  return c;
 }
 build(type){
  const costs={tower:110,barracks:125,stable:150,farm:100},cost=costs[type]??125;if(this.gold<cost){this.say('İnşaat için akçe yetersiz.');return;}
  if(this.level<(STRUCTURES.find(v=>v.id===type)?.unlock??1)){this.say('Bu yapı henüz açılmadı.');return;}if((this.structureStock[type]??0)<=0){this.say('Bu yapının kullanım hakkı bitti. Ocağı açıp yenile.');return;}if(this.buildings.filter(b=>b.type===type).length>=3){this.say('Bu yapıdan üç adet kurabilirsin.');return;}
  if(this.buildings.length>=12){this.say('Karargâhta bütün yapı alanları dolu.');return;}this.gold-=cost;this.structureStock[type]--;const slot=this.buildings.length,col=slot%6,row=Math.floor(slot/6),x=320+col*120;this.makeBuilding(type,x,row);this.refresh();if(this.armoryOpen)this.drawArmory();this.say('Yeni yapı tamamlandı.');
 }
 advanceAge(){
  if(this.age>=3){this.say('Üçüncü çağın ötesine geçilemez.');return;}if(this.gold<280){this.say('Çağ atlamak için 280 akçe gerekli.');return;}
  this.gold-=280;this.age++;const hpGain=this.age===2?10:15,damageGain=this.age===2?3:4;this.friends.forEach(u=>{u.meta.hp+=hpGain;u.meta.max+=hpGain;u.meta.damage+=damageGain;});
  this.ageText.setText(this.age===2?'ÇAĞ II • UÇ BEYLİĞİ':'ÇAĞ III • GÜÇLÜ DEVLET');this.refresh();this.say('Yeni çağ başladı! Ordun güçlendi.');
 }
 prepareCampaignBattle(){
  const c=this.campaignContext;
  this.gold=Math.max(80,Math.min(999,Math.round(c.gold??210)));
  this.food=Math.max(40,Math.min(350,Math.round(c.food??110)));
  this.age=Math.max(1,Math.min(3,c.age??1));
  const hpBonus=this.age===2?10:this.age>=3?25:0,damageBonus=this.age===2?3:this.age>=3?7:0;
  this.playerHp=1500+(c.fromFort??0)*160;this.enemyHp=1500+(c.targetFort??0)*220;
  const friendlyCount=Phaser.Math.Clamp(Math.round((c.fromArmy??180)/26),5,16);
  const defenderCount=Phaser.Math.Clamp(Math.round((c.targetArmy??120)/38),3,12);
  const friendlyTypes=['sword','bow','sword','horse','sword','bow','horse','sword','bow','sword','horse','bow','sword','bow','horse'];
  const enemyTypes=['sword','sword','bow','sword','horse','bow','sword','horse','bow','sword','bow','horse','sword'];
  for(let i=0;i<friendlyCount;i++){const type=friendlyTypes[i%friendlyTypes.length],u=this.soldier(205-Math.floor(i/LANES.length)*58,type,false,1,i%LANES.length);this.friends.push(u);}
  for(let i=0;i<defenderCount;i++){const type=enemyTypes[i%enemyTypes.length],u=this.soldier(1015+Math.floor(i/LANES.length)*58,type,true,-1,i%LANES.length);this.enemies.push(u);}
  this.wave=1;this.waveText.setText('HİSAR MUHASARASI');
  this.ageText.setText(this.age===1?'ÇAĞ I • SINIR BEYLİĞİ':this.age===2?'ÇAĞ II • UÇ BEYLİĞİ':'ÇAĞ III • GÜÇLÜ DEVLET');
  this.refresh();this.paintBar(this.playerBar,1,false);this.paintBar(this.enemyBar,1,true);
  this.say('Muhasara başladı. Muharebeyi kazan ve sancağı fethet!');
 }
 campaignSnapshot(){return {gold:this.gold,food:this.food,reserves:{...this.reserves},structureStock:{...this.structureStock},age:this.age,kills:this.kills,weaponLevel:this.weaponLevel,armorLevel:this.armorLevel,unlockedUnits:{...this.unlockedUnits}};}
 saveProgress(){try{localStorage.setItem('akinci-birligi-campaign-v1',JSON.stringify({level:this.level,carry:this.campaignSnapshot()}));}catch(e){}this.saveMeta();}
 restoreProgress(){
  try{
   const raw=localStorage.getItem('akinci-birligi-save-v1');if(!raw)return;
   const d=JSON.parse(raw);if(!d||typeof d.gold!=='number')return;
   this.level=d.level??1;this.enemyCastleMax=Math.round(1500*(1+(this.level-1)*.075));this.gold=d.gold;this.food=d.food??110;this.wave=d.wave??1;this.age=d.age??1;this.kills=d.kills??0;this.weaponLevel=d.weaponLevel??0;this.armorLevel=d.armorLevel??0;this.playerHp=d.playerHp??1500;this.enemyHp=d.enemyHp??1500;this.enemyClock=d.enemyClock??0;
   this.unlockedUnits={sword:true,bow:true,...(d.unlockedUnits||{})};Object.entries(TYPES).forEach(([k,v])=>{if(this.level>=v.unlock)this.unlockedUnits[k]=true;});
   this.reserves={...this.reserves,...(d.reserves||{})};this.structureStock={...this.structureStock,...(d.structureStock||{})};
   this.buildings.forEach(b=>b.c.destroy());this.buildings=[];
   (d.buildings||[{type:'barracks',x:258,row:0}]).forEach(b=>this.makeBuilding(b.type,b.x,b.row??0));
   (d.friends||[]).forEach(v=>{const u=this.soldier(v.x,v.type,false,1,v.lane??2);u.meta.hp=v.hp??u.meta.hp;this.friends.push(u);});
   (d.enemies||[]).forEach(v=>{const u=this.soldier(v.x,v.type,true,-1,v.lane??2);u.meta.hp=v.hp??u.meta.hp;this.enemies.push(u);});
   this.waveText.setText('DALGA '+this.wave);this.ageText.setText(this.age===1?'ÇAĞ I • SINIR BEYLİĞİ':this.age===2?'ÇAĞ II • UÇ BEYLİĞİ':'ÇAĞ III • GÜÇLÜ DEVLET');
   this.refresh();this.paintBar(this.playerBar,this.playerHp/(this.playerCastleMax||1500),false);this.paintBar(this.enemyBar,this.enemyHp/(this.enemyCastleMax||1500),true);
   this.say('Önceki seferin kaydı yüklendi.');
  }catch(e){}
 }
 economy(){if(this.ended||this.paused)return;const farms=this.buildings.filter(b=>b.type==='farm').length,barracks=this.buildings.filter(b=>b.type==='barracks').length;this.gold=Math.min(999,this.gold+12+barracks*3+farms*2);this.food=Math.min(350,this.food+4+barracks+farms*5);this.refresh();}
 enemyAI(){
  if(this.ended||this.paused||this.enemies.length>=MAX_ENEMIES-1)return;
  const pool=['sword','bow','azap','azap','levent','musellem','sekban'];
  if(this.level>=2)pool.push('horse','akinji','horse');
  if(this.level>=4)pool.push('janissary','bostanci','janissary');
  if(this.level>=6)pool.push('serdengeci','deliler','deliler');
  if(this.level>=9)pool.push('topcu','humbaraci','topcu');
  if(this.level>=12)pool.push('kapikulu','kapikulu');
  const nightRaid=!!this.isNight&&this.wave%4===0;
  if(nightRaid)pool.push('horse','akinji','janissary','deliler');
  const count=Math.min(nightRaid?5:4,2+Math.floor(this.wave/5)+Math.floor((this.level-1)/8)+(nightRaid?1:0));
  this.nightRaidWave=nightRaid;
  for(let i=0;i<count&&this.enemies.length<MAX_ENEMIES;i++)this.recruit(Phaser.Utils.Array.GetRandom(pool),true);
  this.nightRaidWave=false;
  this.wave++;this.waveText.setText('DALGA '+this.wave);this.enemyHint.setText(nightRaid?'GECE BASKINI!':'Düşman hücum ediyor');this.time.delayedCall(2400,()=>this.enemyHint?.setText('Yeni dalga hazırlanıyor'));
 }
 update(time,delta){
  if(this.paused||this.ended||this.packOpening)return;const dt=Math.min(delta/1000,.04);this.elapsed+=dt;this.chargeTime=Math.max(0,this.chargeTime-dt);this.chargeCooldown=Math.max(0,this.chargeCooldown-dt);this.guardTime=Math.max(0,this.guardTime-dt);this.guardCooldown=Math.max(0,this.guardCooldown-dt);
  this.enemyClock+=dt;if(this.enemyClock>=Math.max(6.6,9-(this.level-1)*.045)&&this.enemies.length<MAX_ENEMIES-2){this.enemyClock=0;this.enemyAI();}
  this.fight(this.friends,this.enemies,true,dt);this.fight(this.enemies,this.friends,false,dt);this.towerFire(dt);this.enemyCastleFire(dt);
  this.friends=this.friends.filter(u=>u.active);this.enemies=this.enemies.filter(u=>u.active);
  if(this.enemyHp<=0)this.finish(true);else if(this.playerHp<=0)this.finish(false);
 }
 fight(side,opponents,friendly,dt){
  for(const u of side){
   if(!u.active||u.meta.dead)continue;
   const m=u.meta,base=friendly?1000:420;m.moving=false;
   // Her birlik kendi tayin edilen hattını korur; yalnızca hedef seçerken yakın hatları da gözetir.
   const ahead=opponents.filter(v=>v.active&&!v.meta.dead&&(v.x-u.x)*m.dir>=-8);
   const target=ahead.sort((a,b)=>{
    const lanePenalty=165;
    const aScore=Math.abs(a.x-u.x)+Math.abs(a.meta.lane-m.lane)*lanePenalty;
    const bScore=Math.abs(b.x-u.x)+Math.abs(b.meta.lane-m.lane)*lanePenalty;
    return aScore-bScore;
   })[0];
   const laneY=FLOOR-8+m.laneY;
   u.y=Phaser.Math.Linear(u.y,laneY,Math.min(1,dt*11));
   u.setDepth(30+m.lane*.15);
   const dist=target?Math.abs(target.x-u.x):Math.abs(base-u.x);
   m.cool=Math.max(0,m.cool-dt);
   if(target&&dist<=m.range+Math.abs(target.meta.lane-m.lane)*22){
    const sameLaneFront=side.some(v=>v!==u&&v.active&&!v.meta.dead&&v.meta.lane===m.lane&&Math.abs(v.x-u.x)<54&&((v.x-u.x)*m.dir)>0);
    m.walk.forEach(t=>t.pause());
    if((!sameLaneFront||m.range>80)&&m.cool<=0){m.cool=TYPES[m.type].rate;this.strike(u,target,m);}
   }else if(!target&&dist<=Math.max(42,m.range)){
    // Kale önünde durur; arkasına geçmez ve düzenli biçimde kuşatma hasarı verir.
    m.walk.forEach(t=>t.pause());
    u.x=base;
    if(m.cool<=0){
     m.cool=Math.max(.55,TYPES[m.type].rate);
     const damage=m.damage*(m.range>80?1.35:2.35);
     if(friendly){this.enemyHp=Math.max(0,this.enemyHp-damage);this.paintBar(this.enemyBar,this.enemyHp/(this.enemyCastleMax||1500),true);}
     else{this.playerHp=Math.max(0,this.playerHp-damage);this.paintBar(this.playerBar,this.playerHp/(this.playerCastleMax||1500),false);}
     this.impact(u.x+(friendly?16:-16),u.y-55);
    }
   }else{
    const blocker=side.some(v=>v!==u&&v.active&&!v.meta.dead&&v.meta.lane===m.lane&&Math.abs(v.x-u.x)<(m.type==='horse'?70:58)&&((v.x-u.x)*m.dir)>0);
    // Yol kapalıysa asker yürüyüşe sonradan geçmez: bulunduğu yerde koşu temposunu korur.
    m.moving=true;
    if(!blocker){const nextX=u.x+m.dir*m.speed*dt*3.35*(friendly&&this.chargeTime>0?1.2:1);u.x=friendly?Math.min(base,Math.max(110,nextX)):Math.max(base,Math.min(1170,nextX));}
   }
   this.animateSoldier(u,dt);
  }
 }
 animateSoldier(u,dt){
  const m=u.meta;if(!m||!m.body)return;
  const horse=m.type==='horse';
  if(m.moving){
   m.walkPhase+=dt*(horse?22:18);
   const lift=Math.max(0,Math.cos(m.walkPhase));
   m.legs.forEach((leg,i)=>{const phase=m.walkPhase+(i%2)*Math.PI;leg.rotation=Math.sin(phase)*(horse?.82:.78);if(!horse)leg.y=Phaser.Math.Linear(leg.y,-27+Math.max(0,Math.cos(phase))*2.2,Math.min(1,dt*18));});
   m.arms.forEach((arm,i)=>{arm.rotation=Math.sin(m.walkPhase+(i===0?Math.PI:0))*.48;});
   m.body.y=-lift*(horse?4.2:3.4);
   m.body.rotation=Phaser.Math.Linear(m.body.rotation,m.dir*(horse?.035:.018),Math.min(1,dt*10));
  }else{
   m.legs.forEach(leg=>{leg.rotation=Phaser.Math.Linear(leg.rotation,0,Math.min(1,dt*12));if(!horse)leg.y=Phaser.Math.Linear(leg.y,-27,Math.min(1,dt*12));});
   m.arms.forEach(arm=>{arm.rotation=Phaser.Math.Linear(arm.rotation,0,Math.min(1,dt*12));});
   m.body.y=Phaser.Math.Linear(m.body.y,0,Math.min(1,dt*12));
   m.body.rotation=Phaser.Math.Linear(m.body.rotation,0,Math.min(1,dt*8));
  }
 }
 strike(attacker,target,m){
  const x1=attacker.x+m.dir*16,y1=FLOOR-64,x2=target.x,y2=FLOOR-58;
  const bonus=attacker.meta.enemy?1:(this.chargeTime>0?1.65:1);
  const slash=(color=0xffd17b,size=23)=>{const fx=this.add.arc((x1+x2)/2,y1,size,195,340,false,color,.9).setStrokeStyle(4,color).setDepth(52);this.tweens.add({targets:fx,alpha:0,scale:1.65,duration:220,onComplete:()=>fx.destroy()});};
  const hit=(amount)=>{this.damage(target,amount*bonus);this.impact(x2,y2);};
  if(m.range>80){
   const projectile=this.add.rectangle(x1,y1,m.type==='topcu'?24:18,m.type==='topcu'?7:3,m.type==='humbaraci'?0xd78a4d:0xe5d4a5).setRotation(Phaser.Math.Angle.Between(x1,y1,x2,y2)).setDepth(50);
   this.tweens.add({targets:projectile,x:x2,y:y2,duration:m.type==='topcu'?330:240,onComplete:()=>{
    projectile.destroy();
    if(m.type==='topcu'||m.type==='humbaraci'){
     const radius=m.type==='topcu'?105:78,targets=(attacker.meta.enemy?this.friends:this.enemies).filter(u=>u.active&&!u.meta.dead&&Math.abs(u.x-target.x)<=radius&&Math.abs(u.meta.lane-target.meta.lane)<=1);
     const blast=this.add.circle(x2,y2,12,m.type==='topcu'?0xe3bd78:0xd78a4d,.6).setDepth(58);this.tweens.add({targets:blast,scale:5,alpha:0,duration:330,onComplete:()=>blast.destroy()});
     targets.forEach((u,i)=>this.damage(u,m.damage*(i===0?1:.58)));this.impact(x2,y2);
    }else hit(m.damage);
   }});
   return;
  }
  if(m.type==='horse'){
   slash(0xe5bd72,34);hit(m.damage*1.55);
  }else if(m.type==='janissary'){
   slash(0xe8d7a5,30);hit(m.damage*1.5);
  }else if(m.type==='serdengeci'){
   slash(0xc6d2d4,27);hit(m.damage*.72);this.time.delayedCall(110,()=>{if(target.active&&!target.meta.dead){slash(0xc6d2d4,22);this.damage(target,m.damage*.72*bonus);}});
  }else if(m.type==='akinji'){
   slash(0xe3bb76,29);hit(m.damage*1.38);
  }else if(m.type==='deliler'){
   slash(0xd69b66,32);hit(m.damage*(m.hp<m.max*.5?1.8:1.25));
  }else if(m.type==='azap'){
   slash(0xd78d70,24);hit(m.damage*1.15);
  }else if(m.type==='bostanci'){
   slash(0x9fc18b,27);hit(m.damage*1.28);
  }else if(m.type==='levent'){
   slash(0x7fc5d0,34);hit(m.damage*1.32);
  }else if(m.type==='sekban'){
   slash(0xa9c9ed,21);hit(m.damage*1.18);
  }else if(m.type==='kapikulu'){
   slash(0xe2c27e,38);hit(m.damage*1.7);
  }else if(m.type==='musellem'){
   slash(0x9bc18b,25);hit(m.damage*1.2);
  }else{
   slash();hit(m.damage);
  }
 }
 damage(target,n){
  if(!target.active||target.meta.dead)return;const m=target.meta;if(m.type==='azap')n*=.72;if(m.type==='bostanci'&&m.hp<m.max*.35)n*=.82;if(!m.enemy&&this.guardTime>0)n*=.42;m.hp-=n;if(m.hp<=0){m.dead=true;this.kills++;this.tweens.killTweensOf(m.body);m.walk.forEach(t=>t.stop());this.tweens.add({targets:target,alpha:0,angle:m.dir*80,y:target.y+8,duration:330,onComplete:()=>target.destroy()});if(m.enemy){const coins=Math.round(Phaser.Math.Between(9,17)*(m.nightRaid?1.5:1));this.gold+=coins;this.lootText(target.x,target.y,'+'+coins+' AKÇE',0xf3d18a);if(Math.random()<(m.nightRaid ? 0.65 : 0.5)){const gem=Phaser.Math.Between(1,3);this.gems+=gem;this.lootText(target.x+20,target.y-24,'+'+gem+' ZÜMRÜT',0x8de4bc);this.gemBurst(target.x,target.y-38);this.saveMeta();}else if(this.kills%3===0){this.gems+=1;this.lootText(target.x+20,target.y-24,'+1 ZÜMRÜT • GANİMET',0x8de4bc);this.gemBurst(target.x,target.y-38);this.saveMeta();}this.refresh();}}
 }
 impact(x,y){const fx=this.add.circle(x,y,5,0xffd27c,.9).setDepth(60);this.tweens.add({targets:fx,scale:2.5,alpha:0,duration:240,onComplete:()=>fx.destroy()});}
 activateCharge(){if(this.ended||this.paused)return;if(this.chargeCooldown>0){this.say('Hücum emri için '+Math.ceil(this.chargeCooldown)+' saniye bekle.');return;}this.chargeTime=6;this.chargeCooldown=24;this.say('HÜCUM! Akıncılar ileri!');}
 activateGuard(){if(this.ended||this.paused)return;if(this.guardCooldown>0){this.say('Siper için '+Math.ceil(this.guardCooldown)+' saniye bekle.');return;}this.guardTime=7;this.guardCooldown=26;this.say('SİPER AL! Birlikler korunuyor.');}
 upgradeWeapons(){if(this.ended||this.paused)return;const cost=180+this.weaponLevel*130;if(this.weaponLevel>=4){this.say('Silah ustalığı en yüksek seviyede.');return;}if(this.gold<cost){this.say('Silah geliştirmesi için '+cost+' akçe gerekli.');return;}this.gold-=cost;this.weaponLevel++;this.friends.forEach(u=>{u.meta.damage+=4;});this.refresh();this.say('Silahlar geliştirildi. Hasar arttı.');}
 upgradeArmor(){if(this.ended||this.paused)return;const cost=170+this.armorLevel*120;if(this.armorLevel>=4){this.say('Zırh ustalığı en yüksek seviyede.');return;}if(this.gold<cost){this.say('Zırh geliştirmesi için '+cost+' akçe gerekli.');return;}this.gold-=cost;this.armorLevel++;this.friends.forEach(u=>{u.meta.hp+=12;u.meta.max+=12;});this.refresh();this.say('Zırhlar güçlendirildi. Birlik dayanıklılığı arttı.');}
 enemyCastleFire(dt){this.enemySiegeClock+=dt;if(this.enemySiegeClock<6.5)return;this.enemySiegeClock=0;const target=this.friends.filter(u=>u.active&&!u.meta.dead).sort((a,b)=>Math.abs(a.x-930)-Math.abs(b.x-930))[0];if(!target)return;const shot=this.add.circle(1100,FLOOR-125,7,0xe08a55).setDepth(65);this.tweens.add({targets:shot,x:target.x,y:FLOOR-55,duration:360,onComplete:()=>{shot.destroy();this.damage(target,22+this.wave);this.impact(target.x,FLOOR-55);}});}
 towerFire(dt){
  for(const b of this.buildings.filter(v=>v.type==='tower')){b.cool-=dt;if(b.cool<=0){const t=this.enemies.filter(u=>u.active&&Math.abs(u.x-b.x)<260).sort((a,c)=>Math.abs(a.x-b.x)-Math.abs(c.x-b.x))[0];if(t){b.cool=1.8;const arrow=this.add.rectangle(b.x,FLOOR-95,17,3,0xe5d4a5).setDepth(50);this.tweens.add({targets:arrow,x:t.x,y:FLOOR-60,duration:260,onComplete:()=>{arrow.destroy();this.damage(t,17);this.impact(t.x,FLOOR-58);}});}}}
 }
 refresh(){this.goldText.setText('✦ '+this.gold+' AKÇE');this.foodText.setText('ERZAK '+this.food);this.gemsText?.setText('◆ '+this.gems+' ZÜMRÜT');}
 lootText(x,y,label,color){const t=this.add.text(x,y-35,label,{fontSize:'15px',fontStyle:'bold',color:'#'+color.toString(16).padStart(6,'0'),stroke:'#17211d',strokeThickness:4}).setOrigin(.5).setDepth(160);this.tweens.add({targets:t,y:y-78,alpha:0,duration:1050,onComplete:()=>t.destroy()});}
 gemBurst(x,y){const ring=this.add.circle(x,y,8,0x62e5b2,.18).setStrokeStyle(3,0x9bffd5,.95).setDepth(170);const star=this.add.star(x,y,6,4,13,0x8dffd0).setDepth(171);this.tweens.add({targets:[ring,star],scale:3.1,alpha:0,angle:90,duration:650,ease:'Cubic.easeOut',onComplete:()=>{ring.destroy();star.destroy();}});for(let i=0;i<9;i++){const p=this.add.circle(x,y,3,0x9bffd0).setDepth(172),a=i*Math.PI*2/9;this.tweens.add({targets:p,x:x+Math.cos(a)*Phaser.Math.Between(24,48),y:y+Math.sin(a)*Phaser.Math.Between(24,48),alpha:0,scale:.2,duration:520,onComplete:()=>p.destroy()});}}
 saveMeta(){try{const previous=JSON.parse(localStorage.getItem('akinci-birligi-meta-v1')||'{}');localStorage.setItem('akinci-birligi-meta-v1',JSON.stringify({...previous,gems:Math.max(0,Math.floor(this.gems??0)),reserves:this.reserves,unlockedUnits:this.unlockedUnits,economy42Bonus:true}));}catch(e){}}
 loadMeta(){try{const d=JSON.parse(localStorage.getItem('akinci-birligi-meta-v1')||'null');if(d){this.gems=Math.max(0,Math.floor(d.gems??65));if(!d.economy42Bonus){this.gems+=15;d.economy42Bonus=true;d.gems=this.gems;localStorage.setItem('akinci-birligi-meta-v1',JSON.stringify(d));}this.reserves={...this.reserves,...(d.reserves||{})};this.unlockedUnits={sword:true,...(d.unlockedUnits||{})};}else this.saveMeta();}catch(e){this.gems=65;this.unlockedUnits={sword:true,bow:true};}}
 openPack(pack){
  if(this.ended||(this.paused&&!this.menuLayer))return;
  if(this.gems<pack.cost){this.say('Bu paket için '+pack.cost+' zümrüt gerekli. Düşmanlardan zümrüt bulabilirsin.');return;}
  this.gems-=pack.cost;this.refresh();this.saveMeta();this.packOpening=true;
  const layer=this.packLayer=this.add.container(0,0).setDepth(600),shade=this.add.rectangle(0,0,W,H,0x07100f,.88).setOrigin(0).setInteractive(),panel=this.add.graphics();
  panel.fillStyle(0x172b28,.99).fillRoundedRect(390,145,500,430,22);panel.lineStyle(3,0xb8a06b,1).strokeRoundedRect(390,145,500,430,22);layer.add([shade,panel]);
  const title=this.add.text(640,190,pack.name,{fontFamily:'Georgia',fontSize:'28px',fontStyle:'bold',color:'#f6dfae'}).setOrigin(.5);
  const card=this.add.container(640,360),cardBg=this.add.graphics();cardBg.fillGradientStyle(0x376b59,0x244d43,0x172b29,0x172b29,1).fillRoundedRect(-112,-132,224,264,18);cardBg.lineStyle(3,0xe1c17d,1).strokeRoundedRect(-112,-132,224,264,18);cardBg.fillStyle(0xe2c27e,.16).fillCircle(0,-35,76);
  const seal=this.add.star(0,-35,8,18,48,0xe0c17a).setAlpha(.75),label=this.add.text(640,493,'PAKET AÇILIYOR',{fontSize:'16px',fontStyle:'bold',color:'#f8e6bd'}).setOrigin(.5);
  card.add([cardBg,seal]);layer.add([title,card,label]);
  this.tweens.add({targets:card,scaleX:.08,scaleY:1.05,duration:360,yoyo:true,repeat:1,ease:'Sine.easeInOut',onComplete:()=>{
   const quantity=pack.quantity||10,rarityRank={common:0,rare:1,epic:2,legendary:3};
   const weights=pack.weights,total=Object.values(weights).reduce((a,b)=>a+b,0);let roll=Math.random()*total,rarity='common';
   for(const [r,w] of Object.entries(weights)){roll-=w;if(roll<=0){rarity=r;break;}}
   const candidates=PACK_POOL.filter(v=>v.rarity===rarity),chosen=Phaser.Utils.Array.GetRandom(candidates.length?candidates:PACK_POOL.filter(v=>v.rarity==='common'));
   const results=[{...chosen,rarity}];this.unlockedUnits[chosen.type]=true;this.reserves[chosen.type]=(this.reserves[chosen.type]||0)+quantity;
   const best=results.reduce((a,b)=>rarityRank[b.rarity]>rarityRank[a.rarity]?b:a,results[0]),previewType=results[0].type;
   const preview=this.soldier(640,previewType,false,1,2);preview.setPosition(640,365).setScale(1.18).setDepth(620);this.packPreview=preview;this.saveMeta();
   card.removeAll(true);
   const colors={common:0xb5b6ae,rare:0x66b7e6,epic:0xb98af0,legendary:0xf0c75d},names={common:'YAYGIN',rare:'NADİR',epic:'DESTANSI',legendary:'EFSANEVİ'},c=this.add.graphics();
   c.fillGradientStyle(colors[best.rarity],0x253b36,0x172b29,0x172b29,1).fillRoundedRect(-112,-132,224,264,18);c.lineStyle(4,colors[best.rarity],1).strokeRoundedRect(-112,-132,224,264,18);
   const crest=this.add.star(0,-48,8,19,52,colors[best.rarity]).setAlpha(.92),rarityText=this.add.text(0,-105,names[best.rarity],{fontSize:'16px',fontStyle:'bold',color:'#fff2d1'}).setOrigin(.5);
   const resultNames=TYPES[chosen.type].name+' × '+quantity;
   const unitText=this.add.text(0,34,resultNames,{fontFamily:'Georgia',fontSize:'15px',fontStyle:'bold',color:'#fff0d5',align:'center',wordWrap:{width:190}}).setOrigin(.5);
   const sub=this.add.text(0,88,'+'+quantity+' AYNI TÜR ASKER KOLEKSİYONA EKLENDİ',{fontSize:'10px',fontStyle:'bold',color:'#bcebd3',align:'center',wordWrap:{width:205}}).setOrigin(.5);
   card.add([c,crest,rarityText,unitText,sub]);this.tweens.add({targets:[crest,card],scale:1.12,duration:360,yoyo:true,ease:'Back.easeOut'});
   for(let i=0;i<22;i++){const p=this.add.circle(640,360,Phaser.Math.Between(2,5),colors[best.rarity]).setDepth(620);this.tweens.add({targets:p,x:640+Phaser.Math.Between(-210,210),y:360+Phaser.Math.Between(-170,170),alpha:0,scale:.2,duration:850,onComplete:()=>p.destroy()});}
   label.setText('ASKERLER KOLEKSİYONA EKLENDİ');
   const close=this.add.text(640,540,'DEVAM ET',{fontSize:'17px',fontStyle:'bold',color:'#fff0d5',backgroundColor:'#8c4939',padding:{x:28,y:13}}).setOrigin(.5).setInteractive({useHandCursor:true}).on('pointerup',()=>{
    layer.destroy(true);if(this.packPreview){this.packPreview.meta.walk.forEach(t=>t.stop());this.tweens.killTweensOf(this.packPreview.meta.body);this.packPreview.destroy();this.packPreview=null;}
    this.packLayer=null;this.packOpening=false;if(this.armoryOpen)this.drawArmory();if(this.menuPackLayer)this.showMenuPacks();
   });layer.add(close);
  }});
 }
 say(msg){this.toast.setText(msg).setAlpha(1).setScale(1);this.tweens.killTweensOf(this.toast);this.tweens.add({targets:this.toast,alpha:0,delay:2100,duration:450});}
 pause(){
  if(this.ended)return;
  if(!this.paused){
   this.paused=true;this.pauseLayer=this.add.container(0,0).setDepth(400);
   const shade=this.add.rectangle(0,0,W,H,0x080e13,.84).setOrigin(0).setInteractive(),panel=this.add.graphics();
   panel.fillStyle(0x172329,.99).fillRoundedRect(390,205,500,390,18);panel.lineStyle(2,0xc6a66e,.95).strokeRoundedRect(390,205,500,390,18);panel.fillStyle(0x963f34,1).fillRect(390,205,7,390);
   this.pauseLayer.add([shade,panel,this.add.text(640,250,'SEFER DURAKLATILDI',{fontFamily:'Georgia',fontSize:'30px',fontStyle:'bold',color:'#f2dfbd'}).setOrigin(.5)]);
   const addButton=(y,label,fn,primary=false)=>{const bg=this.add.graphics();bg.fillStyle(primary?0x914337:0x26363a,1).fillRoundedRect(-205,-27,410,54,9);bg.lineStyle(1.5,primary?0xe0bd83:0x8f9a8d,.9).strokeRoundedRect(-205,-27,410,54,9);const t=this.add.text(0,0,label,{fontSize:'18px',fontStyle:'bold',color:'#fff0d5'}).setOrigin(.5),hit=this.add.rectangle(0,0,410,54,0xffffff,0).setInteractive({useHandCursor:true}).on('pointerup',fn);this.pauseLayer.add(this.add.container(640,y,[bg,t,hit]));};
   addButton(340,'SEFERE DEVAM ET',()=>this.pause(),true);addButton(420,'BÖLÜMÜ YENİDEN BAŞLAT',()=>this.retryLevel());addButton(500,'ANA MENÜYE DÖN',()=>this.returnToMainMenu());
  }else{this.pauseLayer?.destroy(true);this.pauseLayer=null;this.paused=false;}
 }
 showMissionBriefing(){
  const m=MISSION_STORY[Math.max(0,Math.min(MISSION_STORY.length-1,this.level-1))];this.paused=true;
  const root=this.briefingLayer=this.add.container(0,0).setDepth(480),shade=this.add.rectangle(0,0,W,H,0x081019,.92).setOrigin(0).setInteractive(),art=this.add.graphics();
  art.fillGradientStyle(0x14232c,0x14232c,0x45382c,0x45382c,1).fillRect(0,0,W,H);art.fillStyle(0x0b151a,.7).fillRect(0,0,510,H);art.fillStyle(0xc69a58,.16).fillCircle(1035,185,150);art.fillStyle(0xe5c58a,.8).fillCircle(1035,185,42);art.fillStyle(0x1d2b2b,.9).fillRect(0,470,W,250);
  for(let i=0;i<9;i++){const x=640+i*70,h=80+(i%3)*24;art.fillStyle(i%2?0x34413e:0x263633).fillRect(x,470-h,48,h);art.fillStyle(0x172321).fillTriangle(x-8,470-h,x+24,445-h,x+56,470-h);}
  root.add([art,shade]);root.add(this.add.text(76,64,'SEFER DEFTERİ  /  BÖLÜM '+String(this.level).padStart(2,'0'),{fontSize:'14px',fontStyle:'bold',color:'#d5b777',letterSpacing:3}).setDepth(481));
  root.add(this.add.text(76,112,m[0],{fontFamily:'Georgia',fontSize:'38px',fontStyle:'bold',color:'#f4dfb5',stroke:'#1d1a16',strokeThickness:4,wordWrap:{width:620}}).setDepth(481));
  root.add(this.add.text(78,185,m[1],{fontSize:'19px',color:'#e5dfd1',lineSpacing:8,wordWrap:{width:590}}).setDepth(481));
  const info=(y,h,b,c)=>{const p=this.add.graphics();p.fillStyle(0x17252a,.96).fillRoundedRect(76,y,590,76,9);p.fillStyle(c,1).fillRoundedRect(76,y,5,76,2);p.lineStyle(1,0x9a805a,.65).strokeRoundedRect(76,y,590,76,9);root.add(p);root.add(this.add.text(96,y+12,h,{fontSize:'12px',fontStyle:'bold',color:'#d6b875',letterSpacing:1.5}).setDepth(482));root.add(this.add.text(96,y+34,b,{fontSize:'15px',color:'#f1e6cf',wordWrap:{width:545}}).setDepth(482));};
  info(330,'İSTİHBARAT',m[2],0xa95a46);info(420,'KUMANDANIN EMRİ',m[3],0x6c9877);
  root.add(this.add.text(78,530,'HEDEF  •  DÜŞMAN KALESİNİ ELE GEÇİR',{fontSize:'15px',fontStyle:'bold',color:'#f1d18b',letterSpacing:1}).setDepth(482));root.add(this.add.text(78,565,'Birliğini tertip et. Hatlarını koru. Sancağı ileri taşı.',{fontSize:'14px',color:'#c9c3b5'}).setDepth(482));
  const start=this.add.container(920,590),bg=this.add.graphics();bg.fillStyle(0x8b4335,1).fillRoundedRect(-160,-31,320,62,9);bg.lineStyle(2,0xe2c58a,1).strokeRoundedRect(-160,-31,320,62,9);
  const label=this.add.text(0,0,'MUHAREBEYE GİR  ›',{fontSize:'20px',fontStyle:'bold',color:'#fff0d5'}).setOrigin(.5),hit=this.add.rectangle(0,0,320,62,0xffffff,0).setInteractive({useHandCursor:true}).on('pointerup',()=>{root.destroy(true);this.briefingLayer=null;this.paused=false;this.say('Emir verildi. '+m[0]+' başladı.');});start.add([bg,label,hit]);root.add(start);
  root.add(this.add.text(920,646,'AKINCI BİRLİĞİ  •  SERHAT SEFERİ',{fontSize:'11px',fontStyle:'bold',color:'#c5aa78',letterSpacing:2}).setOrigin(.5).setDepth(481));
 }

 showMainMenu(){
  this.paused=true;
  const root=this.menuLayer=this.add.container(0,0).setDepth(500),g=this.add.graphics();
  // Full-screen original campaign illustration: Bosphorus, imperial skyline and palace walls.
  g.fillGradientStyle(0x152b3b,0x243e4b,0x9b7052,0x4d3931,1).fillRect(0,0,W,H);
  g.fillStyle(0xf2c78a,.06).fillCircle(300,175,220);g.fillStyle(0xf2cf9b,.13).fillCircle(300,175,145);g.fillStyle(0xffe3b4,.92).fillCircle(300,175,48);
  // Layered clouds and distant hills.
  for(const [x,y,w] of [[70,110,160],[490,95,190],[660,175,150],[130,260,210]]){
   g.fillStyle(0xe8d8bf,.1).fillEllipse(x,y,w,19).fillEllipse(x-w*.18,y-5,w*.42,17).fillEllipse(x+w*.2,y-4,w*.4,15);
  }
  g.fillStyle(0x30464a,.78).fillTriangle(-40,460,160,280,390,460).fillTriangle(260,460,520,255,790,460).fillTriangle(610,460,875,290,1160,460).fillTriangle(940,460,1160,320,1370,460);
  // Bosphorus water, shorelines and distant bridge.
  g.fillGradientStyle(0x426f7a,0x426f7a,0x1b3a48,0x1b3a48,1).fillRect(0,430,W,120);
  g.fillStyle(0x9dc0bd,.22).fillRect(0,442,W,2);
  for(let i=0;i<22;i++){const x=(i*73+17)%W,y=450+(i*29)%75;g.lineStyle(1,0xd8d9c4,.16).lineBetween(x,y,x+30+(i%4)*10,y);}
  g.lineStyle(5,0x3c3d39,.85).beginPath().moveTo(0,405).lineTo(150,385).lineTo(300,405).lineTo(450,385).lineTo(600,405).strokePath();
  for(const x of [140,300,460]){g.fillStyle(0x3c3d39,1).fillRect(x,386,8,65);g.fillStyle(0x3c3d39,1).fillTriangle(x-12,390,x+4,365,x+20,390);}
  // Distant city: houses, domes and minarets with warm window lights.
  for(let i=0;i<20;i++){
   const x=i*67-10,h=38+(i*23)%58,w=42+(i%3)*8,base=430;
   g.fillStyle(i%2?0x35413d:0x414842,.9).fillRect(x,base-h,w,h);
   g.fillStyle(0x252f2e,.95).fillTriangle(x-5,base-h,x+w/2,base-h-17,x+w+5,base-h);
   if(i%3===0){g.fillStyle(0x46514a,.95).fillEllipse(x+w/2,base-h-3,38,19);g.fillStyle(0x273532,1).fillRect(x+w/2-3,base-h-17,6,15);g.fillStyle(0xb89561,.9).fillTriangle(x+w/2-5,base-h-17,x+w/2,base-h-28,x+w/2+5,base-h-17);}
   for(let j=0;j<2;j++){g.fillStyle(0xf0c47e,.52).fillRoundedRect(x+9+j*17,base-h+15,5,9,2);}
  }
  // Prominent palace complex, domes, arches and four minarets.
  g.fillStyle(0x202f30,.95).fillRect(515,338,440,116);
  g.fillStyle(0x46544b,1).fillRect(500,329,470,16);
  for(let i=0;i<11;i++){const x=520+i*42;g.fillStyle(0x253331,1).fillRect(x,355,10,95);g.fillStyle(0x7c735b,.75).fillRect(x-4,350,18,6);g.fillStyle(0x253331,1).fillTriangle(x-9,356,x+5,333,x+19,356);}
  g.fillStyle(0x293936,1).fillRect(620,280,250,64);g.fillStyle(0x536255,1).fillEllipse(745,280,265,82);g.fillStyle(0x9e8057,.9).fillEllipse(745,260,205,22);
  g.fillStyle(0x293936,1).fillRect(710,235,70,36);g.fillStyle(0x536255,1).fillEllipse(745,234,85,42);g.fillStyle(0xb28f5c,.95).fillTriangle(735,214,745,184,755,214);
  for(const x of [570,665,840,930]){
   g.fillStyle(0x293936,1).fillRect(x,215,14,185);g.fillStyle(0x536255,1).fillTriangle(x-11,219,x+7,169,x+25,219);
   g.fillStyle(0x293936,1).fillRect(x-6,260,26,6);g.fillStyle(0xc5a16a,.9).fillCircle(x+7,165,3);
  }
  // Palace gardens, trees and courtyard lamps.
  for(const x of [465,505,975,1020]){
   g.fillStyle(0x302b22,.95).fillRect(x,398,7,58);g.fillStyle(0x34533c,.98).fillEllipse(x+3,385,52,55);g.fillStyle(0x58704b,.8).fillEllipse(x-8,376,25,28);g.fillStyle(0x70805a,.45).fillEllipse(x+11,368,20,20);
  }
  for(const x of [490,1000]){
   g.fillStyle(0x29231d,1).fillRoundedRect(x-3,420,6,50,2);g.fillStyle(0xb68a51,1).fillRoundedRect(x-9,416,18,6,3);g.fillStyle(0xffc16a,.2).fillCircle(x,410,26);g.fillStyle(0xffd58a,1).fillTriangle(x,398,x+6,414,x-6,414);
  }
  // Foreground stone approach with perspective joints.
  g.fillStyle(0x182a2a,.97).fillRect(0,535,W,185);
  g.fillGradientStyle(0x4b5144,0x4b5144,0x1c2928,0x1c2928,1).fillRect(0,545,W,175);
  for(let i=0;i<16;i++){const x=i*88;g.lineStyle(1,0xd2b987,.16).lineBetween(x,548,x+95,720);g.lineStyle(1,0xd2b987,.1).lineBetween(x+35,548,x-30,720);}
  // A mounted akıncı silhouette in the foreground, with horse, rider and standard.
  g.fillStyle(0x101a1b,.45).fillEllipse(410,665,340,28);
  g.fillStyle(0x392b21,1).fillEllipse(400,625,180,62);g.fillStyle(0x493326,1).fillEllipse(470,607,62,76);
  g.fillStyle(0x493326,1).fillTriangle(478,590,508,535,527,600);g.fillStyle(0x5d402d,1).fillEllipse(520,555,38,31);
  g.fillStyle(0x1e1a17,1).fillTriangle(500,541,502,520,515,543);g.fillStyle(0x1e1a17,1).fillTriangle(520,541,536,524,531,548);
  g.fillStyle(0x1a1a17,1).fillCircle(530,553,3);g.lineStyle(8,0x2c211a).lineBetween(372,644,360,690);g.lineStyle(8,0x2c211a).lineBetween(430,644,438,690);g.lineStyle(8,0x2c211a).lineBetween(468,638,480,685);
  g.fillStyle(0x8e3930,1).fillRoundedRect(382,590,77,38,6);g.fillStyle(0xc8a46a,.9).fillRect(388,600,64,3);
  g.fillStyle(0x2e5944,1).fillRoundedRect(395,544,36,58,7);g.fillStyle(0xbba16b,1).fillEllipse(413,536,35,13);g.fillStyle(0xdbc18a,1).fillCircle(413,521,12);g.fillStyle(0x315b45,1).fillTriangle(399,523,413,492,427,523);
  g.lineStyle(5,0x3c2c20).lineBetween(431,554,463,520);g.lineStyle(3,0xd8d2bd).lineBetween(463,520,472,505);
  g.fillStyle(0x3a2b20,1).fillRect(340,480,5,175);g.fillStyle(0xa03d34,1).fillTriangle(345,485,345,548,420,515);g.fillStyle(0xd2b16d,1).fillCircle(342,477,4);
  // Left title panel with a thin engraved border.
  g.fillStyle(0x091419,.66).fillRoundedRect(48,48,510,410,16);g.lineStyle(2,0xc5a36b,.72).strokeRoundedRect(48,48,510,410,16);
  g.lineStyle(1,0xf1d7a2,.3).strokeRoundedRect(58,58,490,390,12);
  // Right command panel.
  g.fillStyle(0x0c191d,.9).fillRoundedRect(785,104,442,522,18);g.lineStyle(2,0xc5a36b,.92).strokeRoundedRect(785,104,442,522,18);
  g.fillStyle(0x913e33,1).fillRoundedRect(785,104,9,522,4);
  // Decorative corner ornaments.
  for(const [x,y,dx,dy] of [[70,70,1,1],[535,70,-1,1],[70,438,1,-1],[535,438,-1,-1]]){
   g.lineStyle(2,0xd8bb7d,.85).beginPath().moveTo(x,y+dy*25).lineTo(x,y).lineTo(x+dx*25,y).strokePath();
  }
  root.add(g);
  const add=o=>{root.add(o);return o;};
  add(this.add.text(92,88,'SERHAT SEFERİ  •  OSMANLI DEVLETİ',{fontSize:'13px',fontStyle:'bold',color:'#d8bd8b',letterSpacing:2.5}).setOrigin(0));
  add(this.add.text(88,146,'AKINCI',{fontFamily:'Georgia',fontSize:'76px',fontStyle:'bold',color:'#f7e8cb',stroke:'#171e1b',strokeThickness:6,shadow:{offsetX:0,offsetY:5,color:'#000000',blur:14,fill:true}}).setOrigin(0));
  add(this.add.text(92,222,'BİRLİĞİ',{fontFamily:'Georgia',fontSize:'50px',fontStyle:'bold',color:'#d8b878',stroke:'#171e1b',strokeThickness:4}).setOrigin(0));
  const underline=this.add.graphics();underline.lineStyle(2,0xc9a76c,.95).lineBetween(94,300,485,300);underline.fillStyle(0xc9a76c,1).fillCircle(94,300,4).fillCircle(485,300,4);root.add(underline);
  add(this.add.text(94,327,'HUDUTLARDA BİR DESTAN YAZ.',{fontSize:'17px',fontStyle:'bold',color:'#f0dfc1',letterSpacing:1.2}).setOrigin(0));
  add(this.add.text(94,359,'Ordunu kur. Kaleni koru. Sancağını ileri taşı.',{fontSize:'14px',color:'#d3c8b4'}).setOrigin(0));
  add(this.add.text(94,414,'SEFER DEFTERİ  •  BÖLÜM '+this.level+' / 20',{fontSize:'13px',fontStyle:'bold',color:'#d7b77c',letterSpacing:1.5}).setOrigin(0));
  add(this.add.text(94,438,LEVELS[Math.min(this.level-1,LEVELS.length-1)].name,{fontSize:'14px',fontStyle:'bold',color:'#f1e2c9'}).setOrigin(0));
  add(this.add.text(1005,143,'KARARGÂH',{fontFamily:'Georgia',fontSize:'26px',fontStyle:'bold',color:'#f1dcb4'}).setOrigin(.5));
  add(this.add.text(1005,177,'SEFER EMİRLERİ',{fontSize:'11px',fontStyle:'bold',color:'#bda77d',letterSpacing:2}).setOrigin(.5));
  const makeItem=(y,label,sub,fn,primary=false)=>{
   const c=this.add.container(840,y),bg=this.add.graphics();
   const draw=(hover=false)=>{bg.clear();bg.fillStyle(hover?(primary?0xa34e3e:0x30483e):(primary?0x873c32:0x1d302d),.99).fillRoundedRect(0,0,330,66,9);bg.fillStyle(0xffffff,hover?.055:.025).fillRoundedRect(5,5,320,21,6);bg.fillStyle(primary?0xe0bf80:0xa17d4d,1).fillRoundedRect(0,0,5,66,2);bg.lineStyle(1.5,primary?0xe4c58a:0x9c885f,.92).strokeRoundedRect(0,0,330,66,9);};
   draw();
   const mark=this.add.graphics();mark.lineStyle(2,primary?0xf0d59c:0xc8a76d,.9).strokeCircle(24,33,13);mark.lineStyle(2,primary?0xf0d59c:0xc8a76d,.9).beginPath().moveTo(18,33).lineTo(30,33).moveTo(24,27).lineTo(24,39).strokePath();
   const title=this.add.text(48,12,label,{fontSize:'17px',fontStyle:'bold',color:'#fff1d8'}).setOrigin(0);
   const detail=this.add.text(48,38,sub,{fontSize:'11px',color:'#d8cbb5',wordWrap:{width:260}}).setOrigin(0);
   const hit=this.add.rectangle(165,33,330,66,0xffffff,0).setInteractive({useHandCursor:true}).on('pointerover',()=>{draw(true);this.tweens.add({targets:c,x:850,duration:110,ease:'Sine.easeOut'});}).on('pointerout',()=>{draw(false);this.tweens.add({targets:c,x:840,duration:130,ease:'Sine.easeOut'});}).on('pointerup',fn);
   c.add([bg,mark,title,detail,hit]);root.add(c);
  };
  makeItem(210,this.level>1?'SEFERE DEVAM ET':'SEFERE BAŞLA','Bölüm '+this.level+'  •  Muharebeye hazırlan',()=>this.startCurrentLevel(),true);
  makeItem(288,'BİRLİK OCAĞI','Asker koleksiyonunu ve yapılarını düzenle',()=>{this.armoryTab='units';this.armoryScroll=0;showInfo('BİRLİK OCAĞI',['Muharebeye girdikten sonra alt kısımdaki Birlik Ocağı düğmesini kullan.','Asker kartlarını kaydırarak seçebilir, akçe ile temel birlik yetiştirebilirsin.','Paketlerden yeni birlikler ve yerleştirme hakları kazanılır.']);});
  makeItem(366,'PAKETLER','Zümrüt ile yeni birlikler kazan',()=>this.showMenuPacks());
  makeItem(444,'SEFER REHBERİ','Görevler, düşmanlar ve kumanda bilgileri',()=>showInfo('SEFER REHBERİ',['Her bölümün kendine mahsus arazi ve düşman düzeni vardır.','Yaya ve okçular başlangıç birlikleridir. Yeni birlikler sefer ilerledikçe açılır.','Kale sağlığı sıfıra inmeden düşman kalesini ele geçir.']));
  makeItem(522,'KUMANDA','Hücum, siper ve geliştirme emirleri',()=>showInfo('KUMANDA',['Q: Hücum emri.  E: Siper emri.','R: Silah ustalığı.  T: Zırh talimi.','Boşluk: Seferi duraklat.','Dokunmatik ekranda muharebe düğmelerini kullan.']));
  const showInfo=(heading,lines)=>{
   this.menuInfoLayer?.destroy(true);const panel=this.menuInfoLayer=this.add.container(0,0).setDepth(700),shade=this.add.rectangle(0,0,W,H,0x071014,.9).setOrigin(0).setInteractive(),box=this.add.graphics();
   box.fillStyle(0x142522,.99).fillRoundedRect(270,180,740,370,16);box.lineStyle(2,0xc9a76c,.95).strokeRoundedRect(270,180,740,370,16);box.fillStyle(0x943f34,1).fillRoundedRect(270,180,7,370,3);
   panel.add([shade,box,this.add.text(330,220,heading,{fontFamily:'Georgia',fontSize:'29px',fontStyle:'bold',color:'#f0d8a9'})]);
   lines.forEach((line,i)=>panel.add(this.add.text(332,286+i*48,'•  '+line,{fontSize:'16px',color:'#e5dfd1',wordWrap:{width:610}})));
   const back=this.add.text(640,495,'KARARGÂHA DÖN',{fontSize:'15px',fontStyle:'bold',color:'#fff0d5',backgroundColor:'#874337',padding:{x:26,y:13}}).setOrigin(.5).setInteractive({useHandCursor:true}).on('pointerup',()=>{panel.destroy(true);this.menuInfoLayer=null;});panel.add(back);
  };
  // Reset remains deliberately separated from ordinary navigation.
  const reset=this.add.text(1005,602,'İLERLEMEYİ SIFIRLA',{fontSize:'12px',fontStyle:'bold',color:'#e7c7b7',backgroundColor:'#4c2927',padding:{x:17,y:9}}).setOrigin(.5).setInteractive({useHandCursor:true}).on('pointerup',()=>{
   const modal=this.confirmResetLayer=this.add.container(0,0).setDepth(750),shade=this.add.rectangle(0,0,W,H,0x071014,.92).setOrigin(0).setInteractive(),box=this.add.graphics();
   box.fillStyle(0x182723,.99).fillRoundedRect(330,225,620,260,16);box.lineStyle(2,0xc9a76c,.95).strokeRoundedRect(330,225,620,260,16);
   modal.add([shade,box,this.add.text(640,270,'SEFER KAYDI SİLİNSİN Mİ?',{fontSize:'24px',fontStyle:'bold',color:'#f2dfbd'}).setOrigin(.5),this.add.text(640,325,'Bölümler, zümrütler ve açılmış birlikler sıfırlanır.',{fontSize:'16px',color:'#e5dfd1'}).setOrigin(.5)]);
   const cancel=this.add.text(500,415,'VAZGEÇ',{fontSize:'15px',fontStyle:'bold',color:'#fff0d5',backgroundColor:'#34443c',padding:{x:22,y:12}}).setOrigin(.5).setInteractive({useHandCursor:true}).on('pointerup',()=>{modal.destroy(true);this.confirmResetLayer=null;});
   const yes=this.add.text(780,415,'EVET, SIFIRLA',{fontSize:'15px',fontStyle:'bold',color:'#fff0d5',backgroundColor:'#914337',padding:{x:22,y:12}}).setOrigin(.5).setInteractive({useHandCursor:true}).on('pointerup',()=>this.resetAllProgress());modal.add([cancel,yes]);
  });
  root.add(reset);
  add(this.add.text(94,615,'AKÇE  '+this.gold+'     ◆  ZÜMRÜT  '+this.gems,{fontSize:'14px',fontStyle:'bold',color:'#e6d5b5'}).setOrigin(0));
  // Animated standards, drifting clouds and drifting sparks.
  const flag=this.add.graphics();flag.fillStyle(0x9d4438,1).fillTriangle(344,478,344,542,420,510);flag.lineStyle(4,0x4b3524,1).lineBetween(340,468,340,656);root.add(flag);
  this.tweens.add({targets:flag,angle:{from:-1.1,to:1.1},duration:950,yoyo:true,repeat:-1});
  for(let i=0;i<22;i++){const x=560+(i*31)%220,y=485+(i*17)%195,mote=this.add.circle(x,y,1.5+(i%3),i%2?0xe8c17d:0xb96b48,.5).setDepth(510);root.add(mote);this.tweens.add({targets:mote,x:x+Phaser.Math.Between(-12,12),y:y-Phaser.Math.Between(24,65),alpha:.06,duration:2100+(i%5)*300,yoyo:true,repeat:-1,delay:i*65});}
 }

  showMenuRoster(){
  this.menuRosterLayer?.destroy(true);
  const root=this.menuRosterLayer=this.add.container(0,0).setDepth(570),shade=this.add.rectangle(0,0,W,H,0x071014,.96).setOrigin(0).setInteractive(),panel=this.add.graphics();
  panel.fillStyle(0x142521,.99).fillRoundedRect(36,64,1208,590,16);panel.lineStyle(2,0xc7a66f,.95).strokeRoundedRect(36,64,1208,590,16);
  panel.fillStyle(0x8e4035,1).fillRoundedRect(36,64,8,590,3);root.add([shade,panel]);
  root.add(this.add.text(640,91,'BİRLİK OCAĞI',{fontFamily:'Georgia',fontSize:'30px',fontStyle:'bold',color:'#f1dcb4'}).setOrigin(.5));
  root.add(this.add.text(640,129,'ASKER KOLEKSİYONU  •  AÇILAN BİRLİKLER VE YERLEŞTİRME HAKLARI',{fontSize:'12px',fontStyle:'bold',color:'#c8ad7b',letterSpacing:1.5}).setOrigin(.5));
  Object.entries(TYPES).forEach(([key,v],i)=>{
   const col=i%5,row=Math.floor(i/5),x=55+col*235,y=158+row*150,box=this.add.container(x,y),g=this.add.graphics();
   const unlocked=!!this.unlockedUnits[key],count=this.reserves[key]??0,unlimited=key==='sword'||key==='bow';
   g.fillStyle(unlocked?0x253a31:0x20282a,.98).fillRoundedRect(0,0,218,132,9);g.lineStyle(1.4,unlocked?0xb79b65:0x625e55,.9).strokeRoundedRect(0,0,218,132,9);
   g.fillStyle(unlocked?v.color:0x55544c,.95).fillRoundedRect(8,8,58,82,7);
   const portrait=this.soldier(37,key,false,1,2);portrait.setPosition(37,91).setScale(.52);portrait.meta.walk.forEach(t=>t.stop());this.tweens.killTweensOf(portrait.meta.body);
   box.add(g);box.add(portrait);
   box.add(this.add.text(76,12,v.name,{fontSize:'15px',fontStyle:'bold',color:unlocked?'#fff0d5':'#c9c2b5'}));
   box.add(this.add.text(76,40,'CAN  '+v.hp+'   •   HASAR  '+v.damage,{fontSize:'10px',fontStyle:'bold',color:'#d9c8a7'}));
   box.add(this.add.text(76,61,'HIZ  '+v.speed+'   •   MENZİL  '+v.range,{fontSize:'10px',color:'#c7d0c2'}));
   box.add(this.add.text(76,91,unlocked?(unlimited?'SINIRSIZ • AKÇE İLE YETİŞTİR':'HAK: '+count+' • AÇILDI'):'KİLİTLİ • PAKETTEN ÇIKAR',{fontSize:'10px',fontStyle:'bold',color:unlocked?'#a9e0bc':'#d3a69b'}));
   root.add(box);
  });
  const back=this.add.text(640,620,'KARARGÂHA DÖN',{fontSize:'15px',fontStyle:'bold',color:'#fff0d5',backgroundColor:'#874337',padding:{x:26,y:12}}).setOrigin(.5).setInteractive({useHandCursor:true}).on('pointerup',()=>{root.destroy(true);this.menuRosterLayer=null;});
  root.add(back);
 }

 showMenuPacks(){
  this.menuPackLayer?.destroy(true);
  const root=this.menuPackLayer=this.add.container(0,0).setDepth(560);
  const shade=this.add.rectangle(0,0,W,H,0x080f12,.94).setOrigin(0).setInteractive();
  const panel=this.add.graphics();panel.fillStyle(0x172a28,.99).fillRoundedRect(65,115,1150,500,18);panel.lineStyle(3,0xc6a66e,.95).strokeRoundedRect(65,115,1150,500,18);
  root.add([shade,panel]);
  root.add(this.add.text(640,153,'AKINCI OCAĞI • PAKETLER',{fontFamily:'Georgia',fontSize:'30px',fontStyle:'bold',color:'#f3dfb8'}).setOrigin(.5));
  root.add(this.add.text(640,194,'Mevcut zümrüt: '+this.gems,{fontSize:'16px',fontStyle:'bold',color:'#9de1bd'}).setOrigin(.5));
  PACKS.forEach((p,i)=>{
   const col=i%4,row=Math.floor(i/4),x=82+col*282,y=220+row*168,box=this.add.container(x,y),g=this.add.graphics();
   const accent=[0x8d9b83,0x7897a9,0x9b805c,0x65917a,0x547f9e,0x94714c,0xc3a36b][i]||0x65917a;
   g.fillStyle(0x263b35,1).fillRoundedRect(0,0,252,150,11);g.lineStyle(2,accent,.95).strokeRoundedRect(0,0,252,150,11);
   g.fillStyle(accent,.2).fillCircle(34,34,22);g.lineStyle(2,0xe3c47f,.9).strokeCircle(34,34,16);g.lineBetween(34,19,34,49);g.lineBetween(19,34,49,34);
   const chances=Object.entries(p.weights).filter(([,w])=>w>0).map(([k,w])=>({common:'Yaygın',rare:'Nadir',epic:'Destansı',legendary:'Efsanevi'}[k]+' %'+w)).join(' • ');
   const name=this.add.text(66,17,p.name,{fontSize:'14px',fontStyle:'bold',color:'#fff0d5',wordWrap:{width:175}}).setOrigin(0);
   const detail=this.add.text(16,66,chances+'\\n'+p.detail,{fontSize:'10px',color:'#d8c9a9',align:'center',wordWrap:{width:220},lineSpacing:3}).setOrigin(0);
   const button=this.add.text(126,126,'AÇ  •  '+p.cost+' ZÜMRÜT',{fontSize:'12px',fontStyle:'bold',color:'#fff0d5',backgroundColor:'#8d4436',padding:{x:12,y:7}}).setOrigin(.5).setInteractive({useHandCursor:true}).on('pointerup',()=>this.openPack(p));
   box.add([g,name,detail,button]);root.add(box);
  });
  const back=this.add.text(640,555,'ANA MENÜYE DÖN',{fontSize:'15px',fontStyle:'bold',color:'#f3dfb8',backgroundColor:'#34443c',padding:{x:22,y:11}}).setOrigin(.5).setInteractive({useHandCursor:true}).on('pointerup',()=>{root.destroy(true);this.menuPackLayer=null;});
  root.add(back);
 }
 closeMainMenu(){this.menuLayer?.destroy(true);this.menuLayer=null;this.paused=false;this.say('Sefer başladı. Ordunu hazırla!');}
 startCurrentLevel(){const level=this.level,carry=this.campaignSnapshot();try{localStorage.setItem('akinci-birligi-campaign-v1',JSON.stringify({level,carry}));}catch(e){}this.scene.restart({fresh:true,level,menu:false,carry});}
 returnToMainMenu(){this.saveProgress();const level=this.level,carry=this.campaignSnapshot();this.scene.restart({fresh:true,level,menu:true,carry});}
 startNewCampaign(){try{localStorage.removeItem('akinci-birligi-save-v1');localStorage.removeItem('akinci-birligi-campaign-v1');localStorage.removeItem('akinci-birligi-meta-v1');}catch(e){}this.scene.restart({fresh:true,level:1,menu:false,resetMeta:true});}
 resetAllProgress(){try{localStorage.removeItem('akinci-birligi-save-v1');localStorage.removeItem('akinci-birligi-campaign-v1');localStorage.removeItem('akinci-birligi-meta-v1');}catch(e){}this.scene.restart({fresh:true,level:1,menu:true,resetMeta:true});}
 nextLevel(){const level=Math.min(LEVELS.length,this.level+1),carry=this.campaignSnapshot();carry.gold=Math.min(999,carry.gold+120);carry.food=Math.min(350,carry.food+35);this.saveMeta();try{localStorage.setItem('akinci-birligi-campaign-v1',JSON.stringify({level,carry}));}catch(e){}this.scene.restart({fresh:true,level,menu:false,carry});}
 retryLevel(){const carry=this.campaignSnapshot();this.saveMeta();this.scene.restart({fresh:true,level:this.level,menu:false,carry});}
 finish(win){
  if(this.ended)return;this.ended=true;
  
  this.add.rectangle(640,360,W,H,0x0d1419,.88).setDepth(300);
  const finalWin=win&&this.level>=20;
  const heading=win?(finalWin?'SEFER TAMAMLANDI':'BÖLÜM TAMAMLANDI'):'KALE DÜŞTÜ';
  const sub=win?(finalWin?'Bütün fetih bölümleri tamamlandı.':'Yeni bir harita ve daha çetin bir düşman seni bekliyor.'):'Birliğini yeniden düzenle ve bu bölümü tekrar dene.';
  this.add.text(640,275,heading,{fontSize:'43px',fontStyle:'bold',color:win?'#f1d17f':'#e28c7d',stroke:'#241c17',strokeThickness:7}).setOrigin(.5).setDepth(301);
  this.add.text(640,340,sub,{fontSize:'20px',color:'#fff0d5'}).setOrigin(.5).setDepth(301);
  this.add.text(640,395,'Bölüm '+this.level+' / '+LEVELS.length+'     •     Düşürülen düşman: '+this.kills,{fontSize:'18px',color:'#e9d8b8'}).setOrigin(.5).setDepth(301);
  const label=win?(finalWin?'TEKRAR OYNA':'SONRAKİ BÖLÜM'):'BÖLÜMÜ TEKRAR DENE';
  const action=win?(finalWin?()=>this.startNewCampaign():()=>this.nextLevel()):()=>this.retryLevel();
  const button=this.add.container(640,475).setDepth(302),bg=this.add.graphics();
  bg.fillStyle(0x465d43).fillRoundedRect(-145,-30,290,60,9);bg.lineStyle(2,0xd7b879).strokeRoundedRect(-145,-30,290,60,9);
  const text=this.add.text(0,0,label,{fontSize:'21px',fontStyle:'bold',color:'#fff4d8'}).setOrigin(.5);
  const hit=this.add.rectangle(0,0,290,60,0xffffff,0).setInteractive({useHandCursor:true}).on('pointerdown',action);
  button.add([bg,text,hit]);
 }
}
new Phaser.Game({type:Phaser.AUTO,parent:'game',width:W,height:H,backgroundColor:'#28333a',scene:[AkıncıScene],scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},resolution:Math.min(window.devicePixelRatio||1,2.5),render:{antialias:true,pixelArt:false,roundPixels:false},input:{activePointers:3}});
