export const ORBITALS=[];
const names={0:['s'],1:['pᵧ','p_z','pₓ'],2:['d_xy','d_yz','d_z²','d_xz','d_x²−y²'],3:['f (m=-3)','f (m=-2)','f (m=-1)','f (m=0)','f (m=1)','f (m=2)','f (m=3)']};
for(let n=1;n<=4;n++)for(let l=0;l<n;l++)for(let m=-l;m<=l;m++)ORBITALS.push({n,l,m,label:`${n}${names[l][m+l]}`});
const fact=n=>{let r=1;for(let i=2;i<=n;i++)r*=i;return r};
function assocLaguerre(k,a,x){let sum=0;for(let i=0;i<=k;i++)sum+=Math.pow(-1,i)*fact(k+a)/(fact(k-i)*fact(a+i))*Math.pow(x,i)/fact(i);return sum}
function legendre(l,m,x){m=Math.abs(m);let pmm=1;if(m){let somx2=Math.sqrt(Math.max(0,(1-x)*(1+x))),f=1;for(let i=1;i<=m;i++){pmm*=-f*somx2;f+=2}}if(l===m)return pmm;let pmmp1=x*(2*m+1)*pmm;if(l===m+1)return pmmp1;let pll=0;for(let ll=m+2;ll<=l;ll++){pll=((2*ll-1)*x*pmmp1-(ll+m-1)*pmm)/(ll-m);pmm=pmmp1;pmmp1=pll}return pll}
function radial(n,l,r){const rho=2*r/n;const norm=Math.sqrt(Math.pow(2/n,3)*fact(n-l-1)/(2*n*fact(n+l)));return norm*Math.exp(-rho/2)*Math.pow(rho,l)*assocLaguerre(n-l-1,2*l+1,rho)}
function realY(l,m,th,ph){const am=Math.abs(m),N=Math.sqrt((2*l+1)/(4*Math.PI)*fact(l-am)/fact(l+am)),P=legendre(l,am,Math.cos(th));if(m<0)return Math.sqrt(2)*N*P*Math.sin(am*ph);if(m>0)return Math.sqrt(2)*N*P*Math.cos(am*ph);return N*P}
export function psi(n,l,m,x,y,z){const r=Math.hypot(x,y,z)+1e-9,th=Math.acos(z/r),ph=Math.atan2(y,x);return radial(n,l,r)*realY(l,m,th,ph)}
export function sampleOrbital(o,count=18000){const pts=[],signs=[];const R=2.6*o.n*o.n;let max=0;for(let i=0;i<6000;i++){const x=(Math.random()*2-1)*R,y=(Math.random()*2-1)*R,z=(Math.random()*2-1)*R;if(Math.hypot(x,y,z)>R)continue;const q=psi(o.n,o.l,o.m,x,y,z);max=Math.max(max,q*q)}let tries=0;while(pts.length/3<count&&tries<count*80){tries++;const x=(Math.random()*2-1)*R,y=(Math.random()*2-1)*R,z=(Math.random()*2-1)*R;if(Math.hypot(x,y,z)>R)continue;const q=psi(o.n,o.l,o.m,x,y,z);if(Math.random()<q*q/(max||1)){pts.push(x/R*1.8,y/R*1.8,z/R*1.8);signs.push(q>=0?1:-1)}}return {pts:new Float32Array(pts),signs,R}}
export function facts(o){const E=-13.6/(o.n*o.n),rn=o.n-o.l-1;return {E,rn,an:o.l,total:o.n-1}}
