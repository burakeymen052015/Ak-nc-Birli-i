import Phaser from 'phaser';
import './style.css';

const W=1280,H=720, GROUND=566;
const COLORS={ink:0x1b2026,gold:0xd7ad59,red:0x9d3b35,blue:0x426a88,green:0x68804b,stone:0x77766f};

class BattleScene extends Phaser.Scene{
 constructor(){super('battle');this.gold=180;this.food=90;this.wave=1;this.units=[];this.enemyUnits=[];this.buildings=[];this.selected='swordsman';this.lastSpawn=0;this.enemyClock=0;this.tick=0;this.playerHp=1000;this.enemyHp=1000;this.paused=false;this.gameOver=false;}
 create(){
  this.drawWorld();this.drawCastle(92,false);this.drawCastle(1095,true);this.makeHud();this.makeControls();this.makeInitialBuildings();
  this.time.addEvent({delay:1000,loop:true,callback:()=>this.economyTick()});
  this.input.keyboard.on('keydown-ONE',()=>this.recruit('swordsman'));this.input.keyboard.on('keydown-TWO',()=>this.recruit('archer'));this.input.keyboard.on('keydown-THREE',()=>this.recruit('cavalry'));this.input.keyboard.on('keydown-SPACE',()=>this.paused=!this.paused);
  this.events.on('destroy',()=>this.units.concat(this.enemyUnits).forEach(u=>u.destroy()));
 }
 drawWorld(){
  const g=this.add.graphics();
  const sky=new Phaser.Display.Color(105,145,158);g.fillGradientStyle(0x7f9eaa,0x7f9eaa,0xc5b58f,0xc5b58f,1);g.fillRect(0,0,W,GROUND);
  g.fillStyle(0x64734e).fillRect(0,GROUND,W,H-GROUND);
  g.fillStyle(0x8d805d).fillEllipse(640,GROUND+34,900,72);
  for(let i=0;i<18;i++){let x=i*78+Phaser.Math.Between(-10,20),y=GROUND-Phaser.Math.Between(28,75);g.fillStyle(i%2?0x607b60:0x718766,0.75).fillCircle(x,y,Phaser.Math.Between(15,35));}
  // distant hills and pennants
  g.fillStyle(0x566b5b,0.8);g.fillTriangle(0,GROUND,250,240,480,GROUND);g.fillTriangle(700,GROUND,930,270,1190,GROUND);
  for(let i=0;i<55;i++){let x=Phaser.Math.Between(0,W),y=Phaser.Math.Between(GROUND+8,H-8);g.fillStyle(i%2?0x4d633c:0x8c8751,.4).fillRect(x,y,Phaser.Math.Between(2,5),2);}
  this.add.rectangle(640,GROUND+2,W,5,0x3c4a34);
  this.add.text(640,25,'AKINCI BİRLİĞİ',{fontFamily:'Georgia',fontSize:'25px',fontStyle:'bold',color:'#f2d28c',stroke:'#30251a',strokeThickness:5}).setOrigin(.5);
  this.add.text(640,55,'SINIR KALESİ  •  İLK SEFER',{fontSize:'12px',fontStyle:'bold',color:'#d9d1bb',letterSpacing:3}).setOrigin(.5);
 }
 drawCastle(x,enemy){
  const c=this.add.container(x,GROUND);
  const g=this.add.graphics();const stone=enemy?0x6e5550:0x777d7b,shade=enemy?0x473b3a:0x454d50;
  // keep, curtain wall, battlements, gate
  g.fillStyle(shade).fillRoundedRect(-18,-174,210,178,5);g.fillStyle(stone).fillRect(-28,-182,190,174);
  g.fillStyle(0x4c4944).fillRect(43,-92,52,84);g.fillStyle(0x272b2b).fillRoundedRect(50,-84,38,76,18);
  for(let i=0;i<7;i++){g.fillStyle(stone).fillRect(-26+i*27,-195,18,19);}
  g.fillStyle(shade).fillRect(20,-254,105,76);g.fillStyle(stone).fillRect(28,-247,89,68);
  for(let i=0;i<4;i++)g.fillRect(23+i*28,-263,17,17);
  g.fillStyle(0x3a3630).fillTriangle(22,-247,72,-292,122,-247);
  // windows
  for(let i=0;i<3;i++){g.fillStyle(0x282c2b).fillRoundedRect(-8+i*43,-150,13,28,6);}
  g.fillStyle(enemy?0x8e3832:0x2e5d83).fillRect(75,-303,4,55);
  g.fillStyle(enemy?0xc35c46:0xe0c16b).fillTriangle(79,-303,79,-282,122,-294);
  c.add(g);
  c.add(this.add.text(72,-321,enemy?'DÜŞMAN KALESİ':'AKINCI KALESİ',{fontSize:'13px',fontStyle:'bold',color:'#fff1d1',stroke:'#29231d',strokeThickness:4}).setOrigin(.5));
  const bar=this.add.graphics();bar.fillStyle(0x241f1c).fillRoundedRect(0,0,190,12,5);bar.fillStyle(enemy?0xa7473d:0x668d54).fillRoundedRect(2,2,186,8,4);c.add(bar);
  if(enemy)this.enemyBar=bar;else this.playerBar=bar;
  return c;
 }
 makeHud(){
  const panel=(x,y,w,h)=>{let p=this.add.graphics();p.fillStyle(0x111820,.92).fillRoundedRect(x,y,w,h,12);p.lineStyle(2,0xb99758,.85).strokeRoundedRect(x,y,w,h,12);return p;};
  panel(18,76,270,76);panel(992,76,270,76);
  this.goldText=this.add.text(35,91,'ALTIN  180',{fontSize:'19px',fontStyle:'bold',color:'#f4d17c'});
  this.foodText=this.add.text(35,120,'ERZAK  90',{fontSize:'16px',color:'#c8d7b4'});
  this.waveText=this.add.text(1125,93,'SEFER  1',{fontSize:'18px',fontStyle:'bold',color:'#f2d28c'}).setOrigin(.5);
  this.enemyText=this.add.text(1125,121,'Düşman hazırlanıyor',{fontSize:'13px',color:'#e7c5b8'}).setOrigin(.5);
  this.notice=this.add.text(640,650,'',{fontSize:'16px',fontStyle:'bold',color:'#fff1cb',stroke:'#282018',strokeThickness:4}).setOrigin(.5);
 }
 makeControls(){
  const makeBtn=(x,y,w,label,sub,fn)=>{let bg=this.add.graphics();bg.fillStyle(0x202b32,.97).fillRoundedRect(x,y,w,65,9);bg.lineStyle(2,0xa98b55).strokeRoundedRect(x,y,w,65,9);let t=this.add.text(x+w/2,y+17,label,{fontSize:'16px',fontStyle:'bold',color:'#f1d9a3'}).setOrigin(.5);let s=this.add.text(x+w/2,y+42,sub,{fontSize:'11px',color:'#c0c5c0'}).setOrigin(.5);let hit=this.add.rectangle(x+w/2,y+32,w,65,0xffffff,0).setInteractive({useHandCursor:true});hit.on('pointerdown',fn);return {bg,t,s,hit};};
  this.buttons=[];
  this.buttons.push(makeBtn(18,625,144,'KILIÇLI','40 altın',()=>this.recruit('swordsman')));
  this.buttons.push(makeBtn(172,625,144,'OKÇU','55 altın',()=>this.recruit('archer')));
  this.buttons.push(makeBtn(326,625,144,'SÜVARİ','85 altın',()=>this.recruit('cavalry')));
  this.buttons.push(makeBtn(820,625,138,'KIŞLA','120 altın',()=>this.build('barracks')));
  this.buttons.push(makeBtn(968,625,138,'KULE','100 altın',()=>this.build('tower')));
  this.buttons.push(makeBtn(1116,625,146,'GELİŞTİR','150 altın',()=>this.upgrade()));
  this.add.text(640,603,'ASKER TOPLA',{fontSize:'11px',fontStyle:'bold',color:'#e3c98f',letterSpacing:2}).setOrigin(.5);
  this.add.text(1040,603,'KALE GELİŞİMİ',{fontSize:'11px',fontStyle:'bold',color:'#e3c98f',letterSpacing:2}).setOrigin(.5);
 }
 makeInitialBuildings(){this.buildings.push({type:'barracks',x:260,level:1});this.drawBuilding(260,'barracks');}
 drawBuilding(x,type){
  let c=this.add.container(x,GROUND-4),g=this.add.graphics();
  if(type==='barracks'){g.fillStyle(0x69513d).fillRect(-35,-65,70,61);g.fillStyle(0x49382d).fillTriangle(-42,-65,0,-104,42,-65);g.fillStyle(0xc2a46b).fillRect(-8,-38,16,34);g.fillStyle(0x8c4639).fillRect(-28,-53,13,13);}
  else {g.fillStyle(0x77766f).fillRect(-18,-86,36,82);g.fillStyle(0x55544f).fillTriangle(-23,-86,0,-112,23,-86);g.fillStyle(0x292e30).fillRect(-6,-62,12,15);}
  c.add(g);c.add(this.add.text(0,-116,type==='barracks'?'KIŞLA':'NÖBET KULESİ',{fontSize:'10px',fontStyle:'bold',color:'#f0d8a6'}).setOrigin(.5));return c;
 }
 recruit(type,enemy=false){
  if(this.gameOver)return;
  const costs={swordsman:40,archer:55,cavalry:85},food={swordsman:8,archer:10,cavalry:16};
  if(!enemy&&(this.gold<costs[type]||this.food<food[type])){this.toast('Yeterli kaynak yok!');return;}
  if(!enemy){this.gold-=costs[type];this.food-=food[type];}
  const x=enemy?1050:225,dir=enemy?-1:1;
  const u=this.makeUnit(x,GROUND-12,type,enemy,dir);
  (enemy?this.enemyUnits:this.units).push(u);this.updateHud();
 }
 makeUnit(x,y,type,enemy,dir){
  const c=this.add.container(x,y);const g=this.add.graphics();
  const tunic=enemy?0x873f39:(type==='archer'?0x4f7187:type==='cavalry'?0x6f653f:0x41634e),skin=0xd7aa7e,metal=0x9ca8a5;
  // shadow
  g.fillStyle(0x1b211b,.35).fillEllipse(0,5,30,9);
  // legs
  g.fillStyle(0x302d29).fillRect(-8,-18,6,17);g.fillRect(3,-18,6,17);
  // body and belt
  g.fillStyle(tunic).fillRoundedRect(-12,-43,24,28,5);g.fillStyle(0x40352a).fillRect(-12,-23,24,4);
  // head, helmet, plume
  g.fillStyle(skin).fillCircle(0,-51,8);g.fillStyle(enemy?0x4c4541:0xb5a16f).fillRoundedRect(-10,-61,20,8,4);g.fillStyle(enemy?0x77362e:0x2e684f).fillTriangle(0,-73,5,-60,-5,-60);
  // shield/spear/sword
  if(type==='archer'){g.lineStyle(3,0x70492d).strokeCircle(dir*15,-42,12);g.lineStyle(2,0xd1b37a).lineBetween(dir*15,-54,dir*15,-30);g.lineStyle(2,0xddd0a9).lineBetween(dir*15,-53,dir*15,-31);}
  else {g.fillStyle(0x9a794a).fillRoundedRect(dir*8,-42,9,17,3);g.lineStyle(3,metal).lineBetween(dir*12,-48,dir*24,-64);g.lineStyle(2,0x765532).lineBetween(dir*12,-48,dir*12,-37);}
  c.add(g);
  const hpbg=this.add.rectangle(0,-82,30,4,0x30241e);const hp=this.add.rectangle(-15,-82,30,3,enemy?0xc45b50:0x80b96b).setOrigin(0,0.5);c.add([hpbg,hp]);
  c.setSize(34,78);c.setData({type,enemy,dir,hp: type==='cavalry'?145:type==='swordsman'?110:75,max:type==='cavalry'?145:type==='swordsman'?110:75,attack: type==='cavalry'?23:type==='swordsman'?17:12,speed:type==='cavalry'?58:type==='archer'?31:38,cool:0,bar:hp,dead:false});
  return c;
 }
 build(type){if(this.gold< (type==='tower'?100:120)){this.toast('Altın yetersiz.');return;}if(this.buildings.filter(b=>b.type===type).length>=3){this.toast('Bu yapıdan en fazla üç tane kurabilirsin.');return;}this.gold-=type==='tower'?100:120;let x=type==='tower'?360+this.buildings.length*42:320+this.buildings.length*46;this.buildings.push({type,x,level:1});this.drawBuilding(x,type);this.updateHud();this.toast('Yapı tamamlandı.');}
 upgrade(){if(this.gold<150){this.toast('Geliştirme için 150 altın gerekli.');return;}this.gold-=150;this.playerHp=Math.min(1400,this.playerHp+150);this.units.forEach(u=>{u.setData('max',u.getData('max')+10);u.setData('hp',Math.min(u.getData('hp')+10,u.getData('max')))});this.toast('Birlikler ve kale güçlendirildi.');this.updateHud();}
 economyTick(){if(this.gameOver)return;this.gold+=12+this.buildings.filter(b=>b.type==='barracks').length*2;this.food=Math.min(200,this.food+5);this.updateHud();this.enemyClock++;if(this.enemyClock>=7){this.enemyClock=0;let types=['swordsman','archer','swordsman','cavalry'];this.recruit(types[(this.wave+this.enemyUnits.length)%types.length],true);if(this.wave<8)this.wave++;this.waveText.setText('SEFER  '+this.wave);}}
 updateHud(){this.goldText.setText('ALTIN  '+this.gold);this.foodText.setText('ERZAK  '+this.food);}
 toast(msg){this.notice.setText(msg);this.tweens.add({targets:this.notice,alpha:0,duration:1700,onComplete:()=>this.notice.setAlpha(1).setText('')});}
 update(time,delta){
  if(this.paused||this.gameOver)return;let dt=Math.min(delta/1000,.05);this.tick+=dt;
  this.stepSide(this.units,this.enemyUnits,true,dt);this.stepSide(this.enemyUnits,this.units,false,dt);
  this.units=this.units.filter(u=>u.active);this.enemyUnits=this.enemyUnits.filter(u=>u.active);
 }
 stepSide(side,foes,friendly,dt){
  for(const u of side){if(!u.active)continue;let d=u.data;let target=foes.filter(f=>f.active).sort((a,b)=>Math.abs(a.x-u.x)-Math.abs(b.x-u.x))[0];let baseX=friendly?1100:160;let dist=target?Math.abs(target.x-u.x):Math.abs(baseX-u.x);d.cool=Math.max(0,d.cool-dt);
   if(target&&dist<=(d.type==='archer'?175:35)){if(d.cool<=0){d.cool=d.type==='archer'?1.35:0.85;let dmg=d.attack*(d.type==='cavalry'?1.25:1);target.setData('hp',target.getData('hp')-dmg);target.data.bar.width=Math.max(0,30*target.data.hp/target.data.max);this.hitFx((u.x+target.x)/2,GROUND-55,dmg);if(target.data.hp<=0){this.tweens.add({targets:target,alpha:0,angle:90,duration:280,onComplete:()=>target.destroy()});if(friendly)this.gold+=8;}}}
   else if(!target&&dist<24){if(d.cool<=0){d.cool=1.2;if(friendly){this.enemyHp-=d.attack*2;this.enemyBar.clear();this.enemyBar.fillStyle(0x241f1c).fillRoundedRect(0,0,190,12,5);this.enemyBar.fillStyle(0xa7473d).fillRoundedRect(2,2,186*Math.max(0,this.enemyHp/1000),8,4);}else{this.playerHp-=d.attack*2;this.playerBar.clear();this.playerBar.fillStyle(0x241f1c).fillRoundedRect(0,0,190,12,5);this.playerBar.fillStyle(0x668d54).fillRoundedRect(2,2,186*Math.max(0,this.playerHp/1000),8,4);}}}
   else {u.x+=d.dir*d.speed*dt;u.y=GROUND-12+Math.sin(this.tick*7+u.x*.05)*1.5;}
  }
  if(this.enemyHp<=0)this.finish(true);if(this.playerHp<=0)this.finish(false);
 }
 hitFx(x,y,dmg){let t=this.add.text(x,y,'✦',{fontSize:'19px',color:'#f4d27e',stroke:'#38251a',strokeThickness:3}).setOrigin(.5);this.tweens.add({targets:t,y:y-24,alpha:0,duration:300,onComplete:()=>t.destroy()});}
 finish(win){if(this.gameOver)return;this.gameOver=true;let shade=this.add.rectangle(640,360,W,H,0x0c1116,.82);let title=this.add.text(640,300,win?'ZAFER! KALE FETHEDİLDİ':'KALE DÜŞTÜ',{fontSize:'42px',fontStyle:'bold',color:win?'#f4d27e':'#e28c7e',stroke:'#201a16',strokeThickness:7}).setOrigin(.5);let sub=this.add.text(640,365,win?'Sınır boylarında yeni bir sefer seni bekliyor.':'Birliklerini yeniden düzenleyip tekrar dene.',{fontSize:'19px',color:'#eee2c8'}).setOrigin(.5);let b=this.add.text(640,430,'YENİDEN BAŞLA',{fontSize:'20px',fontStyle:'bold',color:'#fff0c8',backgroundColor:'#465b43',padding:{x:22,y:12}}).setOrigin(.5).setInteractive({useHandCursor:true});b.on('pointerdown',()=>this.scene.restart());}
}
new Phaser.Game({type:Phaser.AUTO,parent:'game',width:W,height:H,backgroundColor:'#28333a',scene:[BattleScene],scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},render:{antialias:true,pixelArt:false},input:{activePointers:3}});
