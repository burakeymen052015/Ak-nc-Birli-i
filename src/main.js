import Phaser from 'phaser';
import './style.css';

const W=1280,H=720,FLOOR=555,LANES=[0,0,0,0,0],MAX_FRIENDS=18,MAX_ENEMIES=16;
const PHI=1.618,TYPE_SCALE={body:14,section:Math.round(14*PHI),display:Math.round(14*PHI*PHI)};
const TYPES={
  sword:{name:'KILIÇLI',cost:42,food:7,hp:120,damage:19,speed:43,range:38,rate:.82},
  bow:{name:'OKÇU',cost:58,food:9,hp:78,damage:15,speed:32,range:190,rate:1.4},
  horse:{name:'SÜVARİ',cost:92,food:15,hp:175,damage:29,speed:68,range:45,rate:.92}
};
class AkıncıScene extends Phaser.Scene{
 constructor(){super('battle');this.resetState();}
 init(data){this.startFresh=!!data?.fresh;this.requestedLevel=Number.isInteger(data?.battleLevel)?data.battleLevel:null;}
 resetState(){
  this.gold=210;this.food=110;this.wave=1;this.age=1;this.kills=0;this.playerHp=1500;this.enemyHp=1500;
  this.friends=[];this.enemies=[];this.buildings=[];this.elapsed=0;this.enemyClock=0;this.paused=false;this.ended=false;
  this.campaignLevel=1;this.unlockedLevel=1;this.fetihAkcesi=0;this.completedLevels=[];this.upgrades={attack:0,armor:0,income:0,fortress:0};
  this.playerMaxHp=1500;this.enemyMaxHp=1500;this.menuObjects=[];this.musicFrame=null;this.inBattle=false;
  TYPES.sword.hp=120;TYPES.sword.damage=19;TYPES.bow.hp=78;TYPES.bow.damage=15;TYPES.horse.hp=175;TYPES.horse.damage=29;
 }
 create(){
  this.clearResultDom();this.resetState();
  this.events.once('shutdown',()=>this.clearResultDom());
  this.setBattlePaused(true);
  this.paintLand();this.playerCastle=this.castle(72,false);this.enemyCastle=this.castle(1090,true);this.decor();
  this.hud();this.controls();this.makeBuilding('barracks',258);if(!this.startFresh)this.restoreProgress();this.startFresh=false;
  this.paused=true;
  if(this.requestedLevel!==null){const level=this.requestedLevel;this.requestedLevel=null;this.launchLevel(level);}else this.launchLevel(this.unlockedLevel);
  this.time.addEvent({delay:1000,loop:true,callback:()=>this.economy()});
  this.time.addEvent({delay:2000,loop:true,callback:()=>this.saveProgress()});

  this.input.keyboard.on('keydown-ONE',()=>this.recruit('sword'));this.input.keyboard.on('keydown-TWO',()=>this.recruit('bow'));this.input.keyboard.on('keydown-THREE',()=>this.recruit('horse'));this.input.keyboard.on('keydown-SPACE',()=>this.pause());
  this.say('Sınır karakolu hazır. İlk birliğini yetiştir!');
 }

 menuText(x,y,value,size=22,color='#f7e5bd',origin=.5){
  size=Math.max(14,size);
  const t=this.add.text(x,y,value,{fontFamily:'Arial, Helvetica, sans-serif',fontSize:size+'px',fontStyle:'bold',color,stroke:'#211a15',strokeThickness:2,align:'center',wordWrap:{width:780}}).setOrigin(origin).setDepth(410);this.menuObjects.push(t);return t;
 }
 menuButton(x,y,w,label,fn,sub=''){
  const g=this.add.graphics().setDepth(408);g.fillStyle(0x1c2a2d,.97).fillRoundedRect(x-w/2,y-24,w,52,9);g.lineStyle(2,0xc5a36b,1).strokeRoundedRect(x-w/2,y-24,w,52,9);
  const t=this.add.text(x,y-2,label,{fontFamily:'Arial, Helvetica, sans-serif',fontSize:'21px',fontStyle:'bold',color:'#fff0cf',stroke:'#11191d',strokeThickness:1}).setOrigin(.5).setDepth(410);
  const hit=this.add.rectangle(x,y,w,52,0xffffff,0).setDepth(412).setInteractive({useHandCursor:true}).on('pointerdown',fn);this.menuObjects.push(g,t,hit);
  if(sub)this.menuText(x,y+31,sub,12,'#d8c49e');
 }
 clearMenu(){this.menuObjects.forEach(o=>o?.destroy());this.menuObjects=[];if(this.musicFrame){this.musicFrame.remove();this.musicFrame=null;}}
 clearResult(){this.children.list.filter(o=>o.depth>=300&&o.depth<400).forEach(o=>o.destroy());}
 clearResultDom(){
  (this.resultDomLayouts||[]).forEach(fn=>this.scale?.off('resize',fn));
  this.resultDomLayouts=[];this.resultDom?.remove();this.resultDom=null;
 }
 createResultDomButton(x,y,w,h,label,onClick){
  const parent=document.getElementById('game');if(!parent||!this.game?.canvas)return;
  if(!this.resultDom){this.resultDom=document.createElement('div');Object.assign(this.resultDom.style,{position:'absolute',inset:'0',pointerEvents:'none',zIndex:'1000'});parent.appendChild(this.resultDom);}
  const button=document.createElement('button');
  button.type='button';button.textContent=label;
  Object.assign(button.style,{position:'absolute',transform:'translate(-50%,-50%)',display:'flex',alignItems:'center',justifyContent:'center',padding:'6px 12px',border:'2px solid #c5a36b',borderRadius:'10px',background:'#283c48',color:'#fff4d8',fontFamily:'Arial,Helvetica,sans-serif',fontWeight:'700',cursor:'pointer',pointerEvents:'auto',boxShadow:'0 3px 12px #0009',touchAction:'manipulation',whiteSpace:'nowrap'});
  button.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();onClick();});
  this.resultDom.appendChild(button);
  const layout=()=>{
   if(!this.resultDom||!this.game?.canvas||!parent.isConnected)return;
   const canvas=this.game.canvas.getBoundingClientRect(),box=parent.getBoundingClientRect();
   button.style.left=(canvas.left-box.left+x/W*canvas.width)+'px';
   button.style.top=(canvas.top-box.top+y/H*canvas.height)+'px';
   button.style.width=(w/W*canvas.width)+'px';
   button.style.height=(h/H*canvas.height)+'px';
   button.style.fontSize=Math.max(14,h/H*canvas.height*.34)+'px';
  };
  if(!this.resultDomLayouts)this.resultDomLayouts=[];this.resultDomLayouts.push(layout);this.scale.on('resize',layout);layout();
 }
 menuBackdrop(title,subtitle=''){
  const shade=this.add.rectangle(640,360,W,H,0x101820,.94).setDepth(400);this.menuObjects.push(shade);
  const p=this.add.graphics().setDepth(401);p.fillStyle(0x273438,.97).fillRoundedRect(220,58,840,600,20);p.lineStyle(3,0xc2a16a,.95).strokeRoundedRect(220,58,840,600,20);this.menuObjects.push(p);
  this.menuText(640,102,title,34,'#f7dfaa');if(subtitle)this.menuText(640,139,subtitle,14,'#d9d1b9');
 }
 showMainMenu(){
  this.setBattlePaused(true);this.clearMenu();this.menuBackdrop('AKINCI BİRLİĞİ','Bir uç beyliğinden büyük bir devlete uzanan sefer');
  this.menuText(640,205,'100 BÖLÜMLÜK FETİH SEFERİ',20,'#d9c18c');
  this.menuText(640,244,'Fetih Akçesi: '+this.fetihAkcesi+'  •  Açık Bölüm: '+this.unlockedLevel+'/100',17,'#f3d98e');
  this.menuButton(640,315,350,'SEFERE DEVAM ET',()=>this.launchLevel(Math.min(this.unlockedLevel,100)));
  this.menuButton(640,385,350,'100 BÖLÜMLÜK SEFER HARİTASI',()=>this.showCampaignMap());
  this.menuButton(640,455,350,'KARARGÂH GELİŞTİRMELERİ',()=>this.showUpgrades());
  this.menuText(640,555,'Her fetihte Fetih Akçesi kazan; ordunu ve kaleni kuvvetlendir.',15,'#d6d0bd');
 }
 showCampaignMap(){
  this.setBattlePaused(true);this.clearMenu();this.menuBackdrop('100 BÖLÜMLÜK SEFER HARİTASI','Her zafer bir sonraki kalenin yolunu açar.');
  const sx=430,sy=205,cw=47,ch=37;
  for(let n=1;n<=100;n++){
   const col=(n-1)%10,row=Math.floor((n-1)/10),x=sx+col*cw,y=sy+row*ch,open=n<=this.unlockedLevel,done=this.completedLevels.includes(n);
   const g=this.add.graphics().setDepth(408);g.fillStyle(done?0x6d8654:open?0x445c62:0x292e30,1).fillRoundedRect(x-19,y-14,38,28,5);g.lineStyle(1,done?0xd5c17e:open?0xbda06a:0x555555).strokeRoundedRect(x-19,y-14,38,28,5);
   const t=this.add.text(x,y,String(n),{fontSize:'17px',fontStyle:'bold',color:open?'#fff0cf':'#858585'}).setOrigin(.5).setDepth(410);this.menuObjects.push(g,t);
   if(open){const hit=this.add.rectangle(x,y,40,30,0xffffff,0).setDepth(412).setInteractive({useHandCursor:true}).on('pointerdown',()=>this.launchLevel(n));this.menuObjects.push(hit);}
  }
  this.menuText(640,590,'Yeşil: Fethedildi  •  Açık: Sefer yapılabilir  •  Koyu: Kilitli',13,'#d9d1b9');
  this.menuButton(640,625,180,'ANA MENÜ',()=>this.showMainMenu());
 }
 showUpgrades(){
  this.setBattlePaused(true);this.clearMenu();this.menuBackdrop('KARARGÂH GELİŞTİRMELERİ','Fetih Akçesi ile kalıcı yükseltmeler satın al.');
  this.menuText(640,184,'Mevcut Fetih Akçesi: '+this.fetihAkcesi,20,'#f3d98e');
  const rows=[['attack','HÜCUM TALİMİ','Dost askerlerin hasarı +%12',50+this.upgrades.attack*35],['armor','ZIRH VE TEÇHİZAT','Dost askerlerin dayanıklılığı +%12',50+this.upgrades.armor*35],['income','HAZİNE NİZAMI','Saniyelik altın geliri +3',65+this.upgrades.income*40],['fortress','KALE TAHKİMATI','Kale dayanıklılığı +250',75+this.upgrades.fortress*45]];
  rows.forEach((r,i)=>{const y=250+i*78;this.menuText(440,y,r[1],17,'#f7e5bd',0);this.menuText(440,y+24,r[2]+'  •  Seviye '+this.upgrades[r[0]],13,'#cfc8b5',0);this.menuButton(830,y+5,210,'GELİŞTİR • '+r[3]+' FA',()=>this.buyUpgrade(r[0],r[3]));});
  this.menuButton(640,590,190,'ANA MENÜ',()=>this.showMainMenu());
 }
 buyUpgrade(key,cost){
  if(this.upgrades[key]>=10){this.say('Bu geliştirme en yüksek seviyede.');return;}
  if(this.fetihAkcesi<cost){this.say('Fetih Akçesi kifayet etmiyor.');return;}
  this.fetihAkcesi-=cost;this.upgrades[key]++;this.saveProgress();this.showUpgrades();
 }
 launchLevel(level){
  this.clearResult();this.clearMenu();this.setBattlePaused(false);this.campaignLevel=Phaser.Math.Clamp(level,1,100);this.inBattle=true;this.ended=false;
  this.friends.forEach(u=>u.destroy());this.enemies.forEach(u=>u.destroy());this.friends=[];this.enemies=[];
  this.buildings.forEach(b=>b.c.destroy());this.buildings=[];this.makeBuilding('barracks',258);
  this.playerMaxHp=1500+this.upgrades.fortress*250;this.enemyMaxHp=1500+(this.campaignLevel-1)*65;
  this.playerHp=this.playerMaxHp;this.enemyHp=this.enemyMaxHp;this.gold=210;this.food=110;this.wave=1;this.kills=0;this.enemyClock=0;this.elapsed=0;
  this.waveText.setText('SEFER '+this.campaignLevel);this.enemyHint.setText('Düşman keşifte');this.ageText.setText('ÇAĞ I • SINIR BEYLİĞİ');this.refresh();
  this.paintBar(this.playerBar,1,false);this.paintBar(this.enemyBar,1,true);this.say('Bölüm '+this.campaignLevel+' başladı. Kale fethedilmelidir!');this.saveProgress();
 }
 showPauseMenu(){
  this.setBattlePaused(true);this.clearMenu();this.menuBackdrop('SEFER DURAKLATILDI','Sefer durdu; mehter marşları sırayla çalıyor.');
  this.menuButton(445,245,270,'SEFERE DÖN',()=>this.closePauseMenu());
  this.menuButton(445,325,270,'SEFERİ YENİDEN BAŞLAT',()=>this.launchLevel(this.campaignLevel));
  this.menuText(815,190,'MEHTER LİSTESİ',18,'#f3d98e');
  this.menuText(815,225,'Genç Osman  •  Hücum Marşı',14,'#e6ddc9');
  this.menuText(815,250,'Plevne  •  Yelkenler Biçilecek',14,'#e6ddc9');
  this.menuText(815,275,'Eski Ordu Marşı',14,'#e6ddc9');
  this.startMarchPlaylist();
 }
 startMarchPlaylist(){
  if(this.musicFrame){this.musicFrame.remove();this.musicFrame=null;}
  const frame=document.createElement('iframe');
  frame.src='https://www.youtube.com/embed/RAvm2pIC-Ig?playlist=hyZFB2CS38U,JJ01mUvSm04,FuqwJmPc_8I,xodr5o2Shck&autoplay=1&controls=1&rel=0';
  frame.title='Üstâd Kemânkeş mehter marşları';frame.allow='autoplay; encrypted-media; picture-in-picture';frame.referrerPolicy='strict-origin-when-cross-origin';
  Object.assign(frame.style,{position:'absolute',left:'64%',top:'67%',transform:'translate(-50%,-50%)',width:'300px',height:'169px',border:'2px solid #c5a36b',borderRadius:'8px',zIndex:'9999',background:'#000'});
  document.getElementById('game').appendChild(frame);this.musicFrame=frame;
 }
 closePauseMenu(){this.clearMenu();this.setBattlePaused(false);this.inBattle=true;}
 returnToMenu(){this.clearResult();this.setBattlePaused(true);this.showMainMenu();}

 paintLand(){
  const g=this.add.graphics();
  g.fillGradientStyle(0x637f92,0x637f92,0xd0b98e,0xd0b98e,1).fillRect(0,0,W,FLOOR);
  g.fillStyle(0x687d79).fillTriangle(-80,FLOOR,190,210,445,FLOOR).fillTriangle(245,FLOOR,530,270,790,FLOOR).fillTriangle(690,FLOOR,1000,205,1320,FLOOR);
  g.fillStyle(0x526b61).fillTriangle(-40,FLOOR,210,320,455,FLOOR).fillTriangle(520,FLOOR,780,330,1050,FLOOR).fillTriangle(900,FLOOR,1130,295,1360,FLOOR);
  g.fillStyle(0x6e8051).fillRect(0,FLOOR,W,H-FLOOR);
  g.fillStyle(0x8b7956).fillEllipse(640,FLOOR+36,980,94);
  g.fillStyle(0xa28c62,.7).fillEllipse(640,FLOOR+28,730,50);
  for(let i=0;i<180;i++){let x=Phaser.Math.Between(0,W),y=Phaser.Math.Between(FLOOR+8,H-8);g.lineStyle(1,i%3?0x465f3d:0xa49a60,.6).lineBetween(x,y,x+Phaser.Math.Between(-3,3),y-Phaser.Math.Between(3,8));}
  g.fillStyle(0x344432).fillRect(0,FLOOR+3,W,5);
  this.add.text(640,22,'AKINCI BİRLİĞİ',{fontFamily:'Georgia',fontSize:`${TYPE_SCALE.display}px`,fontStyle:'bold',color:'#f5dda0',stroke:'#2a241d',strokeThickness:6}).setOrigin(.5).setDepth(100);
  this.add.text(640,55,'SINIR SEFERİ  •  01',{fontSize:'14px',fontStyle:'bold',color:'#fff0cf',letterSpacing:4}).setOrigin(.5).setDepth(100);
 }
 decor(){
  const g=this.add.graphics();
  for(const x of [360,420,735,805,920]){g.fillStyle(0x584637).fillRect(x-5,FLOOR-54,10,55);g.fillStyle(0x3d6246).fillCircle(x,FLOOR-64,25);g.fillStyle(0x55794c).fillCircle(x-13,FLOOR-78,18);g.fillStyle(0x6d8853).fillCircle(x+12,FLOOR-79,16);}
  for(const x of [505,520,535]){g.fillStyle(0x6a5740).fillRoundedRect(x,FLOOR-13,30,9,3);g.lineStyle(2,0x3b3026).lineBetween(x+4,FLOOR-10,x+26,FLOOR-10);}
 }
 castle(x,enemy){
  const c=this.add.container(x,FLOOR).setDepth(10),g=this.add.graphics();
  const wall=enemy?0x82685e:0x858b83,shade=enemy?0x51413c:0x4b5550,roof=enemy?0x6b3832:0x36596d;
  g.fillStyle(0x403b34).fillRoundedRect(-18,-12,232,16,3);
  g.fillStyle(shade).fillRect(-10,-174,214,170);g.fillStyle(wall).fillRect(-19,-183,214,165);
  g.lineStyle(1,0x454941,.45);for(let y=-155;y<-20;y+=26){g.lineBetween(-15,y,191,y);for(let xx=-5+(y%2?20:0);xx<195;xx+=42)g.lineBetween(xx,y,xx,y+25);}
  g.fillStyle(0x302b27).fillRoundedRect(48,-91,58,78,26);g.fillStyle(0x654a35).fillRoundedRect(54,-85,46,72,22);
  for(const tx of [-13,151]){g.fillStyle(shade).fillRect(tx,-218,55,218);g.fillStyle(wall).fillRect(tx-6,-224,55,218);g.fillStyle(roof).fillTriangle(tx-10,-224,tx+21,-270,tx+54,-224);for(let i=0;i<3;i++)g.fillStyle(wall).fillRect(tx-5+i*19,-242,12,17);}
  g.fillStyle(shade).fillRect(35,-270,93,92);g.fillStyle(wall).fillRect(29,-277,94,93);g.fillStyle(roof).fillTriangle(27,-278,76,-321,125,-278);
  for(let i=0;i<3;i++)g.fillStyle(0x282d2c).fillRoundedRect(i*35,-152,13,24,6);
  g.fillStyle(0x403a31).fillRect(75,-370,4,82);g.fillStyle(enemy?0xa64439:0x2e6687).fillTriangle(79,-368,79,-338,128,-353);
  c.add(g);c.add(this.add.text(85,-391,enemy?'DÜŞMAN KALESİ':'AKINCI KALESİ',{fontSize:'15px',fontStyle:'bold',color:'#fff0cf',stroke:'#2a241d',strokeThickness:4}).setOrigin(.5));
  const bar=this.add.graphics();this.paintBar(bar,1,enemy);c.add(bar);if(enemy)this.enemyBar=bar;else this.playerBar=bar;return c;
 }
 paintBar(g,r,enemy){g.clear();g.fillStyle(0x241f1a).fillRoundedRect(0,0,204,15,5);g.fillStyle(enemy?0xb54c40:0x77a95d).fillRoundedRect(3,3,198*Math.max(0,r),9,3);g.lineStyle(1,0xd5bd89).strokeRoundedRect(0,0,204,15,5);}
 hud(){
  const panel=(x,y,w,h)=>{const p=this.add.graphics().setDepth(110);p.fillStyle(0x172027,.94).fillRoundedRect(x,y,w,h,12);p.lineStyle(2,0xb99758,.9).strokeRoundedRect(x,y,w,h,12);};
  panel(18,82,278,82);panel(984,82,278,82);
  this.goldText=this.add.text(36,95,'✦ 210 ALTIN',{fontSize:`${TYPE_SCALE.section}px`,fontStyle:'bold',color:'#f8d98f'}).setDepth(112);
  this.foodText=this.add.text(37,126,'ERZAK 110',{fontSize:'17px',color:'#e0e8d4'}).setDepth(112);
  this.waveText=this.add.text(1130,98,'SEFER 1',{fontSize:'21px',fontStyle:'bold',color:'#f5dda0'}).setOrigin(.5).setDepth(112);
  this.enemyHint=this.add.text(1130,128,'Düşman keşifte',{fontSize:'15px',color:'#f0d2c5'}).setOrigin(.5).setDepth(112);
  this.ageText=this.add.text(640,88,'ÇAĞ I • SINIR BEYLİĞİ',{fontSize:'16px',fontStyle:'bold',color:'#fff0ce'}).setOrigin(.5).setDepth(112);
  this.toast=this.add.text(640,585,'',{fontSize:'19px',fontStyle:'bold',color:'#fff4d8',stroke:'#30271e',strokeThickness:5}).setOrigin(.5).setDepth(130);
 }
 button(x,w,label,cost,fn){
  const c=this.add.container(x,632).setDepth(120),g=this.add.graphics();
  g.fillStyle(0x202c31,.98).fillRoundedRect(0,0,w,62,9);g.lineStyle(2,0xb18c52).strokeRoundedRect(0,0,w,62,9);g.fillStyle(0x35463e,.7).fillRoundedRect(4,4,w-8,25,6);
  const t=this.add.text(w/2,17,label,{fontSize:'17px',fontStyle:'bold',color:'#fff0ce'}).setOrigin(.5),s=this.add.text(w/2,43,cost,{fontSize:'14px',color:'#e0e6dc'}).setOrigin(.5);
  const hit=this.add.rectangle(w/2,31,w,62,0xffffff,0).setInteractive({useHandCursor:true}).on('pointerdown',fn);c.add([g,t,s,hit]);
 }
 controls(){
  this.button(18,142,'KILIÇLI','42 altın',()=>this.recruit('sword'));
  this.button(170,142,'OKÇU','58 altın',()=>this.recruit('bow'));
  this.button(322,142,'SÜVARİ','92 altın',()=>this.recruit('horse'));
  this.button(816,136,'KIŞLA','125 altın',()=>this.build('barracks'));
  this.button(962,136,'KULE','110 altın',()=>this.build('tower'));
  this.button(1108,154,'ÇAĞ ATLA','280 altın',()=>this.advanceAge());
  this.add.text(402,611,'BİRLİK YETİŞTİR',{fontSize:'12px',fontStyle:'bold',color:'#f5dfb0',letterSpacing:2}).setOrigin(.5).setDepth(120);
  this.add.text(1038,611,'İNŞAAT & GELİŞİM',{fontSize:'12px',fontStyle:'bold',color:'#f5dfb0',letterSpacing:2}).setOrigin(.5).setDepth(120);
  this.add.text(1236,24,'Ⅱ',{fontSize:'26px',fontStyle:'bold',color:'#f6e4bd',backgroundColor:'#202b31',padding:{x:11,y:4}}).setOrigin(1,0).setDepth(140).setInteractive({useHandCursor:true}).on('pointerdown',()=>this.pause());
 }
 makeBuilding(type,x){
  const c=this.add.container(x,FLOOR-3).setDepth(9),g=this.add.graphics();
  if(type==='barracks'){
   g.fillStyle(0x4c3d30).fillRect(-42,-63,84,62);g.fillStyle(0x7b6246).fillRect(-38,-60,76,55);g.fillStyle(0x3c332c).fillTriangle(-48,-59,0,-108,48,-59);g.fillStyle(0x98704a).fillTriangle(-39,-60,0,-99,39,-60);
   g.fillStyle(0x352d26).fillRect(-12,-39,24,34);g.fillStyle(0xc2a66d).fillRect(-4,-37,8,31);g.fillStyle(0x9b4438).fillRect(-32,-51,13,12);
  }else{
   g.fillStyle(0x4d4d48).fillRect(-21,-87,42,85);g.fillStyle(0x96958a).fillRect(-17,-82,34,78);g.fillStyle(0x5b5147).fillTriangle(-26,-84,0,-119,26,-84);g.fillStyle(0x8b5a42).fillRect(-5,-63,10,18);g.fillStyle(0x383b36).fillRect(-24,-91,48,8);
  }
  c.add(g);c.add(this.add.text(0,-125,type==='barracks'?'KIŞLA':'OKÇU KULESİ',{fontSize:'12px',fontStyle:'bold',color:'#fff3d5',stroke:'#31271d',strokeThickness:3}).setOrigin(.5));
  this.buildings.push({type,x,cool:0});
 }
 recruit(type,enemy=false){
  if(this.ended)return;const spec=TYPES[type];
  if(!enemy&&(this.gold<spec.cost||this.food<spec.food)){this.say('Altın veya erzak kifayet etmiyor.');return;}
  const team=enemy?this.enemies:this.friends;
  if(team.length>=(enemy?MAX_ENEMIES:MAX_FRIENDS)){if(!enemy)this.say('Birlik safları dolu. Önce mevcut askerlerin ilerlesin.');return;}
  if(!enemy){this.gold-=spec.cost;this.food-=spec.food;this.refresh();}
  const lane=team.length%LANES.length,rank=Math.floor(team.length/LANES.length);
  const spawn=enemy?1035+lane*15+rank*46:185-lane*15-rank*46;
  const u=this.soldier(spawn,type,enemy,enemy?-1:1,lane);team.push(u);
 }
 soldier(x,type,enemy,dir,lane=2){
  const s=TYPES[type],c=this.add.container(x,FLOOR-8+LANES[lane]).setDepth(30+Math.random()*2),cloth=enemy?0x8f4038:(type==='bow'?0x426d85:type==='horse'?0x7b663c:0x3f6b50),skin=0xd9ae86,legs=[];
  const shadow=this.add.ellipse(0,3,type==='horse'?60:34,10,0x172019,.38),body=this.add.container(0,0);
  if(type==='horse'){
   const horse=this.add.graphics();horse.fillStyle(0x644b36).fillEllipse(-3,-24,55,31);horse.fillStyle(0x75563c).fillEllipse(23,-37,24,24);horse.fillStyle(0x30271f).fillTriangle(27,-49,39,-54,35,-39);horse.fillStyle(0x4a3729).fillTriangle(-27,-28,-43,-40,-33,-17);body.add(horse);
   for(const lx of [-21,-7,13,25]){const leg=this.add.rectangle(lx,-9,6,23,0x44342a);legs.push(leg);body.add(leg);}
   const rider=this.add.graphics();rider.fillStyle(cloth).fillRoundedRect(-9,-69,19,30,5);rider.fillStyle(skin).fillCircle(0,-78,8);rider.fillStyle(0xb69c68).fillRoundedRect(-10,-87,20,8,3);rider.fillStyle(enemy?0x6f302b:0x2f6548).fillTriangle(0,-99,6,-86,-6,-86);rider.lineStyle(4,0xb8b9ad).lineBetween(7,-65,23,-88);body.add(rider);
  }else{
   for(const lx of [-7,6]){const leg=this.add.rectangle(lx,-11,7,24,0x332f2a);legs.push(leg);body.add(leg);}
   const art=this.add.graphics();art.fillStyle(cloth).fillRoundedRect(-12,-55,24,31,5);art.fillStyle(enemy?0x5c2926:0x927443).fillRect(-12,-29,24,5);art.fillStyle(skin).fillCircle(0,-64,8);art.fillStyle(enemy?0x4c413b:0xb6a16e).fillRoundedRect(-11,-74,22,9,4);art.fillStyle(enemy?0x78352e:0x2f6b4c).fillTriangle(0,-86,6,-73,-6,-73);
   art.fillStyle(0x5d4731).fillRect(-16,-54,5,24);art.fillStyle(0x9d7c4d).fillRoundedRect(-19,-47,8,15,3);
   if(type==='bow'){art.lineStyle(3,0x65442e).strokeCircle(16,-51,13);art.lineStyle(2,0xe0c58a).lineBetween(16,-64,16,-38);art.lineStyle(2,0x6e4c30).lineBetween(10,-61,22,-41);}
   else{art.lineStyle(4,0xb8b9ad).lineBetween(11,-53,25,-75);art.lineStyle(3,0x6b4b2d).lineBetween(9,-51,15,-43);}
   body.add(art);
  }
  c.add([shadow,body]);c.setSize(type==='horse'?70:42,100);
  const scale=enemy?1+(this.campaignLevel-1)*.018:1, hp=enemy?s.hp*scale:s.hp*(1+this.upgrades.armor*.12), damage=enemy?s.damage*scale:s.damage*(1+this.upgrades.attack*.12);
  c.meta={type,enemy,dir,lane,laneY:LANES[lane],hp,max:hp,damage,speed:s.speed,range:s.range,cool:Phaser.Math.FloatBetween(.1,.8),body,legs,dead:false};
  this.tweens.add({targets:body,y:-1,duration:620,ease:'Sine.easeInOut',yoyo:true,repeat:-1});
  c.meta.walk=legs.map((leg,i)=>this.tweens.add({targets:leg,angle:i%2?24:-24,duration:190,ease:'Sine.easeInOut',yoyo:true,repeat:-1,paused:true}));
  return c;
 }
 build(type){
  const cost=type==='tower'?110:125;if(this.gold<cost){this.say('İnşaat için altın yetersiz.');return;}
  if(this.buildings.filter(b=>b.type===type).length>=3){this.say('Bu yapıdan üç adet kurabilirsin.');return;}
  this.gold-=cost;const x=type==='tower'?365+this.buildings.filter(b=>b.type==='tower').length*75:330+this.buildings.filter(b=>b.type==='barracks').length*76;this.makeBuilding(type,x);this.refresh();this.say('Yeni yapı tamamlandı.');
 }
 advanceAge(){
  if(this.age>=3){this.say('Üçüncü çağın ötesine geçilemez.');return;}if(this.gold<280){this.say('Çağ atlamak için 280 altın gerekli.');return;}
  this.gold-=280;this.age++;Object.values(TYPES).forEach(t=>{t.hp+=this.age===2?10:15;t.damage+=this.age===2?3:4;});
  this.ageText.setText(this.age===2?'ÇAĞ II • UÇ BEYLİĞİ':'ÇAĞ III • GÜÇLÜ DEVLET');this.refresh();this.say('Yeni çağ başladı! Ordun güçlendi.');
 }
 saveProgress(){
  try{
   const data={gold:this.gold,food:this.food,wave:this.wave,age:this.age,kills:this.kills,playerHp:this.playerHp,enemyHp:this.enemyHp,enemyClock:this.enemyClock,campaignLevel:this.campaignLevel,unlockedLevel:this.unlockedLevel,fetihAkcesi:this.fetihAkcesi,completedLevels:this.completedLevels,upgrades:this.upgrades,playerMaxHp:this.playerMaxHp,enemyMaxHp:this.enemyMaxHp,buildings:this.buildings.map(b=>({type:b.type,x:b.x})),friends:this.friends.filter(u=>u.active&&!u.meta.dead).map(u=>({x:u.x,type:u.meta.type,hp:u.meta.hp,lane:u.meta.lane})),enemies:this.enemies.filter(u=>u.active&&!u.meta.dead).map(u=>({x:u.x,type:u.meta.type,hp:u.meta.hp,lane:u.meta.lane}))};
   localStorage.setItem('akinci-birligi-save-v2',JSON.stringify(data));
  }catch(e){}
 }
 restoreProgress(){
  try{
   const raw=localStorage.getItem('akinci-birligi-save-v2')||localStorage.getItem('akinci-birligi-save-v1');if(!raw)return;
   const d=JSON.parse(raw);if(!d||typeof d.gold!=='number')return;
   this.gold=d.gold;this.food=d.food??110;this.wave=d.wave??1;this.age=d.age??1;this.kills=d.kills??0;this.playerHp=d.playerHp??1500;this.enemyHp=d.enemyHp??1500;this.enemyClock=d.enemyClock??0;
   this.campaignLevel=d.campaignLevel??1;this.unlockedLevel=d.unlockedLevel??1;this.fetihAkcesi=d.fetihAkcesi??0;this.completedLevels=Array.isArray(d.completedLevels)?d.completedLevels:[];this.upgrades={attack:0,armor:0,income:0,fortress:0,...(d.upgrades||{})};this.playerMaxHp=d.playerMaxHp??1500;this.enemyMaxHp=d.enemyMaxHp??1500;
   const bonusHp=this.age===2?10:this.age>=3?25:0,bonusDamage=this.age===2?3:this.age>=3?7:0;
   Object.values(TYPES).forEach(t=>{t.hp=({sword:120,bow:78,horse:175}[Object.keys(TYPES).find(k=>TYPES[k]===t)])+bonusHp;t.damage=({sword:19,bow:15,horse:29}[Object.keys(TYPES).find(k=>TYPES[k]===t)])+bonusDamage;});
   this.buildings.forEach(b=>b.c.destroy());this.buildings=[];
   (d.buildings||[{type:'barracks',x:258}]).forEach(b=>this.makeBuilding(b.type,b.x));
   (d.friends||[]).forEach(v=>{const u=this.soldier(v.x,v.type,false,1,v.lane??2);u.meta.hp=v.hp??u.meta.hp;this.friends.push(u);});
   (d.enemies||[]).forEach(v=>{const u=this.soldier(v.x,v.type,true,-1,v.lane??2);u.meta.hp=v.hp??u.meta.hp;this.enemies.push(u);});
   this.waveText.setText('SEFER '+this.wave);this.ageText.setText(this.age===1?'ÇAĞ I • SINIR BEYLİĞİ':this.age===2?'ÇAĞ II • UÇ BEYLİĞİ':'ÇAĞ III • GÜÇLÜ DEVLET');
   this.refresh();this.paintBar(this.playerBar,this.playerHp/this.playerMaxHp,false);this.paintBar(this.enemyBar,this.enemyHp/this.enemyMaxHp,true);
   this.say('Önceki seferin kaydı yüklendi.');
  }catch(e){}
 }
 setBattlePaused(value){
  this.paused=!!value;
  if(this.time){this.time.paused=this.paused;this.time.timeScale=1;}
  if(this.tweens){this.tweens.paused=this.paused;this.tweens.timeScale=1;}
 }
 economy(){if(this.ended||this.paused)return;this.gold+=12+this.upgrades.income*3+this.buildings.filter(b=>b.type==='barracks').length*3;this.food=Math.min(250,this.food+4+this.buildings.filter(b=>b.type==='barracks').length);this.refresh();}
 enemyAI(){
  if(this.ended||this.paused||this.enemies.length>=MAX_ENEMIES-2)return;
  const kinds=this.wave<2?['sword']:this.wave<4?['sword','bow']:['sword','bow','horse'],count=this.wave<4?1:this.wave<8?2:3;
  for(let i=0;i<count;i++)this.recruit(Phaser.Utils.Array.GetRandom(kinds),true);
  this.wave++;this.waveText.setText('SEFER '+this.wave);this.enemyHint.setText('Düşman hücum ediyor');this.time.delayedCall(2400,()=>this.enemyHint?.setText('Yeni dalga hazırlanıyor'));
 }
 update(time,delta){
  if(this.paused||this.ended)return;const dt=Math.min(delta/1000,.04);this.elapsed+=dt;
  this.enemyClock+=dt;if(this.enemyClock>=7&&this.enemies.length<MAX_ENEMIES-2){this.enemyClock=0;this.enemyAI();}
  this.fight(this.friends,this.enemies,true,dt);this.fight(this.enemies,this.friends,false,dt);this.towerFire(dt);
  this.friends=this.friends.filter(u=>u.active);this.enemies=this.enemies.filter(u=>u.active);
  if(this.enemyHp<=0)this.finish(true);else if(this.playerHp<=0)this.finish(false);
 }
 fight(side,opponents,friendly,dt){
  for(const u of side){if(!u.active||u.meta.dead)continue;const m=u.meta,target=opponents.filter(v=>v.active&&!v.meta.dead).sort((a,b)=>(Math.abs(a.x-u.x)+Math.abs(a.meta.lane-m.lane)*95)-(Math.abs(b.x-u.x)+Math.abs(b.meta.lane-m.lane)*95))[0],base=friendly?1080:180,dist=target?Math.abs(target.x-u.x):Math.abs(base-u.x);
   m.cool=Math.max(0,m.cool-dt);
   if(target&&dist<=m.range+Math.abs(target.meta.lane-m.lane)*16){m.walk.forEach(t=>t.pause());if(m.cool<=0){m.cool=TYPES[m.type].rate;this.strike(u,target,m);}}
   else if(!target&&dist<30){m.walk.forEach(t=>t.pause());if(m.cool<=0){m.cool=1.1;if(friendly){this.enemyHp-=m.damage*2.1;this.paintBar(this.enemyBar,this.enemyHp/this.enemyMaxHp,true);}else{this.playerHp-=m.damage*2.1;this.paintBar(this.playerBar,this.playerHp/this.playerMaxHp,false);}}}
   else{const blocker=side.some(v=>v!==u&&v.active&&!v.meta.dead&&v.meta.lane===m.lane&&Math.abs(v.x-u.x)<(m.type==='horse'?58:42)&&((v.x-u.x)*m.dir)>0);if(blocker){m.walk.forEach(t=>t.pause());}else{m.walk.forEach(t=>t.resume());u.x+=m.dir*m.speed*dt;}u.y=FLOOR-8+m.laneY+Math.sin(this.elapsed*8+u.x*.04)*1.2;}
  }
 }
 strike(attacker,target,m){
  const x1=attacker.x+m.dir*16,y1=FLOOR-64,x2=target.x,y2=FLOOR-58;
  if(m.type==='bow'){const arrow=this.add.rectangle(x1,y1,18,3,0xe5d4a5).setRotation(Phaser.Math.Angle.Between(x1,y1,x2,y2)).setDepth(50);this.tweens.add({targets:arrow,x:x2,y:y2,duration:240,onComplete:()=>{arrow.destroy();this.damage(target,m.damage);this.impact(x2,y2);}});}
  else{const slash=this.add.arc((x1+x2)/2,y1,23,200,335,false,0xffd17b,.85).setStrokeStyle(4,0xf3d18a).setDepth(52);this.tweens.add({targets:slash,alpha:0,scale:1.5,duration:190,onComplete:()=>slash.destroy()});this.damage(target,m.damage*(m.type==='horse'?1.25:1));this.impact(x2,y2);}
 }
 damage(target,n){
  if(!target.active||target.meta.dead)return;const m=target.meta;m.hp-=n;if(m.hp<=0){m.dead=true;this.kills++;this.tweens.killTweensOf(m.body);m.walk.forEach(t=>t.stop());this.tweens.add({targets:target,alpha:0,angle:m.dir*80,y:target.y+8,duration:330,onComplete:()=>target.destroy()});if(!m.enemy){this.gold+=5;this.refresh();}}
 }
 impact(x,y){const fx=this.add.circle(x,y,5,0xffd27c,.9).setDepth(60);this.tweens.add({targets:fx,scale:2.5,alpha:0,duration:240,onComplete:()=>fx.destroy()});}
 towerFire(dt){
  for(const b of this.buildings.filter(v=>v.type==='tower')){b.cool-=dt;if(b.cool<=0){const t=this.enemies.filter(u=>u.active&&Math.abs(u.x-b.x)<260).sort((a,c)=>Math.abs(a.x-b.x)-Math.abs(c.x-b.x))[0];if(t){b.cool=1.8;const arrow=this.add.rectangle(b.x,FLOOR-95,17,3,0xe5d4a5).setDepth(50);this.tweens.add({targets:arrow,x:t.x,y:FLOOR-60,duration:260,onComplete:()=>{arrow.destroy();this.damage(t,17);this.impact(t.x,FLOOR-58);}});}}}
 }
 refresh(){this.goldText.setText('✦ '+this.gold+' ALTIN');this.foodText.setText('ERZAK '+this.food);}
 say(msg){this.toast.setText(msg).setAlpha(1);this.tweens.killTweensOf(this.toast);this.tweens.add({targets:this.toast,alpha:0,delay:1800,duration:450});}
 pause(){if(this.ended)return;if(!this.paused){this.setBattlePaused(true);this.showPauseMenu();}else this.closePauseMenu();}
 startNewCampaign(){
  try{localStorage.removeItem('akinci-birligi-save-v1');localStorage.removeItem('akinci-birligi-save-v2');}catch(e){}
  this.scene.restart({fresh:true});
 }
 finish(win){
  if(this.ended)return;this.ended=true;this.setBattlePaused(true);let reward=0;
  if(win&&!this.completedLevels.includes(this.campaignLevel)){reward=25+this.campaignLevel*2;this.fetihAkcesi+=reward;this.completedLevels.push(this.campaignLevel);this.unlockedLevel=Math.min(100,Math.max(this.unlockedLevel,this.campaignLevel+1));}
  this.saveProgress();this.add.rectangle(640,360,W,H,0x0d1419,.88).setDepth(300);
  this.add.text(640,255,win?'ZAFER! KALE FETHEDİLDİ':'KALE DÜŞTÜ',{fontSize:'43px',fontStyle:'bold',color:win?'#f1d17f':'#e28c7d',stroke:'#241c17',strokeThickness:7}).setOrigin(.5).setDepth(301);
  this.add.text(640,320,win?'Bölüm '+this.campaignLevel+' tamamlandı.':'Birliklerini yeniden düzenleyip tekrar sefere çık.',{fontSize:'20px',color:'#fff0d5'}).setOrigin(.5).setDepth(301);
  if(win)this.add.text(640,365,'+'+reward+' FETİH AKÇESİ  •  Yeni bölüm açıldı',{fontSize:'20px',fontStyle:'bold',color:'#f3d98e'}).setOrigin(.5).setDepth(301);
  this.add.text(640,405,'Düşürülen düşman: '+this.kills,{fontSize:'17px',color:'#e9d8b8'}).setOrigin(.5).setDepth(301);
  const next=win?Math.min(100,this.campaignLevel+1):this.campaignLevel;
  this.clearResultDom();
  this.createResultDomButton(640,475,310,62,win&&this.campaignLevel<100?'SONRAKİ BÖLÜM':'TEKRAR DENE',()=>{this.clearResultDom();this.launchLevel(next);});
  this.createResultDomButton(640,545,220,54,'ANA MENÜ',()=>{this.clearResultDom();this.returnToMenu();});
 }
}
new Phaser.Game({type:Phaser.AUTO,parent:'game',width:W,height:H,backgroundColor:'#28333a',scene:[AkıncıScene],scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH,expandParent:false},resolution:Math.max(2,Math.min(window.devicePixelRatio||1,3)),render:{antialias:true,pixelArt:false,roundPixels:false,clearBeforeRender:true},input:{activePointers:3}});
