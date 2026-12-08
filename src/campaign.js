import Phaser from 'phaser';

const W=1280,H=720,SAVE='akinci-grand-campaign-v2';
const REGIONS=[
 {id:0,n:'SÖĞÜT',x:390,y:365,owner:'player',army:420,terrain:'ova',income:24,food:18,desc:'Beyliğin merkezi. İlk otağımız ve başlangıç yurdumuz.'},
 {id:1,n:'BİLECİK',x:520,y:275,owner:'player',army:180,terrain:'orman',income:18,food:14,desc:'Sarp tepeler ve ormanlarla çevrili mühim bir hisar.'},
 {id:2,n:'BURSA',x:660,y:190,owner:'rival',army:260,terrain:'şehir',income:34,food:20,desc:'Zengin pazarları ve kuvvetli surlarıyla mühim bir şehir.'},
 {id:3,n:'İZNİK',x:720,y:315,owner:'rival',army:170,terrain:'göl',income:22,food:16,desc:'Göl kıyısındaki stratejik şehir.'},
 {id:4,n:'KÜTAHYA',x:625,y:465,owner:'rival',army:190,terrain:'ova',income:20,food:22,desc:'İç bölgelere açılan verimli bir geçit.'},
 {id:5,n:'ESKİŞEHİR',x:800,y:435,owner:'rival',army:150,terrain:'ova',income:17,food:18,desc:'Anadolu yollarının kesiştiği bölge.'},
 {id:6,n:'KONYA',x:940,y:545,owner:'rival',army:300,terrain:'bozkır',income:30,food:25,desc:'Geniş bozkırları ve kuvvetli garnizonu ile büyük merkez.'},
 {id:7,n:'ANKARA',x:1000,y:360,owner:'rival',army:210,terrain:'tepe',income:23,food:17,desc:'İç Anadolu yollarını tutan müstahkem şehir.'},
 {id:8,n:'İZMİR',x:430,y:555,owner:'neutral',army:110,terrain:'liman',income:28,food:14,desc:'Ege ticaretine açılan liman şehri.'},
 {id:9,n:'BALIKESİR',x:500,y:145,owner:'neutral',army:100,terrain:'orman',income:16,food:16,desc:'Kuzey yollarını gözetleyen küçük sancak.'},
 {id:10,n:'AFYON',x:790,y:585,owner:'neutral',army:95,terrain:'tepe',income:15,food:17,desc:'Dağ geçitlerinin kilidini tutan bölge.'},
 {id:11,n:'KASTAMONU',x:1110,y:190,owner:'neutral',army:130,terrain:'orman',income:19,food:16,desc:'Kuzeydeki ormanlık hudut bölgesi.'}
];
const LINKS=[[0,1],[1,2],[1,3],[0,4],[4,5],[5,7],[7,6],[4,6],[0,8],[8,9],[9,2],[2,3],[3,5],[5,10],[10,6],[7,11],[11,3]];
const FACTION={player:{name:'AKINCI BEYLİĞİ',color:0x9d493b},rival:{name:'KARASI VE GERMİYAN',color:0x657b8b},neutral:{name:'BAĞIMSIZ SANCAK',color:0x8b8062}};
const UNITS={inf:{name:'YAYA',cost:55,food:2,power:1},arch:{name:'OKÇU',cost:75,food:2,power:1.35},horse:{name:'ATLI AKINCI',cost:125,food:4,power:2.1}};
export class CampaignScene extends Phaser.Scene{
 constructor(){super('campaign');this.turn=1;this.gold=620;this.food=380;this.renown=0;this.selected=0;this.notice='Divan toplandı. İlk hedefini tayin et.';this.log=[];}
 init(data){this.battleResult=data?.battleResult??null;}
 create(){
  this.loadGame();if(this.battleResult)this.applyBattleResult(this.battleResult);this.drawBackdrop();this.drawHeader();this.drawMap();this.drawSidebar();this.drawFooter();this.refresh();
  this.input.keyboard.on('keydown-SPACE',()=>this.endTurn());
  this.input.keyboard.on('keydown-ESC',()=>this.scene.start('battle',{menu:true}));
  this.events.once('shutdown',()=>this.saveGame());
 }
 applyBattleResult(result){
  const from=REGIONS[result.fromId],target=REGIONS[result.targetId];
  if(!from||!target||target.owner==='player')return;
  from.army=Math.max(30,Math.floor(from.army*(result.won?.43:.68)));
  if(result.won){
   target.owner='player';target.army=Math.max(35,Math.round(Math.max(0,result.survivors||0)*17));
   this.gold+=target.income*4;this.food+=target.food*2;this.renown+=30;
   this.notice='FETİH! '+target.n+' ele geçirildi. Sağ kalan birlikler yeni sancağa yerleşti.';
   this.selected=target.id;
  }else{
   target.army=Math.max(40,Math.floor(target.army*.78));
   this.notice=target.n+' muhasarasında geri çekildin. Ordu kayıp verdi; yeniden hazırlanıp tekrar hücum edebilirsin.';
   this.selected=target.id;
  }
  this.battleResult=null;this.checkVictory();this.saveGame();
 }
 loadGame(){
  try{const d=JSON.parse(localStorage.getItem(SAVE)||'null');if(d&&Array.isArray(d.regions)){this.turn=d.turn||1;this.gold=d.gold??620;this.food=d.food??380;this.renown=d.renown||0;REGIONS.forEach((r,i)=>Object.assign(r,d.regions[i]||{}));}}catch(e){}
 }
 saveGame(){try{localStorage.setItem(SAVE,JSON.stringify({turn:this.turn,gold:this.gold,food:this.food,renown:this.renown,regions:REGIONS.map(({owner,army,fort=0,buildings=[]})=>({owner,army,fort,buildings}))}));}catch(e){}}
 drawBackdrop(){
  const g=this.add.graphics();g.fillGradientStyle(0x101b25,0x101b25,0x39443c,0x39443c,1).fillRect(0,0,W,H);
  g.fillStyle(0x17252a,.8).fillEllipse(840,390,900,600);
  for(let i=0;i<18;i++){const x=250+i*58;g.lineStyle(1,0xc5b38c,.045).lineBetween(x,110,x-80,660);}
  g.fillStyle(0x0b141b,.94).fillRoundedRect(18,18,1244,684,16);
  g.lineStyle(2,0xb18b53,.8).strokeRoundedRect(18,18,1244,684,16);
  g.fillStyle(0x26362f,.8).fillRoundedRect(28,28,1224,664,12);
  g.fillStyle(0x0d171e,.92).fillRoundedRect(40,105,230,540,10);
  g.lineStyle(1,0xa88955,.55).strokeRoundedRect(40,105,230,540,10);
  g.fillStyle(0x0d171e,.92).fillRoundedRect(1010,105,230,540,10);
  g.lineStyle(1,0xa88955,.55).strokeRoundedRect(1010,105,230,540,10);
 }
 drawHeader(){
  this.add.text(640,43,'AKINCI BİRLİĞİ  •  BÜYÜK SEFER',{fontFamily:'Georgia',fontSize:'29px',fontStyle:'bold',color:'#f0d9ae'}).setOrigin(.5);
  this.add.text(640,78,'ANADOLU BEYLİKLERİ  /  XIV. ASIR',{fontSize:'12px',fontStyle:'bold',letterSpacing:4,color:'#bda579'}).setOrigin(.5);
  this.stats=this.add.text(70,123,'',{fontSize:'18px',fontStyle:'bold',color:'#fff0c8',lineSpacing:11,stroke:'#101a18',strokeThickness:1});
  this.add.text(70,222,'DİVAN-I HÜMAYUN',{fontFamily:'Georgia',fontSize:'17px',fontStyle:'bold',color:'#e9d4ad'});
  this.noticeText=this.add.text(70,258,'',{fontSize:'16px',color:'#f4f0e6',wordWrap:{width:185},lineSpacing:6,stroke:'#101a18',strokeThickness:1});
  this.add.text(1035,123,'SEÇİLİ SANCAK',{fontSize:'16px',fontStyle:'bold',letterSpacing:1,color:'#f2d9a8'});
  this.regionTitle=this.add.text(1035,153,'',{fontFamily:'Georgia',fontSize:'27px',fontStyle:'bold',color:'#fff0c8',wordWrap:{width:185}});
  this.regionInfo=this.add.text(1035,192,'',{fontSize:'15px',color:'#f1eee5',wordWrap:{width:185},lineSpacing:6});
  this.regionStats=this.add.text(1035,294,'',{fontSize:'16px',fontStyle:'bold',color:'#ffe3a9',lineSpacing:9});
  this.actionHint=this.add.text(1035,380,'',{fontSize:'14px',color:'#e4e8dd',wordWrap:{width:180},lineSpacing:5});
 }
 drawMap(){
  const g=this.add.graphics();
  g.fillStyle(0x526b55,.45).fillEllipse(735,380,690,480);
  g.fillStyle(0x71805b,.22).fillEllipse(720,390,590,400);
  // stylised Anatolian landmass
  g.fillStyle(0x9a8a65,.25).fillPoints([new Phaser.Geom.Point(320,220),new Phaser.Geom.Point(400,145),new Phaser.Geom.Point(565,120),new Phaser.Geom.Point(710,145),new Phaser.Geom.Point(835,120),new Phaser.Geom.Point(1020,145),new Phaser.Geom.Point(1170,225),new Phaser.Geom.Point(1150,390),new Phaser.Geom.Point(1060,535),new Phaser.Geom.Point(880,620),new Phaser.Geom.Point(690,600),new Phaser.Geom.Point(510,590),new Phaser.Geom.Point(360,500),new Phaser.Geom.Point(300,365)],true);
  g.lineStyle(2,0xd3bd8d,.25).strokePoints([new Phaser.Geom.Point(320,220),new Phaser.Geom.Point(400,145),new Phaser.Geom.Point(565,120),new Phaser.Geom.Point(710,145),new Phaser.Geom.Point(835,120),new Phaser.Geom.Point(1020,145),new Phaser.Geom.Point(1170,225),new Phaser.Geom.Point(1150,390),new Phaser.Geom.Point(1060,535),new Phaser.Geom.Point(880,620),new Phaser.Geom.Point(690,600),new Phaser.Geom.Point(510,590),new Phaser.Geom.Point(360,500),new Phaser.Geom.Point(300,365)],true);
  // mountain folds and roads
  for(const [x,y] of [[430,245],[575,355],[865,250],[925,475],[665,525],[1080,290]]){g.lineStyle(2,0xe0d2a7,.14).lineBetween(x-40,y+14,x,y-18);g.lineBetween(x,y-18,x+42,y+10);}
  LINKS.forEach(([a,b])=>{const A=REGIONS[a],B=REGIONS[b];g.lineStyle(4,0x241f19,.65).lineBetween(A.x,A.y,B.x,B.y);g.lineStyle(1,0xd5bd8b,.65).lineBetween(A.x,A.y,B.x,B.y);});
  this.regionNodes=[];
  REGIONS.forEach(r=>{
   const col=FACTION[r.owner].color,outer=this.add.circle(r.x,r.y,27,0x10191c,.9).setStrokeStyle(3,0xc6a66f,.9);
   const inner=this.add.circle(r.x,r.y,20,col,1).setStrokeStyle(2,0x191c1b,1);
   const crown=this.add.text(r.x,r.y-1,r.owner==='player'?'✦':r.owner==='rival'?'◆':'○',{fontSize:'17px',fontStyle:'bold',color:'#fff0ce'}).setOrigin(.5);
   const label=this.add.text(r.x,r.y+34,r.n,{fontSize:'14px',fontStyle:'bold',color:'#fff4d9',stroke:'#101a15',strokeThickness:5}).setOrigin(.5);
   const hit=this.add.circle(r.x,r.y,31,0xffffff,0).setInteractive({useHandCursor:true}).on('pointerup',()=>this.selectRegion(r.id));
   this.regionNodes.push({r,outer,inner,crown,label,hit});
  });
  this.mapTitle=this.add.text(640,135,'BATI ANADOLU SEFER HARİTASI',{fontSize:'17px',fontStyle:'bold',letterSpacing:2,color:'#fff0c8',stroke:'#142019',strokeThickness:3}).setOrigin(.5);
  this.add.text(640,650,'✦ AKINCI TOPRAKLARI     ◆ RAKİP BEYLİKLER     ○ BAĞIMSIZ SANCAKLAR',{fontSize:'14px',fontStyle:'bold',color:'#fff0c8',stroke:'#142019',strokeThickness:3}).setOrigin(.5);
 }
 drawSidebar(){
  this.buttons=[];
  this.makeButton(1120,440,175,42,'YAYA YAZ (55)',()=>this.recruit('inf'));
  this.makeButton(1120,490,175,42,'OKÇU YAZ (75)',()=>this.recruit('arch'));
  this.makeButton(1120,540,175,42,'ATLI AKINCI (125)',()=>this.recruit('horse'));
  this.makeButton(1120,590,175,42,'HİSAR İNŞA ET (160)',()=>this.buildFort());
  this.makeButton(160,525,170,48,'TİCARET KERVANI',()=>this.trade());
  this.makeButton(160,582,170,48,'DİPLOMASİ',()=>this.diplomacy());
  this.endButton=this.makeButton(640,650,235,54,'TURU TAMAMLA  ›',()=>this.endTurn(),true);
 }
 makeButton(x,y,w,h,label,fn,primary=false){
  const c=this.add.container(x,y).setDepth(30),g=this.add.graphics();
  g.fillStyle(primary?0x8e4336:0x26352f,.98).fillRoundedRect(-w/2,-h/2,w,h,7);
  g.lineStyle(2,primary?0xe1bd7f:0x9b8052,.9).strokeRoundedRect(-w/2,-h/2,w,h,7);
  const t=this.add.text(0,0,label,{fontSize:primary?'19px':'16px',fontStyle:'bold',color:'#fff4dc',stroke:'#172019',strokeThickness:1}).setOrigin(.5);
  const hit=this.add.rectangle(0,0,w,h,0xffffff,0).setInteractive({useHandCursor:true}).on('pointerup',fn);
  c.add([g,t,hit]);this.buttons.push(c);return c;
 }
 selectRegion(id){this.selected=id;this.refresh();this.regionNodes.forEach(({r,outer})=>outer.setStrokeStyle(r.id===id?5:3,r.id===id?0xf5d18b:0xc6a66f,1));}
 adjacent(a,b){return LINKS.some(([x,y])=>(x===a&&y===b)||(x===b&&y===a));}
 selectedRegion(){return REGIONS[this.selected];}
 refresh(){
  const r=this.selectedRegion();this.stats.setText('TUR  '+this.turn+'\n\nAKÇE  '+this.gold+'\nERZAK  '+this.food+'\nİTİBAR  '+this.renown+'\n\nFETİH  '+REGIONS.filter(x=>x.owner==='player').length+' / '+REGIONS.length);
  this.noticeText.setText(this.notice);
  this.regionTitle.setText(r.n);this.regionInfo.setText(r.desc+'\n\nArazi: '+r.terrain.toLocaleUpperCase('tr-TR'));
  this.regionStats.setText('Sahip: '+FACTION[r.owner].name+'\nOrdu: '+r.army+'\nHisar seviyesi: '+(r.fort||0)+'\nGelir: '+r.income+' akçe');
  const owned=r.owner==='player',near=REGIONS.some(x=>x.owner==='player'&&this.adjacent(x.id,r.id));
  this.actionHint.setText(owned?'Bu sancak senin idaren altında. Burada asker yetiştirip hisar kurabilirsin.':near?'Komşu sancak. Fetih için asker gönder.':'Henüz sefer menzilinin dışında. Önce komşu bölgeleri ele geçir.');
  this.regionNodes?.forEach(({r:n,inner})=>inner.setFillStyle(FACTION[n.owner].color,1));
 }
 recruit(type){
  const r=this.selectedRegion(),u=UNITS[type];if(r.owner!=='player'){this.notify('Asker yalnızca kendi sancağında yazılır.');return;}
  if(this.gold<u.cost||this.food<u.food*8){this.notify('Akçe yahut erzak kifayet etmiyor.');return;}
  this.gold-=u.cost;this.food-=u.food*8;r.army+=type==='horse'?45:60;this.renown+=2;this.notify(u.name+' birliği '+r.n+' sancağına yazıldı.');this.refresh();this.saveGame();
 }
 buildFort(){
  const r=this.selectedRegion();if(r.owner!=='player')return this.notify('Hisar yalnızca kendi toprağında inşa edilir.');
  if(this.gold<160)return this.notify('Hisar için 160 akçe lâzım.');if((r.fort||0)>=3)return this.notify('Bu hisar en yüksek seviyede.');
  this.gold-=160;r.fort=(r.fort||0)+1;r.income+=5;this.notify(r.n+' hisarı tahkim edildi.');this.refresh();this.saveGame();
 }
 trade(){if(this.gold<50)return this.notify('Kervan için 50 akçe lâzım.');this.gold-=50;this.food+=95;this.notify('Kervan erzak getirdi. 95 erzak ambarlara kondu.');this.refresh();}
 diplomacy(){
  const r=REGIONS.find(x=>x.owner==='neutral'&&REGIONS.some(p=>p.owner==='player'&&this.adjacent(p.id,x.id)));
  if(!r)return this.notify('Yakında müzakere edilecek bağımsız sancak yok.');
  if(this.gold<130)return this.notify('Elçi heyeti için 130 akçe lâzım.');
  this.gold-=130;r.owner='player';r.army=Math.max(35,Math.floor(r.army*.35));this.renown+=12;this.notify(r.n+' beyliği sulh ve ahid ile birliğimize katıldı.');this.refresh();this.saveGame();
 }
 attack(target){
  const from=REGIONS.filter(r=>r.owner==='player'&&this.adjacent(r.id,target.id)&&r.army>80).sort((a,b)=>b.army-a.army)[0];
  if(!from)return this.notify('Hücum için komşu sancağında en az 80 asker bulunmalı.');
  const attackPower=from.army*(1+(this.renown/250)),defence=target.army*(1+(target.fort||0)*.42)*(target.terrain==='tepe'||target.terrain==='orman'?1.18:1);
  const roll=.82+Math.random()*.38,ap=attackPower*roll,dp=defence*(.84+Math.random()*.3);
  from.army=Math.max(35,Math.floor(from.army*.34));
  if(ap>dp){target.owner='player';target.army=Math.max(45,Math.floor((ap-dp)*.42));this.gold+=target.income*3;this.renown+=18;this.notify(target.n+' fethedildi! Sancağa akıncı bayrağı dikildi.');}
  else{target.army=Math.max(45,Math.floor(target.army*.72));this.notify(target.n+' önünde mukavemetle karşılaşıldı. Ordu yeniden tertiplenmeli.');}
  this.refresh();this.saveGame();this.checkVictory();
 }
 onAttack(){
  const target=this.selectedRegion();
  if(target.owner==='player')return this.notify('Önce düşman yahut bağımsız bir sancak seç.');
  const from=REGIONS.filter(r=>r.owner==='player'&&this.adjacent(r.id,target.id)&&r.army>80).sort((a,b)=>b.army-a.army)[0];
  if(!from)return this.notify('Hücum için komşu sancağında en az 80 asker bulunmalı.');
  this.saveGame();
  this.scene.start('battle',{menu:false,fresh:true,campaign:{fromId:from.id,targetId:target.id,fromArmy:from.army,targetArmy:target.army,fromFort:from.fort||0,targetFort:target.fort||0,gold:this.gold,food:this.food,age:Math.min(3,1+Math.floor(this.renown/80))}});
 }
 endTurn(){
  this.turn++;let income=0,provisions=0;REGIONS.filter(r=>r.owner==='player').forEach(r=>{income+=r.income+(r.fort||0)*2;provisions+=r.food;});
  this.gold+=income;this.food+=provisions;const army=REGIONS.filter(r=>r.owner==='player').reduce((s,r)=>s+r.army,0),upkeep=Math.ceil(army/90);
  this.food-=upkeep;
  if(this.food<0){const capital=REGIONS[0];capital.army=Math.max(35,capital.army-35);this.food=0;this.notify('Erzak darlığı! Orduda firar başladı.');}
  else this.notify('Yeni tur. '+income+' akçe gelir, '+provisions+' erzak toplandı.');
  // Rival beylik recruits and periodically attacks the weakest exposed frontier.
  REGIONS.filter(r=>r.owner==='rival').forEach(r=>{r.army+=7;});
  if(this.turn%3===0){
   const fronts=REGIONS.filter(r=>r.owner==='rival'&&REGIONS.some(p=>p.owner==='player'&&this.adjacent(p.id,r.id)));
   if(fronts.length){
    const target=fronts.sort((a,b)=>b.army-a.army)[0];
    const defenders=REGIONS.filter(p=>p.owner==='player'&&this.adjacent(p.id,target.id)).sort((a,b)=>a.army-b.army)[0];
    if(defenders){
     const power=target.army*(.82+Math.random()*.3),guard=defenders.army*(1+(defenders.fort||0)*.4);
     if(power>guard){defenders.owner='rival';defenders.army=Math.max(45,Math.floor(target.army*.28));target.army=Math.max(50,Math.floor(target.army*.45));this.notice='Hudut baskını! '+defenders.n+' düşman eline geçti. Geri almak için ordu topla.';}
     else{target.army=Math.max(45,Math.floor(target.army*.55));defenders.army=Math.max(45,Math.floor(defenders.army*.7));this.notice=target.n+' önündeki düşman hücumu püskürtüldü.';}
    }
   }
  }
  this.refresh();this.saveGame();
 }
 notify(msg){this.notice=msg;this.refresh();}
 checkVictory(){if(REGIONS.every(r=>r.owner==='player')){this.notice='ANADOLU BİRLİĞİ KURULDU! Büyük fetih tamamlandı.';this.gold+=1000;this.refresh();this.saveGame();}}
 drawFooter(){
  this.makeButton(640,590,235,48,'SEFER BAŞLAT  ⚔',()=>this.onAttack(),true);
  this.makeButton(1120,345,175,42,'EĞİTİM MUHAREBESİ',()=>this.scene.start('battle',{menu:false,fresh:true}));
  this.add.text(640,690,'SPACE: TURU TAMAMLA     •     SEFER BAŞLAT: SEÇİLİ DÜŞMAN SANCAĞINA HÜCUM',{fontSize:'13px',fontStyle:'bold',color:'#f0dfbc'}).setOrigin(.5);
 }
}
