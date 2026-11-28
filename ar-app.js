import {ORBITALS,sampleOrbital,facts} from './orbitals.js';
const $=s=>document.querySelector(s);
const landing=$('#landing'), ui=$('#arUI'), scene=$('#scene'), target=$('#target'), rootEl=$('#orbitalRoot'), sel=$('#orbital'), status=$('#status');
const diag=$('#diag'), startBtn=$('#startAR'), retryBtn=$('#retryCamera');
let current=ORBITALS[0], cloud=null, auto=true, found=false, starting=false;
ORBITALS.forEach((o,i)=>sel.add(new Option(o.label,i)));
function log(msg,kind='info'){ const t=new Date().toLocaleTimeString(); diag.textContent=`[${t}] ${msg}\n`+diag.textContent; status.textContent=msg; status.classList.remove('hidden'); status.dataset.kind=kind; }
function dispose(){if(!cloud)return;rootEl.object3D.remove(cloud);cloud.geometry.dispose();cloud.material.dispose();cloud=null}
function build(){dispose();const d=sampleOrbital(current,9000),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(d.pts,3));const phase=$('#view').value==='phase',cols=new Float32Array(d.signs.length*3);for(let i=0;i<d.signs.length;i++)cols.set(phase?(d.signs[i]>0?[.15,.72,1]:[1,.2,.55]):[.2,.78,1],i*3);g.setAttribute('color',new THREE.BufferAttribute(cols,3));cloud=new THREE.Points(g,new THREE.PointsMaterial({size:.045,transparent:true,opacity:.68,depthWrite:false,vertexColors:true,blending:THREE.AdditiveBlending}));rootEl.object3D.add(cloud);const f=facts(current);$('#stateLabel').textContent=`Hydrogen • ${current.label}`;$('#facts').innerHTML=`<b>${current.label}</b> • n=${current.n}, l=${current.l}, m=${current.m} • E=${f.E.toFixed(3)} eV<br>radial nodes=${f.rn} • angular nodes=${f.an} • total nodes=${f.total}`}
function transition(){const ni=current.n,nf=+$('#toLevel').value;if(ni===nf){$('#transitionInfo').textContent='เลือก n ปลายทางที่ต่างจากระดับเริ่มต้น';return}const Ei=-13.6/ni**2,Ef=-13.6/nf**2,dE=Ef-Ei,abs=Math.abs(dE),lambda=1239.841984/abs;const action=dE<0?'emission':'absorption';$('#transitionInfo').innerHTML=`n=${ni} → ${nf}: ΔE=${dE.toFixed(3)} eV • ${action} • λ=${lambda.toFixed(lambda<1000?1:0)} nm`;if(action==='emission'){const p=document.createElement('i');p.className='photon';ui.appendChild(p);setTimeout(()=>p.remove(),1300)}const candidate=ORBITALS.find(o=>o.n===nf&&o.l===0&&o.m===0);if(candidate){current=candidate;sel.value=ORBITALS.indexOf(candidate);build()}}
sel.onchange=()=>{current=ORBITALS[+sel.value];build()};$('#view').onchange=build;$('#transition').onclick=transition;$('#rotate').onclick=e=>{auto=!auto;e.target.textContent=`Rotate: ${auto?'ON':'OFF'}`};
target.addEventListener('targetFound',()=>{found=true;log('Target Found - orbital locked');setTimeout(()=>{if(found)status.classList.add('hidden')},1200)});
target.addEventListener('targetLost',()=>{found=false;log('Target Lost - เล็งกล้องกลับไปที่ Image Target')});
function waitScene(){return new Promise((resolve,reject)=>{if(scene.hasLoaded)return resolve();const timer=setTimeout(()=>reject(new Error('A-Frame scene load timeout')),12000);scene.addEventListener('loaded',()=>{clearTimeout(timer);resolve()},{once:true})})}
async function cameraProbe(){
  if(!window.isSecureContext) throw new Error('เว็บไม่ได้อยู่ใน Secure Context (HTTPS)');
  if(!navigator.mediaDevices?.getUserMedia) throw new Error('Browser นี้ไม่รองรับ getUserMedia');
  log('Camera probe: requesting permission...');
  const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
  const track=stream.getVideoTracks()[0];
  log(`Camera probe: OK (${track?.label||'camera'})`);
  stream.getTracks().forEach(t=>t.stop());
  await new Promise(r=>setTimeout(r,250));
}
async function startAR(){
 if(starting)return; starting=true; startBtn.disabled=true; retryBtn.disabled=true;
 landing.classList.add('hidden'); ui.classList.remove('hidden');
 try{
   log(`Secure context: ${window.isSecureContext?'YES':'NO'} • ${location.hostname}`);
   await cameraProbe();
   log('A-Frame/MindAR: waiting for scene...');
   await waitScene();
   const sys=scene.systems?.['mindar-image-system'];
   if(!sys?.start) throw new Error('MindAR image system ไม่พร้อม');
   log('MindAR: starting camera + tracker...');
   await sys.start();
   log('MindAR: READY - เล็งกล้องไปที่ Image Target');
 }catch(e){
   console.error(e);
   const name=e?.name||'Error', msg=e?.message||String(e);
   log(`ERROR ${name}: ${msg}`,'error');
   retryBtn.classList.remove('hidden');
 }finally{starting=false;startBtn.disabled=false;retryBtn.disabled=false}
}
startBtn.onclick=startAR; retryBtn.onclick=startAR;
scene.addEventListener('loaded',()=>{build();log('A-Frame scene: loaded')},{once:true});
(function spin(){if(auto&&cloud)rootEl.object3D.rotation.y+=.004;requestAnimationFrame(spin)})();
window.addEventListener('error',e=>log(`JS ERROR: ${e.message}`,'error'));
window.addEventListener('unhandledrejection',e=>log(`PROMISE ERROR: ${e.reason?.message||e.reason}`,'error'));
