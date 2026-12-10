import Phaser from 'phaser';
import './style.css';

const W=1280,H=720,FLOOR=450,LANES=[0,22,44,66,88],MAX_FRIENDS=18,MAX_ENEMIES=20;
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
 init(data){this.startFresh=!!data?.fresh;this.pendingLevel=data?.level??1;this.campaignData=data?.carry??null;this.campaignContext=data?.campaign??null;this.showMenu=data?.menu!==false;}
 resetState(){
  this.level=this.pendingLevel||1;this.gold=420+Math.max(0,this.level-1)*22;this.gems=Math.max(0,this.gems??65);this.rubies=0;this.food=160;this.wave=1;this.age=1;this.kills=0;this.playerHp=1500;this.enemyHp=1500;
  this.packOpening=false;this.packLayer=null;this.packPreview=null;this.upgradeRevealLayer=null;this.friends=[];this.enemies=[];this.buildings=[];this.friendSpawnIndex=0;this.enemySpawnIndex=0;this.elapsed=0;this.enemyClock=0;this.nextRecruitAt=0;this.paused=false;this.ended=false;
  this.weaponLevel=0;this.armorLevel=0;this.unitUpgrades={};this.unlockedUnits={sword:true,bow:true};this.reserves={};this.structureStock={};this.armoryOpen=true;this.chargeTime=0;this.chargeCooldown=0;this.guardTime=0;this.guardCooldown=0;this.enemySiegeClock=0;this.playerSiegeClock=0;
  Object.assign(this.reserves,Object.fromEntries(Object.keys(TYPES).map(k=>[k,(k==='sword'||k==='bow')?999999:0])));Object.assign(this.structureStock,Object.fromEntries(STRUCTURES.map(v=>[v.id,v.stock])));
 }
 create(){
  this.resetState();
  if(!this.startFresh&&!this.campaignData){try{const saved=JSON.parse(localStorage.getItem('akinci-birligi-campaign-v1')||'null');if(saved?.level)this.level=Math.max(1,Math.min(LEVELS.length,saved.level));}catch(e){}}
  if(this.campaignData){this.gold=this.campaignData.gold??210;this.food=this.campaignData.food??110;this.reserves={...this.reserves,...(this.campaignData.reserves||{})};this.structureStock={...this.structureStock,...(this.campaignData.structureStock||{})};this.age=this.campaignData.age??1;this.kills=this.campaignData.kills??0;this.weaponLevel=this.campaignData.weaponLevel??0;this.armorLevel=this.campaignData.armorLevel??0;}
  this.loadMeta();this.unlockedUnits={sword:true,...(this.unlockedUnits||{}),...(this.campaignData?.unlockedUnits||{})};
  this.enemyCastleMax=Math.round(1500*(1+(this.level-1)*.055));this.playerCastleMax=1500;this.enemyHp=this.enemyCastleMax;
  this.isNight=[13,17,20].includes(this.level);
  this.paintLand();this.playerCastle=this.castle(72,false);this.enemyCastle=this.castle(1040,true);this.decor();this.nightAmbience();
  this.hud();this.controls();this.makeBuilding('barracks',258);this.armoryTab='units';this.armoryScroll=0;this.armoryOpen=false;this.armoryToggleLabel?.setText('ASKER & YAPI OCAĞINI AÇ  ▲');this.friends.push(this.soldier(205,'sword',false,1,1));this.friends.push(this.soldier(205,'bow',false,1,3));this.startFresh=false;this.campaignData=null;
  if(this.showMenu)this.showMainMenu();
  this.time.addEvent({delay:1000,loop:true,callback:()=>this.economy()});
  this.time.addEvent({delay:2000,loop:true,callback:()=>this.saveProgress()});

  this.input.keyboard.on('keydown-ONE',()=>this.recruit('sword'));this.input.keyboard.on('keydown-TWO',()=>this.recruit('bow'));this.input.keyboard.on('keydown-THREE',()=>this.recruit('horse'));this.input.keyboard.on('keydown-SPACE',()=>this.pause());
  this.input.keyboard.on('keydown-Q',()=>this.activateCharge());this.input.keyboard.on('keydown-E',()=>this.activateGuard());this.input.keyboard.on('keydown-R',()=>this.upgradeWeapons());this.input.keyboard.on('keydown-T',()=>this.upgradeArmor());
  this.say('Sınır karakolu hazır. İlk birliğini yetiştir!');
 }
 paintLand(){
  const map=LEVELS[(this.level-1)%LEVELS.length],g=this.add.graphics();
  // Layered painterly sky with distant atmospheric silhouettes.
  g.fillGradientStyle(map.sky,map.sky,map.horizon,map.horizon,1).fillRect(0,0,W,FLOOR);
  const sunX=this.level===5?1030:930,sunY=this.level===5?145:132;
  if(![13,17,20].includes(this.level)){
   g.fillStyle(0xffe5b0,.07).fillCircle(sunX,sunY,105);g.fillStyle(0xffe5b0,.1).fillCircle(sunX,sunY,72);g.fillStyle(0xffe9bf,.82).fillCircle(sunX,sunY,39);
   g.fillStyle(0xffffff,.12).fillEllipse(280,115,210,26);g.fillStyle(0xffffff,.09).fillEllipse(335,104,125,20);g.fillStyle(0xffffff,.1).fillEllipse(760,175,190,22);
  }
  // Atmospheric mountain ranges.
  g.fillStyle(map.mountain).fillTriangle(-100,FLOOR,155,190,410,FLOOR).fillTriangle(190,FLOOR,490,238,770,FLOOR).fillTriangle(610,FLOOR,930,174,1230,FLOOR).fillTriangle(1000,FLOOR,1190,245,1390,FLOOR);
  g.fillStyle(map.far).fillTriangle(-60,FLOOR,235,315,505,FLOOR).fillTriangle(355,FLOOR,670,300,945,FLOOR).fillTriangle(780,FLOOR,1080,292,1370,FLOOR);
  g.fillStyle(0xffffff,.1).fillTriangle(112,224,155,190,203,242);g.fillStyle(0xffffff,.08).fillTriangle(445,280,490,238,535,284);g.fillStyle(0xffffff,.1).fillTriangle(875,220,930,174,984,225);
  if(this.level===2){for(const [x,y] of [[155,250],[490,294],[930,232]]){g.fillStyle(0xe8eeee,.9).fillTriangle(x-48,y+34,x,y-48,x+48,y+34);g.fillStyle(0xffffff,.65).fillTriangle(x-23,y+5,x,y-48,x+18,y+5);}}
  if(this.level===3){for(const x of [110,360,670,940,1160]){g.fillStyle(0x694536).fillTriangle(x-72,FLOOR,x,FLOOR-190,x+76,FLOOR);g.fillStyle(0xb27b55,.55).fillTriangle(x-28,FLOOR-30,x,FLOOR-145,x+33,FLOOR-30);}}
  if(this.level===4){g.fillStyle(0x397c91,.9).fillRect(0,315,W,130);for(let i=0;i<12;i++){const x=i*120;g.lineStyle(2,0xd6e0d8,.18).lineBetween(x,350,x+75,350);g.lineStyle(1,0xffffff,.12).lineBetween(x+25,385,x+115,385);}}
  if(this.level===5){for(let i=0;i<10;i++){const x=10+i*135,h=68+(i%3)*29;g.fillStyle(0x45434a).fillRect(x,362-h,92,h);g.fillStyle(0x62564f).fillTriangle(x-9,362-h,x+46,326-h,x+101,362-h);g.fillStyle(0x292e34).fillRect(x+34,362-h+22,22,30);g.fillStyle(0x9b8266,.35).fillRect(x+8,362-h+9,6,h-12);}}
  // Sefer ilerledikçe araziye yeni savaş unsurları eklenir.
  if(this.level%10===1||this.level%10===2){for(let i=0;i<8;i++){const x=80+i*155;g.fillStyle(0x3b3428,.9).fillRoundedRect(x,490-(i%3)*18,55,18,3);g.fillStyle(0x8a714c,.9).fillRect(x+5,493-(i%3)*18,45,6);}}
  if(this.level%10===6||this.level%10===0){for(let i=0;i<7;i++){const x=90+i*180;g.fillStyle(0x777c78,.9).fillEllipse(x,500-(i%2)*22,68,32);g.fillStyle(0xb9c2c1,.45).fillEllipse(x-8,490-(i%2)*22,28,10);}}
  if(this.level%10===7){g.fillStyle(0x315f75,.85).fillRect(0,430,W,45);for(let i=0;i<5;i++){const x=150+i*230;g.fillStyle(0x4c3928).fillRect(x,370,8,60);g.fillStyle(0x9a493b).fillTriangle(x+8,371,x+8,410,x+58,390);}}
  if(this.level%10===2||this.level%10===8){for(let i=0;i<9;i++){const x=45+i*145;g.fillStyle(0x263a2d,.9).fillTriangle(x-22,510,x,445-(i%3)*12,x+22,510);}}
  if(this.level%10===3||this.level%10===9){for(let i=0;i<6;i++){const x=60+i*220;g.fillStyle(0x6b5544,.9).fillRoundedRect(x,478,90,60,5);g.fillStyle(0x342d29).fillRect(x+32,488,25,48);}}
  // Foreground terrain with soft layered bands.
  g.fillGradientStyle(map.ground,map.ground,0x343e32,0x343e32,1).fillRect(0,FLOOR,W,H-FLOOR);
  g.fillStyle(map.path,.9).fillEllipse(640,FLOOR+35,1110,120);g.fillStyle(map.detail,.24).fillEllipse(640,FLOOR+27,880,68);
  for(const lane of LANES){g.lineStyle(1,0xe5d3a4,.10).lineBetween(190,FLOOR-8+lane,1030,FLOOR-8+lane);g.fillStyle(0xe5d3a4,.13).fillCircle(190,FLOOR-8+lane,2);g.fillCircle(1030,FLOOR-8+lane,2);}
  g.fillStyle(0x1d2a23,.16).fillRect(0,FLOOR+2,W,7);
  for(let i=0;i<280;i++){const x=Phaser.Math.Between(0,W),y=Phaser.Math.Between(FLOOR+7,H-5),h=Phaser.Math.Between(4,11);g.lineStyle(1,i%4?0x405b3a:map.detail,Phaser.Math.FloatBetween(.28,.65)).lineBetween(x,y,x+Phaser.Math.Between(-4,4),y-h);}
  for(let i=0;i<55;i++){const x=Phaser.Math.Between(0,W),y=Phaser.Math.Between(FLOOR+12,H-12);g.fillStyle(i%2?0x3d4937:0xb0a071,.28).fillEllipse(x,y,Phaser.Math.Between(3,8),2);}
  // Distant standards and atmospheric birds.
  for(const x of [315,965]){g.lineStyle(2,0x40382d,.6).lineBetween(x,300,x,370);g.fillStyle(0xa94c3d,.75).fillTriangle(x,302,x,329,x+26,315);}
  this.add.text(640,22,'AKINCI BİRLİĞİ',{fontFamily:'Georgia',fontSize:`${TYPE_SCALE.display}px`,fontStyle:'bold',color:'#f8e4b2',stroke:'#241d17',strokeThickness:7,shadow:{offsetX:0,offsetY:3,color:'#000000',blur:8,fill:true}}).setOrigin(.5).setDepth(100);
  this.add.text(640,55,`${map.name}  •  BÖLÜM ${this.level}/20`,{fontSize:'14px',fontStyle:'bold',color:'#fff3d9',letterSpacing:3,stroke:'#273029',strokeThickness:3}).setOrigin(.5).setDepth(100);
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
  const wall=enemy?0x82716a:0x92958a,light=enemy?0xb09280:0xc0bca7,shade=enemy?0x4d403a:0x525951,roof=enemy?0x713d38:0x365d72;
  // Ground shadow and broad stone curtain wall.
  g.fillStyle(0x171d19,.42).fillEllipse(85,0,270,28);
  g.fillStyle(shade).fillRoundedRect(-18,-180,222,169,5);g.fillStyle(wall).fillRect(-22,-190,220,165);
  g.fillStyle(light,.32).fillRect(-18,-186,210,9);
  // Individual masonry courses.
  for(let row=0;row<7;row++){const y=-174+row*21;g.lineStyle(1,shade,.42).lineBetween(-18,y,194,y);for(let col=0;col<6;col++){const xx=-12+col*37+(row%2?16:0);g.lineStyle(1,shade,.3).lineBetween(xx,y,xx,y+20);}}
  // Gatehouse with recessed arch and timber gate.
  g.fillStyle(shade).fillRoundedRect(45,-104,68,91,28);g.fillStyle(0x252a27).fillRoundedRect(51,-98,56,83,26);g.fillStyle(enemy?0x69483b:0x71543b).fillRoundedRect(57,-91,44,76,21);
  g.lineStyle(3,0xc0a678,.75).strokeRoundedRect(57,-91,44,76,21);g.lineStyle(2,0x3a2d24).lineBetween(79,-87,79,-17);
  for(const y of [-70,-45]){g.fillStyle(0xc6a56c,.7).fillCircle(73,y,2);g.fillCircle(85,y,2);}
  // Side towers, crenellations and roof tiles.
  for(const tx of [-18,146]){
   g.fillStyle(shade).fillRect(tx-4,-222,61,224);g.fillStyle(wall).fillRect(tx-9,-230,59,220);
   g.fillStyle(light,.45).fillRect(tx-5,-225,8,210);
   for(let i=0;i<4;i++)g.fillStyle(wall).fillRect(tx-9+i*16,-244,11,17);
   g.fillStyle(roof).fillTriangle(tx-13,-230,tx+20,-280,tx+54,-230);
   g.fillStyle(0xd6c19a,.45).fillTriangle(tx-7,-231,tx+20,-272,tx+25,-231);
   g.fillStyle(0x272b29).fillRoundedRect(tx+13,-198,15,34,7);
   g.fillStyle(0x3c3028).fillRoundedRect(tx+15,-195,11,29,5);
  }
  // Central keep, parapet and arched windows.
  g.fillStyle(shade).fillRect(31,-285,102,108);g.fillStyle(wall).fillRect(25,-292,104,109);g.fillStyle(light,.45).fillRect(30,-288,8,99);
  g.fillStyle(roof).fillTriangle(20,-291,77,-342,135,-291);g.fillStyle(0xd7c29b,.35).fillTriangle(34,-292,77,-330,80,-292);
  for(let i=0;i<4;i++)g.fillStyle(wall).fillRect(26+i*26,-307,17,17);
  for(const [wx,wy] of [[48,-266],[92,-266],[68,-222],[111,-222]]){g.fillStyle(0x222c2a).fillRoundedRect(wx,wy,12,22,6);g.fillStyle(0xd9c58f,.8).fillRect(wx+5,wy+4,2,8);}
  // Stone corner blocks and crenellated wall top.
  for(let i=0;i<9;i++){g.fillStyle(i%2?light:wall).fillRect(-20+i*25,-202,15,13);}
  g.fillStyle(0x41382f).fillRect(75,-391,4,84);g.fillStyle(enemy?0xb34b3e:0x2f6e91).fillTriangle(79,-389,79,-350,137,-370);
  g.fillStyle(0xe0c27e,.9).fillCircle(78,-394,4);
  c.add(g);c.setScale((enemy?1+(this.level-1)*.012:1)*1.18,enemy?1+(this.level-1)*.012:1);c.add(this.add.text(85,-412,enemy?'DÜŞMAN KALESİ':'AKINCI KALESİ',{fontSize:'15px',fontStyle:'bold',color:'#fff0cf',stroke:'#29231d',strokeThickness:5}).setOrigin(.5));
  const bar=this.add.graphics();this.paintBar(bar,1,enemy);c.add(bar);if(enemy)this.enemyBar=bar;else this.playerBar=bar;return c;
 }

 paintBar(g,r,enemy){g.clear();g.fillStyle(0x241f1a).fillRoundedRect(0,0,204,15,5);g.fillStyle(enemy?0xb54c40:0x77a95d).fillRoundedRect(3,3,198*Math.max(0,r),9,3);g.lineStyle(1,0xd5bd89).strokeRoundedRect(0,0,204,15,5);}
 hud(){
  const panel=(x,y,w,h)=>{const p=this.add.graphics().setDepth(110);p.fillStyle(0x172027,.94).fillRoundedRect(x,y,w,h,12);p.lineStyle(2,0xb99758,.9).strokeRoundedRect(x,y,w,h,12);};
  panel(18,82,330,82);panel(984,82,278,82);
  this.goldText=this.add.text(36,95,'● '+this.gold+' AKÇE',{fontSize:`${TYPE_SCALE.section}px`,fontStyle:'bold',color:'#f8d98f'}).setDepth(112);
  this.foodText=this.add.text(37,126,'ERZAK 160',{fontSize:'15px',color:'#e0e8d4'}).setDepth(112);
  this.gemsText=this.add.text(145,126,'◆ '+this.gems+' ZÜMRÜT',{fontSize:'12px',fontStyle:'bold',color:'#8fe2c0'}).setDepth(112);
  this.rubiesText=this.add.text(255,126,'♦ '+this.rubies+' YAKUT',{fontSize:'12px',fontStyle:'bold',color:'#ff8e9b'}).setDepth(112);
  this.waveText=this.add.text(1130,98,'SEFER 1',{fontSize:'21px',fontStyle:'bold',color:'#f5dda0'}).setOrigin(.5).setDepth(112);
  this.enemyHint=this.add.text(1130,128,'Düşman keşifte',{fontSize:'15px',color:'#f0d2c5'}).setOrigin(.5).setDepth(112);
  this.ageText=this.add.text(640,88,'ÇAĞ I • SINIR BEYLİĞİ',{fontSize:'16px',fontStyle:'bold',color:'#fff0ce'}).setOrigin(.5).setDepth(112);
  if(this.isNight)this.nightText=this.add.text(640,113,'AY IŞIĞINDA SEFER  •  HER 4. DALGA GECE BASKINI',{fontSize:'11px',fontStyle:'bold',color:'#c9d9ef',stroke:'#101b2a',strokeThickness:3}).setOrigin(.5).setDepth(112);
  this.actionButton(350,'HÜCUM','Q',()=>this.activateCharge());this.actionButton(480,'SİPER','E',()=>this.activateGuard());this.actionButton(610,'SİLAH USTASI','R',()=>this.upgradeWeapons());this.actionButton(740,'ZIRH USTASI','T',()=>this.upgradeArmor());
  this.toast=this.add.text(640,184,'',{fontSize:'18px',fontStyle:'bold',color:'#fff4d8',stroke:'#30271e',strokeThickness:4,backgroundColor:'#182329',padding:{x:18,y:9}}).setOrigin(.5).setDepth(210).setAlpha(0);
 }
 actionButton(x,label,key,fn){
  const c=this.add.container(x,125).setDepth(120),g=this.add.graphics();g.fillStyle(0x202c31,.98).fillRoundedRect(0,0,122,40,7);g.lineStyle(1,0xb18c52).strokeRoundedRect(0,0,122,40,7);const t=this.add.text(61,12,label,{fontSize:'12px',fontStyle:'bold',color:'#fff0ce'}).setOrigin(.5);const k=this.add.text(61,29,key,{fontSize:'13px',color:'#d9c69e'}).setOrigin(.5);const hit=this.add.rectangle(61,20,122,40,0xffffff,0).setInteractive({useHandCursor:true}).on('pointerdown',fn);c.add([g,t,k,hit]);
 }
 button(x,w,label,cost,fn){
  const c=this.add.container(x,632).setDepth(120),g=this.add.graphics();
  g.fillStyle(0x202c31,.98).fillRoundedRect(0,0,w,62,9);g.lineStyle(2,0xb18c52).strokeRoundedRect(0,0,w,62,9);g.fillStyle(0x35463e,.7).fillRoundedRect(4,4,w-8,25,6);
  const t=this.add.text(w/2,17,label,{fontSize:'17px',fontStyle:'bold',color:'#fff0ce'}).setOrigin(.5),s=this.add.text(w/2,43,cost,{fontSize:'14px',color:'#e0e6dc'}).setOrigin(.5);
  const hit=this.add.rectangle(w/2,31,w,62,0xffffff,0).setInteractive({useHandCursor:true}).on('pointerdown',fn);c.add([g,t,s,hit]);
 }
 controls(){
  this.armoryToggle=this.add.container(640,706).setDepth(145);
  const bg=this.add.graphics();bg.fillStyle(0x8d4436,.98).fillRoundedRect(-150,-12,300,24,7);bg.lineStyle(2,0xe1bd80).strokeRoundedRect(-150,-12,300,24,7);
  const label=this.add.text(0,0,'OCAK DAİMA AÇIK',{fontSize:'14px',fontStyle:'bold',color:'#fff0d5'}).setOrigin(.5);
  const hit=this.add.rectangle(0,0,300,24,0xffffff,0).setInteractive({useHandCursor:true});
  this.armoryToggle.add([bg,label,hit]);this.armoryToggleLabel=label;
  this.add.text(1236,24,'Ⅱ',{fontSize:'26px',fontStyle:'bold',color:'#f6e4bd',backgroundColor:'#202b31',padding:{x:11,y:4}}).setOrigin(1,0).setDepth(140).setInteractive({useHandCursor:true}).on('pointerdown',()=>this.pause());
 }
 toggleArmory(){this.armoryOpen=!this.armoryOpen;if(this.armoryOpen)this.drawArmory();else{this.armoryLayer?.destroy(true);this.armoryLayer=null;}this.armoryToggleLabel?.setText(this.armoryOpen?'OCAĞI KAPAT  ▼':'ASKER & YAPI OCAĞINI AÇ  ▲');}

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
  this.armoryLayer?.destroy(true);
  const root=this.armoryLayer=this.add.container(0,0).setDepth(135);
  const panel=this.add.graphics();
  panel.fillStyle(0x070d11,1).fillRoundedRect(28,550,1224,154,14);
  panel.lineStyle(3,0xf0cc87,1).strokeRoundedRect(28,550,1224,154,14);
  panel.fillStyle(0x8d4436,1).fillRoundedRect(42,560,5,25,2);
  root.add(panel);
  root.add(this.add.text(58,555,'OCAK',{fontFamily:'Georgia',fontSize:'23px',fontStyle:'bold',color:'#fff0c9',stroke:'#000000',strokeThickness:2}));
  root.add(this.add.text(58,582,'BİRLİK VE İNŞAAT TEŞKİLATI',{fontSize:'10px',fontStyle:'bold',letterSpacing:1.2,color:'#f2d9a9',stroke:'#000000',strokeThickness:1}));
  const tabs=this.add.container(310,557);root.add(tabs);
  const viewport={x:42,y:590,w:1196,h:96};
  const strip=this.add.container(viewport.x,viewport.y);root.add(strip);
  const maskShape=this.make.graphics({x:0,y:0,add:false});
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
  drawTab('GELİŞTİR',372,selected==='upgrades',()=>{this.armoryTab='upgrades';this.armoryScroll=0;this.drawArmory();});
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
  if(selected==='upgrades'){
   const owned=Object.entries(TYPES).filter(([key])=>key==='sword'||key==='bow'||this.unlockedUnits[key]);
   owned.forEach(([key,v],i)=>{
    const levels=this.unitUpgrades[key]||{damage:0,hp:0,speed:0};
    const box=this.add.container(i*370,0),g=this.add.graphics();
    g.fillStyle(0x263a32,.99).fillRoundedRect(0,0,352,88,9);g.lineStyle(1.5,0xb18c52,.95).strokeRoundedRect(0,0,352,88,9);
    const title=this.add.text(12,7,v.name,{fontSize:'14px',fontStyle:'bold',color:'#fff4d8'}).setOrigin(0);
    const stats=this.add.text(12,29,'Hasar '+levels.damage+'/5  •  Dayanıklılık '+levels.hp+'/5  •  Hız '+levels.speed+'/5',{fontSize:'10px',color:'#e8d6b5'}).setOrigin(0);
    box.add([g,title,stats]);
    const makeUpgrade=(x,label,stat,cost,currency)=>{
     const bg=this.add.graphics();bg.fillStyle(0x344a3d,1).fillRoundedRect(x,55,104,25,5);bg.lineStyle(1,0xc5a66e,.8).strokeRoundedRect(x,55,104,25,5);
     const t=this.add.text(x+52,67,label+' '+cost+' '+currency,{fontSize:'9px',fontStyle:'bold',color:'#fff0d5'}).setOrigin(.5);
     const hit=this.add.rectangle(x+52,67,104,25,0xffffff,0).setInteractive({useHandCursor:true}).on('pointerup',()=>this.upgradeUnit(key,stat));
     box.add([bg,t,hit]);
    };
    makeUpgrade(10,'HASAR','damage',8+levels.damage*5,'YAKUT');
    makeUpgrade(124,'ZIRH','hp',7+levels.hp*5,'YAKUT');
    makeUpgrade(238,'HIZ','speed',10+levels.speed*6,'YAKUT');
    strip.add(box);
   });
  }else if(selected==='units'){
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
  const contentWidth=selected==='units'?Object.keys(TYPES).length*238:selected==='upgrades'?Object.entries(TYPES).filter(([key])=>key==='sword'||key==='bow'||this.unlockedUnits[key]).length*370:selected==='buildings'?STRUCTURES.length*272:PACKS.length*390;
  const maxScroll=Math.max(0,contentWidth-viewport.w);
  this.armoryScroll=Phaser.Math.Clamp(this.armoryScroll||0,0,maxScroll);
  strip.x=viewport.x-this.armoryScroll;
  // İnce kaydırma izi, içerikte ne kadar ilerlediğini gösterir.
  const track=this.add.graphics().setDepth(1);
  track.fillStyle(0x34413b,.95).fillRoundedRect(viewport.x,689,viewport.w,3,2);
  const thumbW=maxScroll>0?Math.max(76,viewport.w*viewport.w/contentWidth):viewport.w;
  const thumbX=viewport.x+(maxScroll>0?(this.armoryScroll/maxScroll)*(viewport.w-thumbW):0);
  track.fillStyle(0xd1ad70,1).fillRoundedRect(thumbX,686,thumbW,5,3);
  root.add(track);
  root.add(this.add.text(1218,558,'KAYDIR  ◀  ▶',{fontSize:'11px',fontStyle:'bold',color:'#fff0cf',stroke:'#000000',strokeThickness:1}).setOrigin(1,0));
  root.add(this.add.text(58,694,selected==='packs'?'Paketlerden çıkan askerler koleksiyonuna eklenir. Yerleştirme hakkı bir kullanımlıktır.':'Kartları sağa-sola sürükle. Yaya sınırsızdır; diğer askerler paketlerden çıkar.',{fontSize:'11px',fontStyle:'bold',color:'#f0e4cc',stroke:'#000000',strokeThickness:1}));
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
   track.clear();track.fillStyle(0x34413b,.95).fillRoundedRect(viewport.x,689,viewport.w,3,2);
   const tx=viewport.x+(maxScroll>0?(this.armoryScroll/maxScroll)*(viewport.w-thumbW):0);
   track.fillStyle(0xd1ad70,1).fillRoundedRect(tx,686,thumbW,5,3);
  };
  this.armoryPointerUpHandler=()=>{
   if(this.armoryPointerDown&&this.armoryDragMoved&&Math.abs(this.armoryVelocity)>0.25){
    const destination=Phaser.Math.Clamp(this.armoryScroll+this.armoryVelocity*115,0,maxScroll);
    this.tweens.add({targets:strip,x:viewport.x-destination,duration:Math.min(520,180+Math.abs(this.armoryVelocity)*90),ease:'Cubic.easeOut',onUpdate:()=>{
     this.armoryScroll=viewport.x-strip.x;
     track.clear();track.fillStyle(0x34413b,.95).fillRoundedRect(viewport.x,689,viewport.w,3,2);
     const tx=viewport.x+(maxScroll>0?(this.armoryScroll/maxScroll)*(viewport.w-thumbW):0);
     track.fillStyle(0xd1ad70,1).fillRoundedRect(tx,686,thumbW,5,3);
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
    track.clear();track.fillStyle(0x34413b,.95).fillRoundedRect(viewport.x,689,viewport.w,3,2);
    const tx=viewport.x+(maxScroll>0?(this.armoryScroll/maxScroll)*(viewport.w-thumbW):0);
    track.fillStyle(0xd1ad70,1).fillRoundedRect(tx,686,thumbW,5,3);
   },onComplete:()=>{this.armoryScroll=destination;}});
  };
  this.input.on('wheel',this.armoryWheelHandler);
 }
 makeBuilding(type,x){
  const c=this.add.container(x,FLOOR-3).setDepth(9),g=this.add.graphics();
  if(type==='barracks'){
   g.fillStyle(0x4c3d30).fillRect(-42,-63,84,62);g.fillStyle(0x7b6246).fillRect(-38,-60,76,55);g.fillStyle(0x3c332c).fillTriangle(-48,-59,0,-108,48,-59);g.fillStyle(0x98704a).fillTriangle(-39,-60,0,-99,39,-60);
   g.fillStyle(0x352d26).fillRect(-12,-39,24,34);g.fillStyle(0xc2a66d).fillRect(-4,-37,8,31);g.fillStyle(0x9b4438).fillRect(-32,-51,13,12);
  }else if(type==='tower'){
   g.fillStyle(0x4d4d48).fillRect(-21,-87,42,85);g.fillStyle(0x96958a).fillRect(-17,-82,34,78);g.fillStyle(0x5b5147).fillTriangle(-26,-84,0,-119,26,-84);g.fillStyle(0x8b5a42).fillRect(-5,-63,10,18);g.fillStyle(0x383b36).fillRect(-24,-91,48,8);
  }else if(type==='stable'){
   g.fillStyle(0x4b3b2d).fillRect(-48,-58,96,57);g.fillStyle(0x8b6c48).fillRect(-43,-54,86,49);g.fillStyle(0x42352a).fillTriangle(-52,-55,0,-103,52,-55);g.fillStyle(0x60452f).fillRect(-18,-37,36,32);g.fillStyle(0xd4b77a).fillRect(-3,-36,6,31);g.fillStyle(0x594332).fillEllipse(27,-20,25,14);
  }else if(type==='farm'){
   g.fillStyle(0x80623c).fillRect(-48,-20,96,19);for(let i=0;i<5;i++){g.lineStyle(3,0x4f713d).lineBetween(-38+i*18,-19,-38+i*18,-52);g.fillStyle(0xc5a64e).fillEllipse(-38+i*18,-49,13,20);}
  }
  c.add(g);const buildingName={barracks:'KIŞLA',tower:'OKÇU KULESİ',stable:'AHIR',farm:'ÇİFTLİK'}[type]??'YAPI';c.add(this.add.text(0,-125,buildingName,{fontSize:'12px',fontStyle:'bold',color:'#fff3d5',stroke:'#31271d',strokeThickness:3}).setOrigin(.5));
  this.buildings.push({type,x,cool:0});
 }
 recruit(type,enemy=false){
  if(this.ended)return;const spec=TYPES[type];if(!spec)return;
  const team=enemy?this.enemies:this.friends;
  
  if(!enemy&&(type==='sword'||type==='bow')&&this.gold<spec.cost){this.say('Yaya yetiştirmek için '+spec.cost+' akçe gerekli.');return;}
  if(team.length>=(enemy?MAX_ENEMIES:MAX_FRIENDS)){if(!enemy)this.say('Birlik safları dolu. Önce mevcut askerlerin ilerlesin.');return;}
  if(!enemy){if(type!=='sword'&&type!=='bow'&&!this.unlockedUnits[type]){this.say(spec.name+' henüz koleksiyonunda yok. Paketlerden çıkar.');return;}if(type!=='sword'&&type!=='bow'&&(this.reserves[type]??0)<=0){this.say(spec.name+' yerleştirme hakkı bitti. Yeniden paket açmalısın.');return;}if(type==='sword'||type==='bow'){this.gold-=spec.cost;}else{this.reserves[type]--;this.saveMeta();}this.refresh();if(this.armoryOpen)this.drawArmory();}
  const lane=enemy?(this.enemySpawnIndex++%LANES.length):(this.friendSpawnIndex++%LANES.length),rank=Math.floor(((enemy?this.enemySpawnIndex:this.friendSpawnIndex)-1)/LANES.length);
  const spawn=enemy?1015+rank*50:205-rank*50;
  const u=this.soldier(spawn,type,enemy,enemy?-1:1,lane);if(enemy&&this.nightRaidWave)u.meta.nightRaid=true;team.push(u);
 }
 soldier(x,type,enemy,dir,lane=2){
  const s=TYPES[type],c=this.add.container(x,FLOOR-8+LANES[lane]).setDepth(30+lane*.15),cloth=enemy?0x8f4038:(s.color??0x3f6b50),skin=0xd9ae86,legs=[];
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
   for(const lx of [-7,6]){const leg=this.add.rectangle(lx,-11,7,24,0x332f2a);legs.push(leg);body.add(leg);}
   const art=this.add.graphics();
   // Boots, greaves and articulated tunic.
   art.fillStyle(0x282923).fillRoundedRect(-11,-17,9,8,2).fillRoundedRect(3,-17,9,8,2);
   art.fillStyle(0x6c5b43).fillRoundedRect(-10,-27,8,13,2).fillRoundedRect(2,-27,8,13,2);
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
    art.lineStyle(5,0xb9c1bf).lineBetween(12,-54,28,-83);art.lineStyle(2,0xf1dfad).lineBetween(28,-83,31,-90);art.lineStyle(4,0x65442e).lineBetween(8,-49,17,-41);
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
  }
  c.add([shadow,body]);c.setSize(type==='horse'?70:42,100);
  const eliteEnemy=enemy&&['janissary','serdengeci','deliler','topcu','humbaraci','kapikulu','bostanci'].includes(type),scale=enemy?(1+(this.level-1)*.065)*(eliteEnemy?1.18:1):1,ageHpBonus=enemy?0:(this.age===2?10:this.age>=3?25:0),ageDamageBonus=enemy?0:(this.age===2?3:this.age>=3?7:0),up=enemy?{damage:0,hp:0,speed:0}:(this.unitUpgrades[type]||{damage:0,hp:0,speed:0}),hpValue=Math.round((s.hp+ageHpBonus+this.armorLevel*12)*(1+up.hp*.12)*scale),damageValue=Math.round((s.damage+ageDamageBonus+this.weaponLevel*4)*(1+up.damage*.12)*scale);c.meta={type,enemy,dir,lane,laneY:LANES[lane],hp:hpValue,max:hpValue,damage:damageValue,speed:s.speed*(1+up.speed*.10)*(enemy?1+(this.level-1)*.018:1),range:s.range,cool:Phaser.Math.FloatBetween(.1,.8),specialCooldown:Phaser.Math.FloatBetween(1,3),body,legs,dead:false,upgradeLevels:{...up}};
  this.tweens.add({targets:body,y:-1,duration:620,ease:'Sine.easeInOut',yoyo:true,repeat:-1});
  c.meta.walk=legs.map((leg,i)=>this.tweens.add({targets:leg,angle:i%2?24:-24,duration:190,ease:'Sine.easeInOut',yoyo:true,repeat:-1,paused:true}));
  return c;
 }
 upgradeUnit(type,stat){
  if(this.ended||(this.paused&&!this.menuLayer))return;
  const levels=this.unitUpgrades[type]||(this.unitUpgrades[type]={damage:0,hp:0,speed:0});
  if(!['damage','hp','speed'].includes(stat)||levels[stat]>=5){this.say('Bu geliştirme en yüksek seviyede.');return;}
  const cost=stat==='damage'?8+levels.damage*5:(stat==='hp'?7+levels.hp*5:10+levels.speed*6);
  if(this.rubies<cost){this.say('Bu mühür için '+cost+' yakut gerekli.');return;}
  this.rubies-=cost;levels[stat]++;
  this.friends.filter(u=>u.active&&!u.meta.dead&&u.meta.type===type).forEach(u=>{
   if(stat==='damage'){const gain=Math.max(1,Math.round(TYPES[type].damage*.12));u.meta.damage+=gain;u.meta.upgradeLevels.damage=levels.damage;}
   if(stat==='hp'){const gain=Math.max(1,Math.round(TYPES[type].hp*.12));u.meta.max+=gain;u.meta.hp+=gain;u.meta.upgradeLevels.hp=levels.hp;}
   if(stat==='speed'){u.meta.speed+=TYPES[type].speed*.10;u.meta.upgradeLevels.speed=levels.speed;}
  });
  this.saveMeta();this.refresh();if(this.armoryOpen&&!this.menuLayer)this.drawArmory();this.playUpgradeReveal(type,stat,levels[stat]);
 }
 build(type){
  const costs={tower:110,barracks:125,stable:150,farm:100},cost=costs[type]??125;if(this.gold<cost){this.say('İnşaat için akçe yetersiz.');return;}
  if(this.level<(STRUCTURES.find(v=>v.id===type)?.unlock??1)){this.say('Bu yapı henüz açılmadı.');return;}if((this.structureStock[type]??0)<=0){this.say('Bu yapının kullanım hakkı bitti. Ocağı açıp yenile.');return;}if(this.buildings.filter(b=>b.type===type).length>=3){this.say('Bu yapıdan üç adet kurabilirsin.');return;}
  this.gold-=cost;this.structureStock[type]--;const offsets={tower:365,barracks:330,stable:440,farm:515},x=offsets[type]+this.buildings.filter(b=>b.type===type).length*72;this.makeBuilding(type,x);this.refresh();if(this.armoryOpen)this.drawArmory();this.say('Yeni yapı tamamlandı.');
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
  for(let i=0;i<friendlyCount;i++){const type=friendlyTypes[i%friendlyTypes.length],u=this.soldier(185-(i%5)*12,type,false,1,i%LANES.length);this.friends.push(u);}
  for(let i=0;i<defenderCount;i++){const type=enemyTypes[i%enemyTypes.length],u=this.soldier(1035+(i%4)*12,type,true,-1,i%LANES.length);this.enemies.push(u);}
  this.wave=1;this.waveText.setText('HİSAR MUHASARASI');
  this.ageText.setText(this.age===1?'ÇAĞ I • SINIR BEYLİĞİ':this.age===2?'ÇAĞ II • UÇ BEYLİĞİ':'ÇAĞ III • GÜÇLÜ DEVLET');
  this.refresh();this.paintBar(this.playerBar,1,false);this.paintBar(this.enemyBar,1,true);
  this.say('Muhasara başladı. Muharebeyi kazan ve sancağı fethet!');
 }
 saveProgress(){try{localStorage.setItem('akinci-birligi-campaign-v1',JSON.stringify({level:this.level}));}catch(e){}this.saveMeta();}
 restoreProgress(){
  try{
   const raw=localStorage.getItem('akinci-birligi-save-v1');if(!raw)return;
   const d=JSON.parse(raw);if(!d||typeof d.gold!=='number')return;
   this.level=d.level??1;this.enemyCastleMax=Math.round(1500*(1+(this.level-1)*.075));this.gold=d.gold;this.food=d.food??110;this.wave=d.wave??1;this.age=d.age??1;this.kills=d.kills??0;this.weaponLevel=d.weaponLevel??0;this.armorLevel=d.armorLevel??0;this.playerHp=d.playerHp??1500;this.enemyHp=d.enemyHp??1500;this.enemyClock=d.enemyClock??0;
   this.unlockedUnits={sword:true,bow:true,...(d.unlockedUnits||{})};Object.entries(TYPES).forEach(([k,v])=>{if(this.level>=v.unlock)this.unlockedUnits[k]=true;});
   this.reserves={...this.reserves,...(d.reserves||{})};this.structureStock={...this.structureStock,...(d.structureStock||{})};
   this.buildings.forEach(b=>b.c.destroy());this.buildings=[];
   (d.buildings||[{type:'barracks',x:258}]).forEach(b=>this.makeBuilding(b.type,b.x));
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
  this.fight(this.friends,this.enemies,true,dt);this.fight(this.enemies,this.friends,false,dt);this.towerFire(dt);this.enemyCastleFire(dt);this.playerCastleFire(dt);
  this.friends=this.friends.filter(u=>u.active);this.enemies=this.enemies.filter(u=>u.active);
  if(this.enemyHp<=0)this.finish(true);else if(this.playerHp<=0)this.finish(false);
 }
 fight(side,opponents,friendly,dt){
  for(const u of side){
   if(!u.active||u.meta.dead)continue;
   const m=u.meta,base=friendly?980:132;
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
    if(blocker){m.walk.forEach(t=>t.pause());}
    else{m.walk.forEach(t=>t.resume());const nextX=u.x+m.dir*m.speed*dt*1.55*(friendly&&this.chargeTime>0?1.35:1);u.x=friendly?Math.min(base,Math.max(205,nextX)):Math.max(base,Math.min(1015,nextX));}
   }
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
  if(!target.active||target.meta.dead)return;const m=target.meta;if(m.type==='azap')n*=.72;if(m.type==='bostanci'&&m.hp<m.max*.35)n*=.82;if(!m.enemy&&this.guardTime>0)n*=.42;m.hp-=n;if(m.hp<=0){m.dead=true;this.kills++;this.tweens.killTweensOf(m.body);m.walk.forEach(t=>t.stop());this.tweens.add({targets:target,alpha:0,angle:m.dir*80,y:target.y+8,duration:330,onComplete:()=>target.destroy()});if(m.enemy){const coins=Math.round(Phaser.Math.Between(9,17)*(m.nightRaid?1.5:1));this.gold+=coins;this.lootText(target.x,target.y,'+'+coins+' AKÇE',0xf3d18a);if(Math.random()<(m.nightRaid ? 0.65 : 0.5)){const gem=Phaser.Math.Between(1,3);this.gems+=gem;this.lootText(target.x+20,target.y-24,'+'+gem+' ZÜMRÜT',0x8de4bc);this.gemBurst(target.x,target.y-38);this.saveMeta();}else if(this.kills%3===0){this.gems+=1;this.lootText(target.x+20,target.y-24,'+1 ZÜMRÜT • GANİMET',0x8de4bc);this.gemBurst(target.x,target.y-38);this.saveMeta();}if(this.kills%5===0){this.rubies++;this.lootText(target.x-22,target.y-48,'+1 YAKUT • KOMUTAN GANİMETİ',0xff879b);this.rubyBurst(target.x,target.y-65);this.saveMeta();}this.refresh();}}
 }
 impact(x,y){const fx=this.add.circle(x,y,5,0xffd27c,.9).setDepth(60);this.tweens.add({targets:fx,scale:2.5,alpha:0,duration:240,onComplete:()=>fx.destroy()});}
 activateCharge(){if(this.ended||this.paused)return;if(this.chargeCooldown>0){this.say('Hücum emri için '+Math.ceil(this.chargeCooldown)+' saniye bekle.');return;}this.chargeTime=6;this.chargeCooldown=24;this.say('HÜCUM! Akıncılar ileri!');}
 activateGuard(){if(this.ended||this.paused)return;if(this.guardCooldown>0){this.say('Siper için '+Math.ceil(this.guardCooldown)+' saniye bekle.');return;}this.guardTime=7;this.guardCooldown=26;this.say('SİPER AL! Birlikler korunuyor.');}
 upgradeWeapons(){if(this.ended||this.paused)return;const cost=180+this.weaponLevel*130;if(this.weaponLevel>=4){this.say('Silah ustalığı en yüksek seviyede.');return;}if(this.gold<cost){this.say('Silah geliştirmesi için '+cost+' akçe gerekli.');return;}this.gold-=cost;this.weaponLevel++;this.friends.forEach(u=>{u.meta.damage+=4;});this.refresh();this.say('Silahlar geliştirildi. Hasar arttı.');}
 upgradeArmor(){if(this.ended||this.paused)return;const cost=170+this.armorLevel*120;if(this.armorLevel>=4){this.say('Zırh ustalığı en yüksek seviyede.');return;}if(this.gold<cost){this.say('Zırh geliştirmesi için '+cost+' akçe gerekli.');return;}this.gold-=cost;this.armorLevel++;this.friends.forEach(u=>{u.meta.hp+=12;u.meta.max+=12;});this.refresh();this.say('Zırhlar güçlendirildi. Birlik dayanıklılığı arttı.');}
 enemyCastleFire(dt){this.enemySiegeClock+=dt;if(this.enemySiegeClock<6.5)return;const target=this.friends.filter(u=>u.active&&!u.meta.dead&&u.x>=660).sort((a,b)=>b.x-a.x)[0];if(!target)return;this.enemySiegeClock=0;const shot=this.add.circle(1100,FLOOR-125,7,0xe08a55).setDepth(65);this.tweens.add({targets:shot,x:target.x,y:target.y-48,duration:360,onComplete:()=>{shot.destroy();if(target.active&&!target.meta.dead)this.damage(target,22+this.wave);this.impact(target.x,target.y-48);}});}
 playerCastleFire(dt){this.playerSiegeClock+=dt;if(this.playerSiegeClock<6.5)return;const target=this.enemies.filter(u=>u.active&&!u.meta.dead&&u.x<=452).sort((a,b)=>a.x-b.x)[0];if(!target)return;this.playerSiegeClock=0;const shot=this.add.circle(100,FLOOR-125,7,0x9ac7dc).setDepth(65);this.tweens.add({targets:shot,x:target.x,y:target.y-48,duration:360,onComplete:()=>{shot.destroy();if(target.active&&!target.meta.dead)this.damage(target,22+this.wave);this.impact(target.x,target.y-48);}});}
 towerFire(dt){
  for(const b of this.buildings.filter(v=>v.type==='tower')){b.cool-=dt;if(b.cool<=0){const t=this.enemies.filter(u=>u.active&&Math.abs(u.x-b.x)<260).sort((a,c)=>Math.abs(a.x-b.x)-Math.abs(c.x-b.x))[0];if(t){b.cool=1.8;const arrow=this.add.rectangle(b.x,FLOOR-95,17,3,0xe5d4a5).setDepth(50);this.tweens.add({targets:arrow,x:t.x,y:FLOOR-60,duration:260,onComplete:()=>{arrow.destroy();this.damage(t,17);this.impact(t.x,FLOOR-58);}});}}}
 }
 refresh(){this.goldText?.setText('● '+this.gold+' AKÇE');this.foodText?.setText('ERZAK '+this.food);this.gemsText?.setText('◆ '+this.gems+' ZÜMRÜT');this.rubiesText?.setText('♦ '+this.rubies+' YAKUT');this.menuWalletText?.setText('● '+this.gold+' AKÇE     ◆ '+this.gems+' ZÜMRÜT     ♦ '+this.rubies+' YAKUT');}
 lootText(x,y,label,color){const t=this.add.text(x,y-35,label,{fontSize:'15px',fontStyle:'bold',color:'#'+color.toString(16).padStart(6,'0'),stroke:'#17211d',strokeThickness:4}).setOrigin(.5).setDepth(160);this.tweens.add({targets:t,y:y-78,alpha:0,duration:1050,onComplete:()=>t.destroy()});}
 gemBurst(x,y){const ring=this.add.circle(x,y,8,0x62e5b2,.18).setStrokeStyle(3,0x9bffd5,.95).setDepth(170);const star=this.add.star(x,y,6,4,13,0x8dffd0).setDepth(171);this.tweens.add({targets:[ring,star],scale:3.1,alpha:0,angle:90,duration:650,ease:'Cubic.easeOut',onComplete:()=>{ring.destroy();star.destroy();}});for(let i=0;i<9;i++){const p=this.add.circle(x,y,3,0x9bffd0).setDepth(172),a=i*Math.PI*2/9;this.tweens.add({targets:p,x:x+Math.cos(a)*Phaser.Math.Between(24,48),y:y+Math.sin(a)*Phaser.Math.Between(24,48),alpha:0,scale:.2,duration:520,onComplete:()=>p.destroy()});}}
 rubyBurst(x,y){const ring=this.add.circle(x,y,9,0xd94e68,.12).setStrokeStyle(3,0xff9aa9,.95).setDepth(174),star=this.add.star(x,y,8,7,19,0xf05b78).setStrokeStyle(2,0xffd2d5).setDepth(175);this.tweens.add({targets:[ring,star],scale:3.3,alpha:0,angle:80,duration:760,ease:'Cubic.easeOut',onComplete:()=>{ring.destroy();star.destroy();}});for(let i=0;i<14;i++){const p=this.add.circle(x,y,Phaser.Math.Between(2,4),0xff9baa).setDepth(176),a=i*Math.PI*2/14;this.tweens.add({targets:p,x:x+Math.cos(a)*Phaser.Math.Between(32,70),y:y+Math.sin(a)*Phaser.Math.Between(32,70),alpha:0,scale:.15,duration:650,onComplete:()=>p.destroy()});}}
 saveMeta(){try{const previous=JSON.parse(localStorage.getItem('akinci-birligi-meta-v1')||'{}');localStorage.setItem('akinci-birligi-meta-v1',JSON.stringify({...previous,gems:Math.max(0,Math.floor(this.gems??0)),rubies:Math.max(0,Math.floor(this.rubies??0)),unitUpgrades:this.unitUpgrades||{},reserves:this.reserves,unlockedUnits:this.unlockedUnits,economy42Bonus:true}));}catch(e){}}
 loadMeta(){try{const d=JSON.parse(localStorage.getItem('akinci-birligi-meta-v1')||'null');if(d){this.gems=Math.max(0,Math.floor(d.gems??65));this.rubies=Math.max(0,Math.floor(d.rubies??0));this.unitUpgrades=d.unitUpgrades||{};if(!d.economy42Bonus){this.gems+=15;d.economy42Bonus=true;d.gems=this.gems;localStorage.setItem('akinci-birligi-meta-v1',JSON.stringify(d));}this.reserves={...this.reserves,...(d.reserves||{})};this.unlockedUnits={sword:true,...(d.unlockedUnits||{})};}else this.saveMeta();}catch(e){this.gems=65;this.rubies=0;this.unlockedUnits={sword:true,bow:true};}}
 openPack(pack){
  if(this.ended||(this.paused&&!this.menuLayer)||this.packOpening)return;
  if(this.gems<pack.cost){this.say('Bu paket için '+pack.cost+' zümrüt gerekli. Düşmanlardan zümrüt bulabilirsin.');return;}
  this.gems-=pack.cost;this.refresh();this.saveMeta();this.packOpening=true;
  const layer=this.packLayer=this.add.container(0,0).setDepth(600);
  const shade=this.add.rectangle(0,0,W,H,0x07100f,.94).setOrigin(0).setInteractive();
  const panel=this.add.graphics();panel.fillStyle(0x172b28,.99).fillRoundedRect(365,105,550,535,22);panel.lineStyle(3,0xb8a06b,1).strokeRoundedRect(365,105,550,535,22);layer.add([shade,panel]);
  layer.add(this.add.text(640,145,pack.name,{fontFamily:'Georgia',fontSize:'28px',fontStyle:'bold',color:'#f6dfae'}).setOrigin(.5));
  const card=this.add.container(640,365),cardBg=this.add.graphics();
  cardBg.fillGradientStyle(0x376b59,0x244d43,0x172b29,0x172b29,1).fillRoundedRect(-125,-155,250,310,20);
  cardBg.lineStyle(3,0xe1c17d,1).strokeRoundedRect(-125,-155,250,310,20);
  cardBg.lineStyle(1,0xe1c17d,.5).strokeRoundedRect(-113,-143,226,286,15);
  cardBg.fillStyle(0xe2c27e,.13).fillCircle(0,-35,88);
  const seal=this.add.star(0,-35,8,26,66,0xe0c17a).setAlpha(.82);
  const sealRing=this.add.circle(0,-35,83,0xe0c17a,0).setStrokeStyle(2,0xe0c17a,.65);
  const glow=this.add.circle(0,-35,98,0xe0c17a,.08);
  card.add([cardBg,glow,sealRing,seal]);layer.add(card);
  const label=this.add.text(640,555,'MÜHÜR ÇÖZÜLÜYOR...',{fontSize:'17px',fontStyle:'bold',color:'#f8e6bd'}).setOrigin(.5);layer.add(label);
  const particles=[];
  for(let i=0;i<18;i++){
   const p=this.add.circle(640,365,Phaser.Math.Between(2,5),i%2?0xe6c77e:0x9bc9a7,.9).setDepth(605);
   particles.push(p);layer.add(p);
   const angle=(Math.PI*2*i)/18,dist=Phaser.Math.Between(90,170);
   this.tweens.add({targets:p,x:640+Math.cos(angle)*dist,y:365+Math.sin(angle)*dist,alpha:0,scale:.2,duration:900,delay:i*22,ease:'Cubic.easeOut'});
  }
  this.tweens.add({targets:seal,angle:360,duration:1050,ease:'Cubic.easeInOut'});
  this.tweens.add({targets:sealRing,scale:1.16,alpha:.15,duration:520,yoyo:true,repeat:1});
  this.tweens.add({targets:card,scaleX:.12,scaleY:1.04,duration:430,yoyo:true,repeat:1,ease:'Sine.easeInOut',onComplete:()=>{
   if(!layer.active){this.packOpening=false;this.packLayer=null;return;}
   try{
    const quantity=pack.quantity||10,rarityRank={common:0,rare:1,epic:2,legendary:3};
    const weights=pack.weights||{common:100},total=Object.values(weights).reduce((a,b)=>a+Math.max(0,b),0)||1;
    let roll=Math.random()*total,rarity='common';
    for(const [r,w] of Object.entries(weights)){roll-=Math.max(0,w);if(roll<=0){rarity=r;break;}}
    const candidates=PACK_POOL.filter(v=>v.rarity===rarity),chosen=Phaser.Utils.Array.GetRandom(candidates.length?candidates:PACK_POOL.filter(v=>v.rarity==='common'));
    this.unlockedUnits[chosen.type]=true;this.reserves[chosen.type]=(this.reserves[chosen.type]||0)+quantity;const preview=this.soldier(640,chosen.type,false,1,2);preview.setPosition(640,365).setScale(1.12).setDepth(620);this.packPreview=preview;this.saveMeta();
    const color={common:0xb5b6ae,rare:0x66b7e6,epic:0xb98af0,legendary:0xf0c75d}[rarity]||0xb5b6ae;
    const rarityName={common:'YAYGIN',rare:'NADİR',epic:'DESTANSI',legendary:'EFSANEVİ'}[rarity]||'YAYGIN';
    card.removeAll(true);
    const resultBg=this.add.graphics();resultBg.fillGradientStyle(color,0x253b36,0x172b29,0x172b29,1).fillRoundedRect(-125,-155,250,310,20);resultBg.lineStyle(4,color,1).strokeRoundedRect(-125,-155,250,310,20);
    const crest=this.add.star(0,-72,8,25,65,color),rarityText=this.add.text(0,-126,rarityName,{fontSize:'17px',fontStyle:'bold',color:'#fff2d1'}).setOrigin(.5);
    const unitName=this.add.text(0,28,TYPES[chosen.type].name,{fontFamily:'Georgia',fontSize:'23px',fontStyle:'bold',color:'#fff0d5',align:'center',wordWrap:{width:210}}).setOrigin(.5);
    const amount=this.add.text(0,80,'× '+quantity+' NEFER',{fontSize:'16px',fontStyle:'bold',color:'#bcebd3'}).setOrigin(.5);
    const note=this.add.text(0,116,'BİRLİĞİNE KATILDI',{fontSize:'11px',fontStyle:'bold',color:'#f2dfbd'}).setOrigin(.5);
    card.add([resultBg,crest,rarityText,unitName,amount,note]);
    card.setScale(.15);this.tweens.add({targets:card,scale:1.08,duration:520,ease:'Back.easeOut'});
    for(let i=0;i<28;i++){const p=this.add.circle(640,365,Phaser.Math.Between(2,5),color,.95).setDepth(625);layer.add(p);this.tweens.add({targets:p,x:640+Phaser.Math.Between(-240,240),y:365+Phaser.Math.Between(-220,220),alpha:0,scale:.1,duration:950,delay:i*12,onComplete:()=>p.destroy()});}
    label.setText('PAKET AÇILDI • KOLEKSİYONA EKLENDİ');
    const close=this.add.text(640,600,'DEVAM ET',{fontSize:'18px',fontStyle:'bold',color:'#fff0d5',backgroundColor:'#8c4939',padding:{x:32,y:13}}).setOrigin(.5).setInteractive({useHandCursor:true});
    close.on('pointerup',()=>{
     if(!layer.active)return;
     if(this.packPreview){this.packPreview.meta.walk.forEach(t=>t.stop());this.tweens.killTweensOf(this.packPreview.meta.body);this.tweens.killTweensOf(this.packPreview);this.packPreview.destroy();this.packPreview=null;}
     layer.destroy(true);this.packLayer=null;this.packOpening=false;
     if(this.armoryOpen)this.drawArmory();
     if(this.menuPackLayer)this.showMenuPacks();
     this.refresh();
    });layer.add(close);
   }catch(error){
    console.error('Paket açılış animasyonu hatası:',error);
    if(this.packPreview){this.packPreview.meta.walk.forEach(t=>t.stop());this.tweens.killTweensOf(this.packPreview.meta.body);this.tweens.killTweensOf(this.packPreview);this.packPreview.destroy();this.packPreview=null;}
    layer.destroy(true);this.packLayer=null;this.packOpening=false;
    this.say('Paket açıldı; animasyonda hata oluştu. Koleksiyon kaydı korundu.');
    if(this.armoryOpen)this.drawArmory();if(this.menuPackLayer)this.showMenuPacks();this.refresh();
   }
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
 showMainMenu(){
  this.paused=true;const root=this.menuLayer=this.add.container(0,0).setDepth(500),g=this.add.graphics();
  g.fillGradientStyle(0x101b2a,0x101b2a,0x665044,0x665044,1).fillRect(0,0,W,H);g.fillStyle(0xe5b978,.12).fillCircle(1020,190,180);g.fillStyle(0xf2d4a0,.88).fillCircle(1020,190,55);g.fillStyle(0x202d32).fillRect(0,455,W,265);g.fillStyle(0x29343a).fillTriangle(510,500,790,230,1050,500).fillTriangle(800,500,1080,260,1370,500);
  for(let i=0;i<11;i++){const x=590+i*63,h=65+(i%4)*23,w=43+(i%3)*8;g.fillStyle(i%2?0x303b3b:0x3a4140).fillRect(x,485-h,w,h);g.fillStyle(0x222d31).fillTriangle(x-8,485-h,x+w/2,465-h,x+w+8,485-h);}
  g.fillStyle(0x18252a).fillRect(735,360,480,160);for(const x of [755,900,1060,1180]){g.fillStyle(0x172329).fillRect(x,300,30,220);g.fillStyle(0x354144).fillTriangle(x-12,300,x+15,250,x+42,300);g.fillStyle(0x9e4939).fillTriangle(x+15,263,x+15,286,x+44,274);}g.fillStyle(0x182329).fillEllipse(965,355,150,92);g.fillStyle(0x354247).fillEllipse(965,340,132,80);g.fillStyle(0x121d20).fillRect(0,535,W,185);g.fillGradientStyle(0x29352f,0x29352f,0x111a1d,0x111a1d,1).fillRect(0,550,W,170);g.fillStyle(0x080e13,.52).fillRect(0,0,640,H);g.fillStyle(0x9d493b,.95).fillRect(78,86,5,100);g.fillStyle(0xc6a66e,.95).fillRect(90,86,1,100);root.add(g);
  const add=o=>{root.add(o);return o;};add(this.add.text(118,88,'OSMANLI SERHADDİNDE',{fontSize:'13px',fontStyle:'bold',color:'#c7a879',letterSpacing:4}).setOrigin(0));add(this.add.text(112,135,'AKINCI',{fontFamily:'Georgia',fontSize:'78px',fontStyle:'bold',color:'#f3dfb8',stroke:'#1a1b1a',strokeThickness:5}).setOrigin(0));add(this.add.text(118,215,'BİRLİĞİ',{fontFamily:'Georgia',fontSize:'48px',fontStyle:'bold',color:'#d7b47b',stroke:'#1a1b1a',strokeThickness:4}).setOrigin(0));g.lineStyle(2,0xb18a54,.9).lineBetween(120,282,480,282);add(this.add.text(120,306,'SINIRLARDA BİR DESTAN YAZ.',{fontSize:'15px',fontStyle:'bold',color:'#e8d7b8',letterSpacing:1.5}).setOrigin(0));add(this.add.text(120,338,'Ordunu kur. Kaleni koru. Yeni topraklar fethet.',{fontSize:'14px',color:'#c8c0b0'}).setOrigin(0));
  this.menuWalletText=add(this.add.text(120,398,'● '+this.gold+' AKÇE     ◆ '+this.gems+' ZÜMRÜT     ♦ '+this.rubies+' YAKUT',{fontSize:'14px',fontStyle:'bold',color:'#f3d28d',backgroundColor:'#172329',padding:{x:16,y:10}}).setOrigin(0));
  const makeItem=(y,label,sub,fn,primary=false)=>{const c=this.add.container(760,y),bg=this.add.graphics();bg.fillStyle(primary?0x914337:0x172329,.97).fillRoundedRect(0,0,430,78,11);bg.lineStyle(1.5,primary?0xe0bd83:0x8e795a,.9).strokeRoundedRect(0,0,430,78,11);bg.fillStyle(primary?0xe0bd83:0x9b493b,1).fillRoundedRect(0,0,6,78,3);const title=this.add.text(24,15,label,{fontSize:'19px',fontStyle:'bold',color:'#fff0d5'}).setOrigin(0),detail=this.add.text(24,45,sub,{fontSize:'13px',color:'#d2c5af',wordWrap:{width:380}}).setOrigin(0),hit=this.add.rectangle(215,39,430,78,0xffffff,0).setInteractive({useHandCursor:true}).on('pointerup',fn);c.add([bg,title,detail,hit]);root.add(c);};
  makeItem(238,this.level>1?'SEFERE DEVAM ET':'YENİ SEFERE BAŞLA','Bölüm '+this.level+' • Savaşa baştan hazırlan',()=>this.startCurrentLevel(),true);
  makeItem(324,'GELİŞTİRMELER','Koleksiyonundaki birliklerin kalıcı hasar, dayanıklılık ve hız seviyeleri',()=>this.showMenuUpgrades());
  makeItem(410,'SEFER REHBERİ','Birlikler, yapılar ve savaş düzeni',()=>showPanel('SEFER REHBERİ',['Ocaktan asker ve yapı seçebilirsin.','Yeni birlikler ilerleyen bölümlerde açılır.','Birlik geliştirmeleri koleksiyonundaki karta bağlıdır.']));
  makeItem(496,'KUMANDA','Klavye ve dokunmatik kontroller',()=>showPanel('KUMANDA',['Q: Hücum emri.   E: Siper emri.','R: Silah geliştir.   T: Zırh geliştir.','Boşluk: Seferi duraklat.','Ekrandaki oyun içi düğmeleri kullan.']));
  makeItem(582,'PAKETLER','Akıncı, Serhat ve Sultan paketleri • Zümrüt ile aç',()=>this.showMenuPacks());
  const resetBtn=this.add.container(120,510),resetBg=this.add.graphics();resetBg.fillStyle(0x4a2528,.94).fillRoundedRect(0,0,340,58,9);resetBg.lineStyle(1.5,0xc16b6c,.95).strokeRoundedRect(0,0,340,58,9);resetBg.fillStyle(0xc16b6c,1).fillRoundedRect(0,0,5,58,3);const resetTitle=this.add.text(18,9,'OYUNU TAMAMEN SIFIRLA',{fontSize:'16px',fontStyle:'bold',color:'#ffe6df'}),resetSub=this.add.text(18,34,'Tüm ilerleme ve geliştirmeler silinir',{fontSize:'11px',color:'#e2b8b2'}),resetHit=this.add.rectangle(170,29,340,58,0xffffff,0).setInteractive({useHandCursor:true}).on('pointerup',()=>this.showFullResetConfirm());resetBtn.add([resetBg,resetTitle,resetSub,resetHit]);add(resetBtn);
  add(this.add.text(120,704,'AKINCI OCAĞI  /  SERHAT SEFERİ  •  BÜYÜK SEFER GÜNCELLEMESİ 4.4',{fontSize:'11px',fontStyle:'bold',color:'#bca477',letterSpacing:2}).setOrigin(0,1));add(this.add.text(1190,684,'BÖLÜM '+this.level+'  •  '+LEVELS[Math.min(this.level-1,LEVELS.length-1)].name,{fontSize:'11px',color:'#d1c2a5'}).setOrigin(1,1));
  const showPanel=(heading,lines)=>{this.infoLayer?.destroy(true);const panel=this.infoLayer=this.add.container(0,0).setDepth(520),shade=this.add.rectangle(0,0,W,H,0x080d12,.86).setOrigin(0).setInteractive(),box=this.add.graphics();box.fillStyle(0x172329,.99).fillRoundedRect(300,180,680,380,14);box.fillStyle(0x9b4938,1).fillRect(300,180,6,380);box.lineStyle(1,0xc7a56e,.9).strokeRoundedRect(300,180,680,380,14);panel.add([shade,box,this.add.text(350,214,heading,{fontFamily:'Georgia',fontSize:'27px',fontStyle:'bold',color:'#f0d8a9'})]);lines.forEach((line,i)=>panel.add(this.add.text(350,278+i*48,line,{fontSize:'17px',color:'#e5dfd1',wordWrap:{width:580}})));const back=this.add.text(640,510,'GERİ DÖN',{fontSize:'15px',fontStyle:'bold',color:'#f3dfb8',backgroundColor:'#874337',padding:{x:25,y:13}}).setOrigin(.5).setInteractive({useHandCursor:true}).on('pointerup',()=>{panel.destroy(true);this.infoLayer=null;});panel.add(back);};
 }
 showMenuUpgrades(){
  this.menuUpgradeLayer?.destroy(true);
  const root=this.menuUpgradeLayer=this.add.container(0,0).setDepth(570);
  const shade=this.add.rectangle(0,0,W,H,0x080b12,.96).setOrigin(0).setInteractive();
  const panel=this.add.graphics();panel.fillGradientStyle(0x1d302e,0x142421,0x10191c,0x10191c,1).fillRoundedRect(35,28,1210,664,20);panel.lineStyle(3,0xb58b65,.95).strokeRoundedRect(35,28,1210,664,20);
  panel.lineStyle(1,0x684b45,.8).lineBetween(75,139,1205,139);
  root.add([shade,panel]);
  root.add(this.add.text(640,62,'OCAK MÜHÜRLERİ',{fontFamily:'Georgia',fontSize:'31px',fontStyle:'bold',color:'#f5dfbd'}).setOrigin(.5));
  root.add(this.add.text(640,101,'Birliğini kalıcı olarak kuvvetlendir. Her mühür, yeni yetişen askerlerinde de yaşar.',{fontSize:'13px',color:'#d5c5ad'}).setOrigin(.5));
  const wallet=this.add.container(640,124),wg=this.add.graphics();wg.fillStyle(0x301d25,.95).fillRoundedRect(-240,-15,480,30,9);wg.lineStyle(1,0xc56c7b,.9).strokeRoundedRect(-240,-15,480,30,9);wallet.add([wg,this.add.text(0,0,'♦ '+this.rubies+' YAKUT',{fontSize:'17px',fontStyle:'bold',color:'#ff9ca9'}).setOrigin(.5)]);root.add(wallet);
  const owned=Object.entries(TYPES).filter(([key])=>key==='sword'||key==='bow'||this.unlockedUnits[key]);
  const actions=[{label:'KESKİNLİK',stat:'damage',icon:'⚔',cost:l=>8+l*5},{label:'MUHAFIZLIK',stat:'hp',icon:'⬟',cost:l=>7+l*5},{label:'SÜRAT',stat:'speed',icon:'➤',cost:l=>10+l*6}];
  owned.forEach(([key,v],i)=>{
   const col=i%2,row=Math.floor(i/2),x=67+col*590,y=158+row*69;
   const box=this.add.container(x,y),g=this.add.graphics();g.fillStyle(0x263c36,.98).fillRoundedRect(0,0,560,64,10);g.lineStyle(1.4,0x927653,.9).strokeRoundedRect(0,0,560,64,10);g.fillStyle(0x9d4b59,.95).fillRoundedRect(0,0,5,64,3);box.add(g);
   const levels=this.unitUpgrades[key]||{damage:0,hp:0,speed:0};
   box.add(this.add.text(15,7,v.name,{fontSize:'15px',fontStyle:'bold',color:'#fff0d9'}));
   box.add(this.add.text(15,31,'SEVİYE  '+levels.damage+' / 5     '+levels.hp+' / 5     '+levels.speed+' / 5',{fontSize:'10px',color:'#d8c6a9'}));
   actions.forEach((a,j)=>{
    const level=levels[a.stat]||0,cost=a.cost(level),bx=190+j*120,by=9,bg=this.add.graphics();
    bg.fillStyle(level>=5?0x46504a:0x58313a,.98).fillRoundedRect(bx,by,112,45,7);bg.lineStyle(1,level>=5?0x8eaa91:0xd18b91,.8).strokeRoundedRect(bx,by,112,45,7);
    const title=this.add.text(bx+56,by+8,a.label,{fontSize:'9px',fontStyle:'bold',color:'#f7e8d6'}).setOrigin(.5,0);
    const costText=this.add.text(bx+56,by+26,level>=5?'MÜHÜRLÜ':'♦ '+cost,{fontSize:'11px',fontStyle:'bold',color:level>=5?'#a9c8a9':'#ffabb4'}).setOrigin(.5,0);
    const hit=this.add.rectangle(bx+56,by+22,112,45,0xffffff,0).setInteractive({useHandCursor:true}).on('pointerup',()=>this.upgradeUnit(key,a.stat));
    box.add([bg,title,costText,hit]);
   });
   root.add(box);
  });
  const footer=this.add.graphics();footer.lineStyle(1,0x684b45,.8).lineBetween(75,674,1205,674);root.add(footer);
  const back=this.add.text(640,660,'ANA MENÜYE DÖN',{fontSize:'13px',fontStyle:'bold',color:'#f3dfc5',backgroundColor:'#713b43',padding:{x:20,y:8}}).setOrigin(.5).setInteractive({useHandCursor:true}).on('pointerup',()=>{root.destroy(true);this.menuUpgradeLayer=null;});
  root.add(back);
 }
 playUpgradeReveal(type,stat,level){
  this.upgradeRevealLayer?.destroy(true);
  const layer=this.upgradeRevealLayer=this.add.container(0,0).setDepth(650);
  const shade=this.add.rectangle(0,0,W,H,0x08070d,.94).setOrigin(0).setInteractive();
  const rays=this.add.graphics();for(let i=0;i<18;i++){const a=i*Math.PI/9,x=640+Math.cos(a)*270,y=350+Math.sin(a)*210;rays.lineStyle(i%2?2:4,0xc64e68,i%3?.15:.28).lineBetween(640,345,x,y);}
  const frame=this.add.graphics();frame.fillStyle(0x251b25,.98).fillRoundedRect(390,115,500,500,22);frame.lineStyle(3,0xc66d7c,1).strokeRoundedRect(390,115,500,500,22);frame.lineStyle(1,0xe2b9a1,.6).strokeRoundedRect(400,125,480,480,17);
  layer.add([shade,rays,frame]);
  layer.add(this.add.text(640,155,'OCAK MÜHRÜ İŞLENİYOR',{fontFamily:'Georgia',fontSize:'22px',fontStyle:'bold',color:'#f5d7c6'}).setOrigin(.5));
  const seal=this.add.star(640,275,8,35,76,0xc94761).setStrokeStyle(3,0xffc0c1).setDepth(652);layer.add(seal);
  const glow=this.add.circle(640,275,92,0xd84b69,.13).setStrokeStyle(3,0xf19aa8,.75);layer.add(glow);
  for(let i=0;i<22;i++){const p=this.add.circle(640,275,Phaser.Math.Between(2,5),0xffa4b1,.9).setDepth(653),a=i*Math.PI*2/22,r=Phaser.Math.Between(105,175);this.tweens.add({targets:p,x:640+Math.cos(a)*r,y:275+Math.sin(a)*r,alpha:0,scale:.2,duration:650+Math.random()*350,ease:'Cubic.easeOut',onComplete:()=>p.destroy()});}
  this.tweens.add({targets:[seal,glow],angle:360,scale:1.22,duration:850,ease:'Cubic.easeInOut'});
  const soldier=this.soldier(640,type,false,1,2);soldier.setPosition(640,390).setScale(.05).setDepth(654);layer.add(soldier);
  const statNames={damage:'KESKİNLİK',hp:'MUHAFIZLIK',speed:'SÜRAT'};
  const reveal=this.add.text(640,510,TYPES[type].name+'  •  '+statNames[stat]+' SEVİYE '+level,{fontSize:'17px',fontStyle:'bold',color:'#fff0d8'}).setOrigin(.5).setAlpha(0);layer.add(reveal);
  this.tweens.add({targets:soldier,scale:1.28,duration:780,delay:480,ease:'Back.easeOut'});
  this.tweens.add({targets:reveal,alpha:1,duration:450,delay:950});
  this.time.delayedCall(1450,()=>{
   if(!layer.active)return;
   const done=this.add.text(640,570,'MÜHÜR TAMAMLANDI',{fontSize:'14px',fontStyle:'bold',color:'#ffabb8',backgroundColor:'#542c37',padding:{x:22,y:11}}).setOrigin(.5).setInteractive({useHandCursor:true});
   layer.add(done);done.on('pointerup',()=>{
    layer.destroy(true);this.upgradeRevealLayer=null;
    if(this.menuUpgradeLayer){this.menuUpgradeLayer.destroy(true);this.menuUpgradeLayer=null;this.showMenuUpgrades();}
    this.refresh();
   });
  });
 }
 showMenuPacks(){
  this.menuPackLayer?.destroy(true);
  const root=this.menuPackLayer=this.add.container(0,0).setDepth(560);
  const shade=this.add.rectangle(0,0,W,H,0x080f12,.94).setOrigin(0).setInteractive();
  const panel=this.add.graphics();panel.fillStyle(0x172a28,.99).fillRoundedRect(65,115,1150,500,18);panel.lineStyle(3,0xc6a66e,.95).strokeRoundedRect(65,115,1150,500,18);
  root.add([shade,panel]);
  root.add(this.add.text(640,153,'AKINCI OCAĞI • PAKETLER',{fontFamily:'Georgia',fontSize:'30px',fontStyle:'bold',color:'#f3dfb8'}).setOrigin(.5));
  root.add(this.add.text(640,194,'Mevcut akçe: '+this.gold+'     •     Mevcut zümrüt: '+this.gems,{fontSize:'16px',fontStyle:'bold',color:'#e8d19b'}).setOrigin(.5));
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
 showFullResetConfirm(){
  this.fullResetLayer?.destroy(true);
  const layer=this.fullResetLayer=this.add.container(0,0).setDepth(900);
  const shade=this.add.rectangle(0,0,W,H,0x07090d,.88).setOrigin(0).setInteractive();
  const panel=this.add.graphics();panel.fillStyle(0x1b2528,.99).fillRoundedRect(330,205,620,310,16);panel.lineStyle(2,0xc16b6c,.95).strokeRoundedRect(330,205,620,310,16);
  layer.add([shade,panel]);
  layer.add(this.add.text(640,250,'SEFERİ TAMAMEN SIFIRLA',{fontFamily:'Georgia',fontSize:'27px',fontStyle:'bold',color:'#ffe1d9'}).setOrigin(.5));
  layer.add(this.add.text(640,315,'Bu işlem bölüm ilerlemesini, asker açılımlarını,\nYakutları, Zümrütleri ve bütün geliştirmeleri siler.\nİşlem geri alınamaz.',{fontSize:'17px',color:'#e4d7cc',align:'center',lineSpacing:9}).setOrigin(.5));
  const cancel=this.add.text(490,440,'VAZGEÇ',{fontSize:'17px',fontStyle:'bold',color:'#f4e4cc',backgroundColor:'#46564b',padding:{x:25,y:15}}).setOrigin(.5).setInteractive({useHandCursor:true}).on('pointerup',()=>{layer.destroy(true);this.fullResetLayer=null;});
  const confirm=this.add.text(790,440,'EVET, SIFIRLA',{fontSize:'17px',fontStyle:'bold',color:'#fff0e8',backgroundColor:'#963f43',padding:{x:25,y:15}}).setOrigin(.5).setInteractive({useHandCursor:true}).on('pointerup',()=>this.resetEntireGame());
  layer.add([cancel,confirm]);
 }
 resetEntireGame(){
  try{
   ['akinci-birligi-campaign-v1','akinci-birligi-save-v1','akinci-birligi-meta-v1'].forEach(key=>localStorage.removeItem(key));
  }catch(e){}
  this.fullResetLayer?.destroy(true);this.fullResetLayer=null;
  this.scene.restart({fresh:true,level:1,menu:true});
 }
 closeMainMenu(){this.menuLayer?.destroy(true);this.menuLayer=null;this.paused=false;this.say('Sefer başladı. Ordunu hazırla!');}
 startCurrentLevel(){const level=this.level;try{localStorage.setItem('akinci-birligi-campaign-v1',JSON.stringify({level}));}catch(e){}this.scene.restart({fresh:true,level,menu:false});}
 returnToMainMenu(){const level=this.level;try{localStorage.setItem('akinci-birligi-campaign-v1',JSON.stringify({level}));localStorage.removeItem('akinci-birligi-save-v1');}catch(e){}this.scene.restart({fresh:true,level,menu:true});}
 startNewCampaign(){try{localStorage.removeItem('akinci-birligi-save-v1');localStorage.setItem('akinci-birligi-campaign-v1',JSON.stringify({level:1}));}catch(e){}this.scene.restart({fresh:true,level:1,menu:false});}
 nextLevel(){const level=Math.min(LEVELS.length,this.level+1);this.saveMeta();try{localStorage.setItem('akinci-birligi-campaign-v1',JSON.stringify({level}));}catch(e){}this.scene.restart({fresh:true,level,menu:false});}
 retryLevel(){this.saveMeta();this.scene.restart({fresh:true,level:this.level,menu:false});}
 finish(win){
  if(this.ended)return;this.ended=true;
  if(win){this.rubies+=5;this.saveMeta();this.refresh();}
  this.add.rectangle(640,360,W,H,0x0d1419,.88).setDepth(300);
  const finalWin=win&&this.level>=20;
  const heading=win?(finalWin?'SEFER TAMAMLANDI':'BÖLÜM TAMAMLANDI'):'KALE DÜŞTÜ';
  const sub=win?(finalWin?'Bütün fetih bölümleri tamamlandı.':'Yeni bir harita ve daha çetin bir düşman seni bekliyor.'):'Birliğini yeniden düzenle ve bu bölümü tekrar dene.';
  this.add.text(640,275,heading,{fontSize:'43px',fontStyle:'bold',color:win?'#f1d17f':'#e28c7d',stroke:'#241c17',strokeThickness:7}).setOrigin(.5).setDepth(301);
  this.add.text(640,340,sub,{fontSize:'20px',color:'#fff0d5'}).setOrigin(.5).setDepth(301);
  this.add.text(640,395,'Bölüm '+this.level+' / '+LEVELS.length+'     •     Düşürülen düşman: '+this.kills+(win?'     •     +5 YAKUT':'') ,{fontSize:'18px',color:'#e9d8b8'}).setOrigin(.5).setDepth(301);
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
