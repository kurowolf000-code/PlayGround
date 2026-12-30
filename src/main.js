import * as THREE from 'three';

const game=document.querySelector('#game');
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x9b9b83); scene.fog=new THREE.FogExp2(0x929985,.012);
const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.1,500);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.9;game.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xbfc6a9,0x3a392d,1.8));const sun=new THREE.DirectionalLight(0xffe7b0,3.2);sun.position.set(-25,35,15);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=sun.shadow.camera.bottom=-35;sun.shadow.camera.right=sun.shadow.camera.top=35;scene.add(sun);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(180,180),new THREE.MeshStandardMaterial({color:0x777963,roughness:.95}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
function mat(c,rough=.75){return new THREE.MeshStandardMaterial({color:c,roughness})}
// ancient road and stone torii
for(let i=-70;i<=70;i+=8){const p=new THREE.Mesh(new THREE.BoxGeometry(7,.12,5),mat(i%16?0x777865:0x898977));p.position.set((i%3)*2,-.02,i);p.receiveShadow=true;scene.add(p)}
function torii(z){const g=new THREE.Group();const wood=mat(0x3b1d14,.7);for(const x of [-9,9]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.7,.9,13,10),wood);p.position.set(x,6.5,0);p.castShadow=true;g.add(p)}for(const y of [10.8,12.7]){const b=new THREE.Mesh(new THREE.BoxGeometry(23,.8,.9),wood);b.position.set(0,y,0);b.castShadow=true;g.add(b)}g.position.z=z;scene.add(g)}torii(-24);torii(38);
// temple / shrine buildings
for(const side of [-1,1]){for(let z=-55;z<70;z+=30){const b=new THREE.Mesh(new THREE.BoxGeometry(14,7,20),mat(0x4b4a3d));b.position.set(side*24,3.5,z);b.castShadow=true;b.receiveShadow=true;scene.add(b);const roof=new THREE.Mesh(new THREE.ConeGeometry(15,5,4),mat(0x241c17));roof.position.set(side*24,9,z);roof.rotation.y=Math.PI/4;roof.scale.z=.75;roof.castShadow=true;scene.add(roof)}}
// mountains silhouettes
for(let i=0;i<18;i++){const x=(i-9)*12;const m=new THREE.Mesh(new THREE.ConeGeometry(10+((i*7)%8),18+((i*5)%10),5),mat(0x4c5a4b));m.position.set(x,8,-70-(i%3)*6);m.rotation.y=i*.7;scene.add(m)}
// trees
function tree(x,z,s=1){const g=new THREE.Group();const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.35,.7,5*s,7),mat(0x37291e));trunk.position.y=2.5*s;trunk.castShadow=true;g.add(trunk);for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.IcosahedronGeometry((2.2-i*.12)*s,1),mat(i%2?0x59624a:0x697158));c.position.set((i-2)*.8*s,5.5*s+i*.3*s,(i%2)*.8);c.castShadow=true;g.add(c)}g.position.set(x,0,z);scene.add(g)}for(let i=0;i<14;i++){tree(-38-(i%4)*5,-58+i*10,1+(i%3)*.15);tree(38+(i%4)*5,-55+i*9,1+(i%3)*.15)}
// particles / fireflies
const ptsGeo=new THREE.BufferGeometry();const ppos=[];for(let i=0;i<220;i++)ppos.push((Math.random()-.5)*100,1+Math.random()*14,(Math.random()-.5)*100);ptsGeo.setAttribute('position',new THREE.Float32BufferAttribute(ppos,3));const dust=new THREE.Points(ptsGeo,new THREE.PointsMaterial({color:0xe9d8a0,size:.07,transparent:true,opacity:.55}));scene.add(dust);
// characters
function limb(parent,w,h,d,x,y,z,material){const m=new THREE.Mesh(new THREE.CapsuleGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m}
const player=new THREE.Group();scene.add(player);const body=limb(player,.65,1.9,.65,0,2.8,0,mat(0x171916));const head=new THREE.Mesh(new THREE.SphereGeometry(.55,16,12),mat(0x9b8068));head.position.set(0,4.6,0);head.castShadow=true;player.add(head);const helm=new THREE.Mesh(new THREE.ConeGeometry(.7,.9,8),mat(0x171a17));helm.position.set(0,5.05,0);player.add(helm);
// shoulder plates and arms
for(const x of [-.75,.75]){const s=new THREE.Mesh(new THREE.SphereGeometry(.48,12,8),mat(0x32362e));s.position.set(x,3.8,0);s.scale.set(1,.55,.75);player.add(s)}const katana=new THREE.Mesh(new THREE.BoxGeometry(.09,3.1,.06),mat(0xdad9ca,.25));katana.position.set(.85,2.2,.65);katana.rotation.z=-.25;katana.castShadow=true;player.add(katana);const swordGuard=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,.12,10),mat(0x8d7a53));swordGuard.position.set(.85,.65,.65);swordGuard.rotation.x=Math.PI/2;player.add(swordGuard);
// cape with physically animated vertices
const capeGeo=new THREE.PlaneGeometry(2.6,3.1,10,12);capeGeo.translate(0,-1.55,.3);const cape=new THREE.Mesh(capeGeo,mat(0x5e1714,.9));cape.position.set(0,4.15,-.38);cape.castShadow=true;player.add(cape);
const capeBase=capeGeo.attributes.position.array.slice();
// boss
const boss=new THREE.Group();scene.add(boss);const bossBody=limb(boss,.95,2.8,.95,0,3.4,0,mat(0x25231e));const bossHead=new THREE.Mesh(new THREE.SphereGeometry(.72,16,12),mat(0x887664));bossHead.position.set(0,5.45,0);bossHead.castShadow=true;boss.add(bossHead);const horns=new THREE.Mesh(new THREE.TorusGeometry(.7,.09,6,16,Math.PI),mat(0x171713));horns.position.set(0,5.75,-.05);horns.rotation.z=Math.PI/2;boss.add(horns);const armor=new THREE.Mesh(new THREE.BoxGeometry(2.4,1.7,1.4),mat(0x3d3a30));armor.position.set(0,3.7,0);armor.castShadow=true;boss.add(armor);
const spear=new THREE.Group();const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.07,.09,7,8),mat(0x6d4930));shaft.rotation.z=Math.PI/2;shaft.position.x=2.1;spear.add(shaft);const tip=new THREE.Mesh(new THREE.ConeGeometry(.35,1.8,5),mat(0xbab7a4,.25));tip.rotation.z=-Math.PI/2;tip.position.x=5.8;spear.add(tip);spear.position.set(0,3.2,.2);boss.add(spear);
player.position.set(0,0,12);boss.position.set(0,0,-8);
const keys={};let touchMove={x:0,y:0};let health=100,bossHealth=100,conc=50,vy=0,grounded=true,dashing=false,dashTime=0,attackState=-1,attackTime=0,block=false,parryTime=0,bossAttack=-1,bossAttackTime=0,bossHit=false;
addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyE')startAttack();if(e.code==='ShiftLeft'||e.code==='ShiftRight')tapDash();if(e.code==='Space')jump();if(e.code==='KeyQ')setBlock(true)});addEventListener('keyup',e=>{keys[e.code]=false;if(e.code==='KeyQ')setBlock(false)});
function jump(){if(grounded){vy=7.2;grounded=false}}
function tapDash(){if(!dashing){dashing=true;dashTime=.22;conc=Math.max(0,conc-8)}}
function startAttack(){if(attackState>=0)return;attackState=(attackState+1)%3;attackTime=0}
function setBlock(v){if(v&&!block){parryTime=.28}block=v}
const padState={};function pollPad(){const pads=navigator.getGamepads?.()||[];const p=pads[0];if(!p)return;touchMove.x=Math.abs(p.axes[0])>.15?p.axes[0]:0;touchMove.y=Math.abs(p.axes[1])>.15?p.axes[1]:0;if(p.buttons[0]?.pressed&&!padState.a){jump();padState.a=true}else if(!p.buttons[0]?.pressed)padState.a=false;if(p.buttons[2]?.pressed&&!padState.x){startAttack();padState.x=true}else if(!p.buttons[2]?.pressed)padState.x=false;if(p.buttons[1]?.pressed&&!padState.b){tapDash();padState.b=true}else if(!p.buttons[1]?.pressed)padState.b=false;if(p.buttons[4]?.pressed||p.buttons[5]?.pressed)setBlock(true);else setBlock(false)}
// touch controls
const stick=document.querySelector('#stick'),knob=document.querySelector('#stickKnob');let stickId=null;stick.addEventListener('pointerdown',e=>{stickId=e.pointerId;stick.setPointerCapture(e.pointerId);updateStick(e)});stick.addEventListener('pointermove',e=>{if(e.pointerId===stickId)updateStick(e)});stick.addEventListener('pointerup',()=>{stickId=null;touchMove={x:0,y:0};knob.style.transform='' });function updateStick(e){const r=stick.getBoundingRect();const x=e.clientX-(r.left+r.width/2),y=e.clientY-(r.top+r.height/2);const len=Math.hypot(x,y)||1,m=Math.min(38,len),nx=x/len*m,ny=y/len*m;knob.style.transform=`translate(${nx}px,${ny}px)`;touchMove={x:nx/38,y:ny/38}}
document.querySelector('#tJump').onclick=jump;document.querySelector('#tDash').onclick=tapDash;document.querySelector('#tAttack').onclick=startAttack;const tb=document.querySelector('#tBlock');tb.onpointerdown=e=>{e.prevent;setBlock(true)};tb.onpointerup=()=>setBlock(false);tb.onpointerleave=()=>setBlock(false);
function parry(){health=Math.min(100,health);conc=Math.min(100,conc+24);bossHealth=Math.max(0,bossHealth-12);showHint('完全 · 極', 'Парирование: идеальная контратака');}
function showHint(t,s){const h=document.querySelector('#hint');document.querySelector('#hintTitle').textContent=t;document.querySelector('#hintText').textContent=s;h.style.opacity=1;h.classList.remove('hint-pop');void h.offsetWidth;h.classList.add('hint-pop');clearTimeout(showHint.timer);showHint.timer=setTimeout(()=>h.style.opacity=0,1400)}
setTimeout(()=>document.querySelector('#titleCard').style.opacity=0,3000);
const clock=new THREE.Clock();camera.position.set(0,7,22);
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.033);pollPad();let mx=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+touchMove.x,my=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0)-touchMove.y;if(Math.abs(mx)<.04&&Math.abs(my)<.04)mx=my=0;const ml=Math.hypot(mx,my);if(ml>.1){mx/=ml;my/=ml;const moveSpeed=dashing?15:5.2;player.position.x+=mx*moveSpeed*dt;player.position.z+=my*moveSpeed*dt;player.position.x=THREE.MathUtils.clamp(player.position.x,-25,25);player.position.z=THREE.MathUtils.clamp(player.position.z,-62,58);const target=Math.atan2(mx,my);let diff=target-player.rotation.y;diff=Math.atan2(Math.sin(diff),Math.cos(diff));player.rotation.y+=diff*Math.min(1,dt*12)}if(dashing){dashTime-=dt;if(dashTime<=0)dashing=false}
vy-=18*dt;player.position.y+=vy*dt;if(player.position.y<=0){player.position.y=0;vy=0;grounded=true}
if(attackState>=0){attackTime+=dt;const phase=Math.min(1,attackTime/.55);const swing=(attackState===0?-.1:attackState===1?.12:-.12);katana.rotation.z=swing+(phase-.5)*-2.8;katana.rotation.x=attackState===2?phase*1.7:Math.sin(phase*Math.PI)*.7;player.position.x+=Math.cos(player.rotation.y)*dt*1.4;if(phase>=1){attackState=-1;attackTime=0;katana.rotation.set(0,-.25, -.25)}}
if(parryTime>0)parryTime-=dt;
// boss AI
boss.position.z=THREE.MathUtils.lerp(boss.position.z,-2,dt*.15);const bossTo=player.position.clone().sub(boss.position);const bd=bossTo.length();boss.rotation.y=Math.atan2(bossTo.x,bossTo.z);if(bossAttack<0&&bd>1&&Math.random()<dt*.28){bossAttack=0;bossAttackTime=0}else if(bossAttack===0){bossAttackTime+=dt;const bp=Math.min(1,bossAttackTime/.9);spear.rotation.z=bp*Math.PI*.9;if(bp>.72&&bp<.88&&bd<5&&!bossHit){bossHit=true;if(block&&parryTime>0)parry();else if(block)health-=4,showHint('防御','Дыхание выдержало удар');else health-=13,showHint('УВЕРТКА','Парируйте копьё вовремя')}if(bp>=1){bossAttack=-1;bossHit=false;spear.rotation.z=0}}
if(bossHealth<=0){showHint('勝利','Господин Копья повержен');boss.rotation.z+=dt*.5}
// cape physics
const pos=cape.geometry.attributes.position;for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),wind=Math.sin(clock.elapsedTime*2+x*.8)*.12;pos.setZ(i,.3+wind+Math.abs(y)*.04);pos.setX(i,x+Math.sin(clock.elapsedTime*1.4+y)*.015)}pos.needsUpdate=true;
conc=Math.min(100,conc+dt*(block?2:4));health=Math.max(0,health);if(health<=0){showHint('壊滅','Вы пали. Нажмите R для перезагрузки');if(keys.KeyR)location.reload()}document.querySelector('#healthFill').style.width=health+'%';document.querySelector('#concFill').style.width=conc+'%';document.querySelector('#bossFill').style.width=bossHealth+'%';
// camera
const desired=new THREE.Vector3(player.position.x*.55,6.2,player.position.z+13);camera.position.lerp(desired,1-Math.pow(.001,dt));camera.lookAt(player.position.x*.35,2.8,player.position.z-4);
renderer.render(scene,camera)}animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
