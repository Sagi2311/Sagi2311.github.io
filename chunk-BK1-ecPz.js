import{n as l,t as k}from"./chunk-KOOFp351.js";import{$t as mR,A as Hf,C as Ff,Cn as vl,E as Gf,L as Lf,Ln as zv,M as Jv,Nn as yl,On as xf,Ot as _I,Sn as vR,T as Ga,Tt as Z,Y as Rf,Zt as le$1,an as oI,bn as tI,en as me$1,ht as Wf,in as nv,j as Jf,jn as yR,jt as ap,lt as Uv,m as Bv,mn as qv,mt as Wa,n as $f,ot as Ua,v as D,vn as sm,xn as uo,y as DI,z as Mm}from"./chunk-Iz8Dztg5.js";import{l as q,n as K}from"./chunk-eVeleYAU.js";import{n as U}from"./chunk-N3ChNWOx.js";import{n as t,t as n}from"./chunk-agCrRwmI.js";import{a as E,c as g,d as O,f as x,o as F,p as y,s as v,t as h,v as D$1}from"./main-JKRWHXD3.js";import{o as j}from"./chunk-BNPJmYzC.js";import{n as se,t as q$1}from"./chunk-ByUcyaRN.js";import{t as e}from"./chunk-CSmo16Y9.js";import{t as Gt$1}from"./chunk-trIDkNLq.js";var le=class C{cap=1;pressureSeconds=0;headroomSeconds=0;recoveryHold=5;recoveryTrial=0;pixelRatio=1;initialize(e){return this.cap=this.viewportCap(e),this.pixelRatio=this.cap,this.recoveryHold=5,this.reset(),this.pixelRatio}constrain(e){let t=this.viewportCap(e);return t!==this.cap&&(this.cap=t,this.pixelRatio=Math.min(this.pixelRatio,t),this.reset()),this.pixelRatio}reset(){this.pressureSeconds=0,this.headroomSeconds=0,this.recoveryTrial=0}sample(e){if(!Number.isFinite(e)||e<=0)return!1;if(e>=.25)return this.reset(),!1;let t=Math.min(e,.05);if(this.recoveryTrial=Math.max(0,this.recoveryTrial-t),e>.025){this.headroomSeconds=0;let i=Math.min(this.cap,.75);return this.pixelRatio<=i||(this.pressureSeconds+=t,this.pressureSeconds<.85)?!1:(this.recoveryTrial>0&&(this.recoveryHold=Math.min(20,this.recoveryHold*2)),this.pixelRatio=Math.max(i,this.pixelRatio-.25),this.reset(),!0)}return e<.017?(this.pressureSeconds=0,this.pixelRatio>=this.cap||(this.headroomSeconds+=e,this.headroomSeconds<this.recoveryHold)?!1:(this.pixelRatio=Math.min(this.cap,this.pixelRatio+.25),this.headroomSeconds=0,this.recoveryTrial=2,!0)):(this.pressureSeconds=Math.max(0,this.pressureSeconds-e*1.5),this.headroomSeconds=Math.max(0,this.headroomSeconds-e*2),!1)}viewportCap(e){let t=window.devicePixelRatio;return Math.min(Number.isFinite(t)&&t>0?t:1,e<700?1.25:1.75)}static ɵfac=function(t){return new(t||C)};static ɵprov=Z({token:C,factory:C.ɵfac})};var ze=class{constructor(e,t,i=!0){this.T=e;this.root=new e.Group,this.root.name=`operator-sculpture`,this.root.visible=!1;let s=this.finish(`ink-hair`,526344,.75,0),r=this.finish(`porcelain`,15329765,.82,0),o=this.finish(`graphite`,1579032,.82,.08),a=this.finish(`brushed-silver`,11184810,.4,.85),n=this.finish(`expression`,328965,1,0),h=u=>{let M=new e.Group;return M.name=u,this.root.add(M),M},p=h(`mascot-face`),d=h(`mascot-hair`),c=h(`mascot-expression`),l=h(`mascot-headphones`),f=h(`mascot-jacket`),y=h(`mascot-collar`),b=h(`mascot-mount`),z=[[-.46,.012,.025],[-.4,.095,.12],[-.28,.26,.27],[-.04,.46,.43],[.3,.57,.51],[.6,.6,.52],[.92,.56,.45],[1.13,.36,.29],[1.23,.012,.035]],w=u=>.28*e.MathUtils.clamp((.2-u)/.66,0,1)**2,v=this.profile(z),g=v.attributes.position;for(let u=0;u<g.count;u++)g.setZ(u,g.getZ(u)+w(g.getY(u)));v.computeVertexNormals(),this.mesh(p,v,r);let S=new e.CatmullRomCurve3(z.map(([u,M,T])=>new e.Vector3(M,u,T))),E=(u,M)=>{let T=0,x=1;for(let A=0;A<16;A++){let W=(T+x)/2;S.getPoint(W).y<M?T=W:x=W}let R=S.getPoint((T+x)/2);return new e.Vector3(u,M,R.z*Math.sqrt(Math.max(0,1-(u/R.x)**2))+w(M)+.008)};this.mesh(d,this.profile([[-.23,.14,.1],[-.13,.55,.26],[.1,.82,.43],[.52,.96,.59],[1,.99,.62],[1.4,.85,.51],[1.76,.54,.28],[1.89,.02,.025]],20,28),s,[0,0,-.35]);let m=new e.Shape;m.moveTo(-.53,-.08),m.bezierCurveTo(-.59,-.19,-.68,-.34,-.83,-.27),m.bezierCurveTo(-.73,-.25,-.72,-.15,-.78,-.12),m.bezierCurveTo(-.93,-.19,-1.07,-.07,-1.04,.04),m.bezierCurveTo(-1,-.02,-.94,.06,-.98,.12),m.bezierCurveTo(-1.15,.05,-1.24,.24,-1.16,.36),m.bezierCurveTo(-1.16,.25,-1.02,.31,-1.06,.41),m.bezierCurveTo(-1.22,.4,-1.29,.57,-1.2,.72),m.bezierCurveTo(-1.21,.6,-1.05,.65,-1.04,.74),m.bezierCurveTo(-1.22,.79,-1.25,.91,-1.15,1.07),m.bezierCurveTo(-1.17,.94,-.98,1,-.96,1.13),m.bezierCurveTo(-1.12,1.13,-1.22,1.33,-1.1,1.48),m.bezierCurveTo(-1.11,1.32,-.87,1.4,-.83,1.49),m.bezierCurveTo(-.99,1.58,-.96,1.77,-.85,1.85),m.bezierCurveTo(-.91,1.66,-.61,1.61,-.53,1.74),m.bezierCurveTo(-.66,1.87,-.58,2,-.45,2.06),m.bezierCurveTo(-.54,1.92,-.27,1.77,-.13,1.82),m.bezierCurveTo(-.24,2.03,-.1,2.13,.04,2.08),m.bezierCurveTo(-.12,2.04,.15,1.87,.26,1.82),m.bezierCurveTo(.43,1.96,.7,1.97,.75,1.73),m.bezierCurveTo(.64,1.87,.53,1.78,.58,1.68),m.bezierCurveTo(.78,1.76,.98,1.66,.96,1.52),m.bezierCurveTo(.86,1.62,.83,1.45,.91,1.38),m.bezierCurveTo(1.08,1.33,1.2,1.41,1.18,1.54),m.bezierCurveTo(1.31,1.29,1.14,1.15,1.03,1.17),m.bezierCurveTo(1.1,1.02,1.26,1.07,1.26,1.22),m.bezierCurveTo(1.37,.99,1.18,.86,1.08,.85),m.bezierCurveTo(1.16,.73,1.32,.85,1.3,.96),m.bezierCurveTo(1.42,.65,1.18,.56,1.08,.59),m.bezierCurveTo(1.14,.41,1.28,.5,1.28,.6),m.bezierCurveTo(1.32,.36,1.13,.27,1.04,.3),m.bezierCurveTo(1.13,.15,1.22,.22,1.23,.31),m.bezierCurveTo(1.21,.07,.99,.06,.94,.14),m.bezierCurveTo(.97,-.04,1.08,0,1.11,.07),m.bezierCurveTo(1.09,-.15,.87,-.2,.81,-.1),m.bezierCurveTo(.8,-.25,.91,-.24,.94,-.19),m.bezierCurveTo(.86,-.4,.66,-.29,.54,-.11),m.bezierCurveTo(.58,.14,.62,.4,.59,.64),m.bezierCurveTo(.56,1.03,-.48,1.06,-.56,.64),m.bezierCurveTo(-.61,.39,-.56,.13,-.53,-.08),m.closePath(),this.mesh(d,this.hairMantle(m),s,[0,0,-.06]),[[.36,.19,[[.21,1.47,.03],[-.11,1.78,.56],[-.93,1.32,.58],[-.86,.75,.48]]],[.27,.13,[[.25,1.34,.2],[-.12,1.16,.73],[-.62,.4,.7],[-.44,.48,.55]]],[.24,.11,[[.43,1.22,.25],[.22,1.11,.77],[.04,.35,.73],[-.23,.43,.61]]],[.34,.18,[[.25,1.5,.03],[.75,1.68,.53],[1.02,.9,.56],[.72,.66,.51]]],[.16,.1,[[.53,1.01,.53],[.72,.8,.69],[.46,.54,.67],[.61,.37,.47]]],[.12,.09,[[-.7,.72,.03],[-.57,.51,.08],[-.67,.19,.04],[-.55,.12,-.06]]],[.11,.08,[[.7,.57,.04],[.61,.33,.08],[.66,.1,.02],[.54,.02,-.1]]]].forEach(([u,M,T])=>this.mesh(d,this.lock(T,u,M),s));for(let u of[-1,1]){let M=[.1,.24,.39,.52].map(T=>E(u*T,.3-T*.025));this.mesh(c,new e.TubeGeometry(new e.CatmullRomCurve3(M),16,.016,6,!1),n)}this.mesh(c,new e.TubeGeometry(new e.CatmullRomCurve3([E(-.2,-.205),E(0,-.207),E(.2,-.215)]),16,.013,6,!1),n),d.updateWorldMatrix(!0,!0);let G=new e.Raycaster,k=Array.from({length:33},(u,M)=>{let T=M/32*Math.PI,x=Math.cos(T)*.94,R=.61+Math.sin(T)*1.02;G.set(new e.Vector3(x,R,3),new e.Vector3(0,0,-1));let A=G.intersectObject(d,!0)[0];return new e.Vector3(x,R,Math.max(.18,(A?.point.z??.15)+.045))}),I=k.map((u,M)=>{let T=0,x=0;for(let R=-3;R<=3;R++){let A=4-Math.abs(R);T+=k[e.MathUtils.clamp(M+R,0,32)].z*A,x+=A}return new e.Vector3(u.x,u.y,T/x)}),D=Math.max(0,...k.map((u,M)=>u.z-I[M].z))+.01;I.forEach(u=>u.z+=D);let L=new e.CatmullRomCurve3(I);this.mesh(l,new e.TubeGeometry(L,64,.03,8,!1),r);let j=new e.CatmullRomCurve3(L.getPoints(32).map(u=>new e.Vector3(u.x,u.y-.008,u.z-.025)));this.mesh(l,new e.TubeGeometry(j,64,.045,8,!1),o);for(let u of[-1,1]){let M=new e.Group;M.position.set(u*.79,.35,.18),M.rotation.set(0,u*.48,u*.12),M.updateMatrix();let T=(A,W,J)=>{let q=this.mesh(l,A,W,J);return q.applyMatrix4(M.matrix),q};T(this.plate(.34,.7,.16,.12),s,[0,0,-.13]),T(this.plate(.27,.61,.07,.08),a,[0,0,.025]),T(this.plate(.17,.49,.022,.05),o,[0,0,.096]);let x=new e.CatmullRomCurve3([L.getPoint(u===1?0:1),new e.Vector3(u*.91,.74,.18),new e.Vector3(u*.8,.7,.18)]);this.mesh(l,new e.TubeGeometry(x,8,.015,6,!1),a);let R=this.mesh(l,new e.CylinderGeometry(.027,.027,.018,16),n,[0,-.21,.125]);R.rotation.x=Math.PI/2,R.applyMatrix4(M.matrix)}this.mesh(y,this.profile([[-.82,.24,.17],[-.62,.24,.18],[-.47,.19,.16],[-.3,.16,.15]],12,24),r,[0,0,.02]);let B=[[-1.45,.76,.27],[-1.32,.9,.34],[-1.05,.95,.37],[-.81,.72,.31],[-.6,.31,.19],[-.53,.23,.15]];this.mesh(f,this.profile(B),o);let V=new e.CatmullRomCurve3(B.map(([u,M,T])=>new e.Vector3(M,u,T))),U=(u,M=.04)=>{let T=u.attributes.position,x=[],R=[],A=(P,O,_,F)=>{if(F===0){for(let Z of[P,O,_])x.push(Z.x,Z.y,Z.z),R.push(Z.x,Z.y);return}let Q=P.clone().add(O).multiplyScalar(.5),K=O.clone().add(_).multiplyScalar(.5),se=_.clone().add(P).multiplyScalar(.5);A(P,Q,se,F-1),A(Q,O,K,F-1),A(se,K,_,F-1),A(Q,K,se,F-1)};for(let P=0;P<T.count;P+=3){let O=new e.Vector3().fromBufferAttribute(T,P),_=new e.Vector3().fromBufferAttribute(T,P+1),F=new e.Vector3().fromBufferAttribute(T,P+2);A(O,_,F,Math.abs(O.z-_.z)<1e-6&&Math.abs(O.z-F.z)<1e-6?2:0)}u.setAttribute(`position`,new e.Float32BufferAttribute(x,3)),u.setAttribute(`uv`,new e.Float32BufferAttribute(R,2)),u.deleteAttribute(`normal`),u.clearGroups();let W=u.attributes.position;for(let P=0;P<W.count;P++){let O=W.getX(P),_=W.getY(P),F=0,Q=1;for(let Z=0;Z<16;Z++){let Ge=(F+Q)/2;V.getPoint(Ge).y<_?F=Ge:Q=Ge}let K=V.getPoint((F+Q)/2),se=K.z*Math.sqrt(Math.max(0,1-(O/K.x)**2));W.setZ(P,W.getZ(P)+Math.max(.1,se)+M+.045*e.MathUtils.smoothstep(Math.abs(O),.2,.6))}u.computeVertexNormals();let J=u.attributes.normal,q=new Map,$=P=>[W.getX(P),W.getY(P),W.getZ(P)].map(O=>Math.round(O*1e5)).join(`,`);for(let P=0;P<W.count;P++){let O=$(P),_=q.get(O)??new e.Vector3;_.add(new e.Vector3().fromBufferAttribute(J,P)),q.set(O,_)}q.forEach(P=>P.normalize());for(let P=0;P<W.count;P++){let O=q.get($(P));J.setXYZ(P,O.x,O.y,O.z)}return u};for(let u of[-1,1])this.mesh(y,U(this.polygon([[.18,-.49],[.39,-.59],[.64,-.87],[.41,-.94],[.49,-1.11],[.16,-1.35],[.24,-.85]].map(([T,x])=>[u*T,x]),.045)),r);this.mesh(y,U(this.polygon([[-.21,-.6],[.21,-.6],[.17,-1.05],[0,-1.32],[-.17,-1.05]],.025),.015),r),this.mesh(b,new e.CylinderGeometry(.77,.81,.12,48),o,[0,-1.52,0]);let N=this.mesh(b,new e.TorusGeometry(.77,.009,6,64),a,[0,-1.48,0]);if(N.rotation.x=Math.PI/2,!i)return;let Y=new Set;for(let u of this.root.children){let M=new Map;for(let T of u.children){T.updateMatrix(),Y.add(T.geometry);let x=T.geometry.clone().applyMatrix4(T.matrix),R=x.index?x.toNonIndexed():x;R!==x&&x.dispose();let A=T.material;M.has(A)||M.set(A,[]),M.get(A).push(R)}u.clear();for(let[T,x]of M){let R=t(x);if(x.forEach(W=>W.dispose()),!R)throw new Error(`Incompatible sculpture geometry.`);let A=new e.Mesh(R,T);A.castShadow=A.receiveShadow=!0,u.add(A)}}Y.forEach(u=>u.dispose())}T;root;materials=[];setMode(e){for(let t of this.materials){let i=t.material;i.wireframe=e===`wireframe`,i.color.copy(t.color),e===`wireframe`&&i.color.setHex(12303291),e===`chrome`&&i.color.setHex(12171705),i.transparent=e===`xray`,i.opacity=e===`xray`?.13:1,i.depthWrite=e!==`xray`,i.roughness=e===`chrome`?.2:t.roughness,i.metalness=e===`chrome`?1:t.metalness,i.needsUpdate=!0}}finish(e,t,i,s){let r=new this.T.MeshPhysicalMaterial({color:t,roughness:i,metalness:s,envMapIntensity:s>.5?.6:e===`ink-hair`?.17:.08,specularIntensity:s>.5?.5:e===`ink-hair`?.3:.1});return r.name=e,this.materials.push({material:r,color:r.color.clone(),roughness:i,metalness:s}),r}mesh(e,t,i,s=[0,0,0]){let r=new this.T.Mesh(t,i);return r.position.set(s[0],s[1],s[2]),e.add(r),r}polygon(e,t){let i=new this.T.Shape;return e.forEach(([s,r],o)=>o?i.lineTo(s,r):i.moveTo(s,r)),i.closePath(),new this.T.ExtrudeGeometry(i,{depth:t,steps:1,bevelEnabled:!0,bevelSegments:2,bevelSize:.012,bevelThickness:.012})}hairMantle(e){let t=this.T,i=new t.ExtrudeGeometry(e,{depth:.22,bevelEnabled:!0,bevelSize:.018,bevelThickness:.045,bevelSegments:2,curveSegments:6}),s=e.getPoints(6),r=[],o=[],a=[],n=new Map,h=l=>{let f=1/0;for(let G=1;G<s.length;G++){let k=s[G-1],I=s[G],D=I.x-k.x,L=I.y-k.y,j=t.MathUtils.clamp(((l.x-k.x)*D+(l.y-k.y)*L)/(D*D+L*L||1),0,1);f=Math.min(f,Math.hypot(l.x-k.x-D*j,l.y-k.y-L*j))}let y=.14*Math.sin(Math.min(1,f/.2)*Math.PI/2),b=t.MathUtils.smoothstep(Math.abs(l.x),.65,1.2),z=Math.max(b,t.MathUtils.smoothstep(l.y,1.4,2.05)),w=(-.16-.32*b+.08*Math.sin(l.y*1.7+l.x*.4))*z,E=.265+y+w-(.025+.62*t.MathUtils.smoothstep(f,.02,.3))*(1-t.MathUtils.clamp((l.z+.045)/.31,0,1)),m=[l.x,l.y,E].map(G=>Math.round(G*1e6)).join(`,`),H=n.get(m);return H===void 0&&(H=r.length/3,n.set(m,H),r.push(l.x,l.y,E),a.push((l.x+1.5)/3,(l.y+.5)/3)),H},p=(l,f,y,b)=>{if(b===0){o.push(h(l),h(f),h(y));return}let z=l.clone().add(f).multiplyScalar(.5),w=f.clone().add(y).multiplyScalar(.5),v=y.clone().add(l).multiplyScalar(.5);p(l,z,v,b-1),p(z,f,w,b-1),p(v,w,y,b-1),p(z,w,v,b-1)},d=i.attributes.position;for(let l=0;l<d.count;l+=3){let f=new t.Vector3().fromBufferAttribute(d,l),y=new t.Vector3().fromBufferAttribute(d,l+1),b=new t.Vector3().fromBufferAttribute(d,l+2),z=[f,y,b].every(v=>Math.abs(v.z-.265)<1e-5),w=[f,y,b].every(v=>Math.abs(v.z+.045)<1e-5);p(f,y,b,z?2:w?1:0)}i.dispose();let c=new t.BufferGeometry;return c.setAttribute(`position`,new t.Float32BufferAttribute(r,3)),c.setAttribute(`uv`,new t.Float32BufferAttribute(a,2)),c.setIndex(o),c.computeVertexNormals(),c}plate(e,t,i,s){let r=new this.T.Shape,o=-e/2,a=-t/2;return r.moveTo(o+s,a),r.lineTo(o+e-s,a),r.quadraticCurveTo(o+e,a,o+e,a+s),r.lineTo(o+e,a+t-s),r.quadraticCurveTo(o+e,a+t,o+e-s,a+t),r.lineTo(o+s,a+t),r.quadraticCurveTo(o,a+t,o,a+t-s),r.lineTo(o,a+s),r.quadraticCurveTo(o,a,o+s,a),new this.T.ExtrudeGeometry(r,{depth:i,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2,curveSegments:8})}profile(e,t=36,i=48){let s=this.T,r=new s.CatmullRomCurve3(e.map(([h,p,d])=>new s.Vector3(p,h,d))),o=[],a=[],n=[];for(let h=0;h<=t;h++){let p=r.getPoint(h/t);for(let d=0;d<=i;d++){let c=d/i*Math.PI*2;if(o.push(Math.sin(c)*p.x,p.y,Math.cos(c)*p.z),a.push(d/i,h/t),h<t&&d<i){let l=h*(i+1)+d;n.push(l,l+1,l+i+1,l+1,l+i+2,l+i+1)}}}return this.surface(o,a,n,t,i)}lock(e,t,i){let s=this.T,r=new s.CubicBezierCurve3(...e.map(d=>new s.Vector3(...d))),o=[],a=[],n=[],h=16,p=8;for(let d=0;d<=h;d++){let c=d/h,l=r.getPoint(c),f=r.getTangent(c),y=new s.Vector3(-f.y,f.x,0).normalize(),b=Math.max(.002,(1-c)**.85*(.7+Math.sin(Math.PI*c)*.6));for(let z=0;z<=p;z++){let w=z/p*Math.PI*2;if(o.push(l.x+y.x*Math.cos(w)*t*b,l.y+y.y*Math.cos(w)*t*b,l.z+Math.sin(w)*i*b),a.push(z/p,c),d<h&&z<p){let v=d*9+z;n.push(v,v+1,v+p+1,v+1,v+p+2,v+p+1)}}}return this.surface(o,a,n,h,p)}surface(e,t,i,s,r){for(let n of[0,s]){let h=n*(r+1),p=e.length/3,d=[0,0,0];for(let c=0;c<r;c++)for(let l=0;l<3;l++)d[l]+=e[(h+c)*3+l]/r;e.push(...d),t.push(.5,.5);for(let c=0;c<r;c++)i.push(p,h+c+(n===0?1:0),h+c+(n===0?0:1))}let o=this.T,a=new o.BufferGeometry;return a.setAttribute(`position`,new o.Float32BufferAttribute(e,3)),a.setAttribute(`uv`,new o.Float32BufferAttribute(t,2)),a.setIndex(i),a.computeVertexNormals(),a}};var he={width:4.38,height:2.74};var Pe=.049;var Se={halfWidth:he.width/2+Pe,halfHeight:he.height/2+Pe,back:-.086,front:.091};var Re=[[.019,Se.front],[.031,Se.front],[Pe,.052],[Pe,-.049],[.028,Se.back],[.009,Se.back],[0,-.074],[0,.056]];var Be=[[-1,-1],[1,-1],[1,1],[-1,1]];var Ut=[2370612,6980241,2239798,3292745,1580582,2502973,922908,1515047];var Nt=[2698029,8090991,2237735,3684153,2104866,3157554,1250587,2105122];function Pt(C){let e=[],t=[],i=new C.Color(2437700),s=Ut.map((n,h)=>[new C.Color(n),new C.Color(Nt[h])]),r=(n,h)=>{e.push(...n),t.push(h.r,h.g,h.b)},o=(n,h,p)=>Re.map(([d,c])=>[n[0]*(he.width/2+d)+h,n[1]*(he.height/2+d)+p,c]);Be.forEach((n,h)=>{let p=Be[(h+1)%Be.length],d=.001,c=Math.sign(p[0]-n[0])*d,l=Math.sign(p[1]-n[1])*d,f=o(n,c,l),y=o(p,-c,-l);for(let b=0;b<Re.length;b++){let z=(b+1)%Re.length,[w,v]=s[b],g=n[0]<0?w:v,S=p[0]<0?w:v;r(f[b],g),r(f[z],g),r(y[z],S),r(f[b],g),r(y[z],S),r(y[b],S)}for(let b=1;b<Re.length-1;b++)r(f[0],i),r(f[b+1],i),r(f[b],i),r(y[0],i),r(y[b],i),r(y[b+1],i)});let a=new C.BufferGeometry;return a.setAttribute(`position`,new C.Float32BufferAttribute(e,3)),a.setAttribute(`color`,new C.Float32BufferAttribute(t,3)),a.computeVertexNormals(),a}var Te=class{constructor(e,t,i,s,r=1){this.T=e;this.scene=t;this.screenshotAnisotropy=r;let o=this.finish({color:8886696,metalness:.88,roughness:.3,clearcoat:.5}),a=this.finish({color:1383715,metalness:.9,roughness:.32}),n=this.finish({color:527634,metalness:.5,roughness:.46,envMapIntensity:.35});this.signal=new e.MeshBasicMaterial({color:13887458,toneMapped:!1}),this.secondary=new e.MeshBasicMaterial({color:10267303,toneMapped:!1}),this.hemisphere=new e.HemisphereLight(12046824,1383976,1.05),t.add(this.hemisphere),this.key=new e.DirectionalLight(14742015,4.5),this.key.position.set(-3,7,5),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),Object.assign(this.key.shadow.camera,{left:-6,right:15,top:6,bottom:-5,far:30}),this.key.shadow.bias=-5e-4,this.key.shadow.normalBias=.025;let h=this.rim=new e.DirectionalLight(11389416,3.2);h.position.set(8,3,-4),this.accentLight=new e.PointLight(this.signal.color,8,9,2),this.accentLight.position.set(2,.3,2.5),t.add(this.key,h,this.accentLight),this.core=new e.Group,this.core.name=`runtime-instrument`,t.add(this.core);let d=new e.Mesh(new e.LatheGeometry([[0,-1.26],[.23,-1.24],[.34,-1.04],[.4,-.8],[.4,.55],[.32,.94],[.18,1.12],[0,1.14]].map(([u,M])=>new e.Vector2(u,M)),64),a),c=new e.Group;this.coreBody={parent:this.core,procedural:c},this.core.add(c),c.add(d),this.rotor=new e.Group,this.rotor.rotation.set(.16,-.22,-.47),this.core.add(this.rotor);let l=new e.Group;this.coreRotor={parent:this.rotor,procedural:l},this.rotor.add(l);let f=new e.Mesh(new e.TorusGeometry(1.55,.105,16,128,Math.PI*1.55),this.finish({color:8819613,metalness:.87,roughness:.34,clearcoat:.27,envMapIntensity:.72}));f.rotation.z=-.55,l.add(f);let y$1=new e.Mesh(new e.TorusGeometry(1.2,.045,12,112,Math.PI*1.35),a);y$1.rotation.set(.35,.48,1.7),l.add(y$1);let b=new e.Mesh(new e.TorusGeometry(1.56,.009,6,128,Math.PI*1.49),this.signal);b.rotation.z=-.52,l.add(b);let z=new e.Mesh(new e.TorusGeometry(1.21,.008,6,112,Math.PI*1.28),this.secondary);z.rotation.copy(y$1.rotation),l.add(z);let w=new e.BoxGeometry(.17,.025,.21);for(let u=0;u<19;u++){let M=-.5+u*.25,T=new e.Mesh(w,u%4===0?n:o);T.position.set(Math.cos(M)*1.55,Math.sin(M)*1.55,.055),T.rotation.z=M,l.add(T)}for(let u=0;u<8;u++){let M=new e.Mesh(new e.CylinderGeometry(.42,.42,.035,64),o);M.position.y=-.93+u*.26,c.add(M)}let v=new e.Mesh(new e.CylinderGeometry(.66,.64,.28,64),o);v.rotation.x=Math.PI/2,v.position.set(0,.1,.38),c.add(v);let g=new e.Mesh(new e.CircleGeometry(.56,64),n);g.position.set(0,.1,.53),c.add(g);let S=this.finish({color:1454653,metalness:.15,roughness:.08,transmission:0,clearcoat:1,envMapIntensity:.7});this.lens=new e.Mesh(new e.SphereGeometry(.47,48,32),S),this.lens.scale.set(1,1,.42),this.lens.position.set(0,.1,.58),c.add(this.lens);for(let u=0;u<3;u++){let M=new e.Mesh(new e.TorusGeometry(.2+u*.105,.007,6,80,Math.PI*1.65),u===1?this.secondary:this.signal);M.position.set(0,.1,.8+u*.003),M.rotation.z=u*1.9,c.add(M)}let E=new e.Mesh(new e.CircleGeometry(.052,24),this.signal);E.position.set(0,.1,.805),c.add(E);let m=this.finish({color:198153,metalness:.05,roughness:.85,specularIntensity:.15,envMapIntensity:.04}),H=new e.Mesh(new e.CylinderGeometry(.98,1.24,.16,80),m);H.position.y=-1.9,c.add(H);let G=new e.Mesh(new e.TorusGeometry(1.18,.008,6,96,Math.PI*1.65),this.secondary);G.rotation.x=Math.PI/2,G.position.y=-1.96,c.add(G),this.shadowTexture=this.createShadow(),this.mascot=new ze(e,s);let k=new e.Group;for(let u of[...this.mascot.root.children])k.add(u);this.mascot.root.add(k),this.operator={parent:this.mascot.root,procedural:k},t.add(this.mascot.root),this.identityContact=new e.Mesh(new e.PlaneGeometry(3.2,2.8),new e.MeshBasicMaterial({map:this.shadowTexture,transparent:!0,depthWrite:!1,opacity:.6})),this.identityContact.name=`operator-contact`,this.identityContact.rotation.x=-Math.PI/2,this.identityContact.visible=!1,t.add(this.identityContact),this.contact=new e.Mesh(new e.PlaneGeometry(6,5),new e.MeshBasicMaterial({map:this.shadowTexture,transparent:!0,depthWrite:!1,opacity:.65})),this.contact.rotation.x=-Math.PI/2,this.contact.position.y=-2.14,t.add(this.contact);let I=this.floor=new e.Mesh(new e.PlaneGeometry(60,35),new e.ShadowMaterial({opacity:.23}));I.rotation.x=-Math.PI/2,I.position.set(5,-2.17,-3),I.receiveShadow=!0,t.add(I),this.gallery=new e.Group,this.gallery.name=`project-archive`,t.add(this.gallery);let{width:D,height:L}=he,j=this.archiveHitFrame(D,L),B=new e.MeshBasicMaterial({visible:!1}),V=new e.PlaneGeometry(4.34,2.72),U=Pt(e),N=this.finish({vertexColors:!0,metalness:.71,roughness:.34,clearcoat:.18,envMapIntensity:.47}),Y=this.roundedPlate(2.45,1.5,.045,.06);i.forEach((u,M)=>{let T=y(u.id),x=new e.Group;x.position.set(8+M*3.6,.15,-M*2.6),x.rotation.y=-.13;let R=new e.Mesh(j,B);R.name=`archive-frame`,R.userData.projectIndex=M;let A=new e.Mesh(V,m);A.position.z=-.035,A.userData.projectIndex=M;let W=new e.Group;W.name=`archive-titanium-frame`,W.add(new e.Mesh(U,N)),T&&T.width/T.height>1.95&&(W.scale.y=R.scale.y=A.scale.y=.81),x.add(W,R,A);let J=new e.Group;x.add(J);let q=new e.Group;J.add(q);for(let F=0;F<3;F++){let Q=new e.Mesh(Y,F===2?a:o);Q.position.set((F-1)*.17,.12+F*.06,.08+F*.12),Q.rotation.set(-.06,-.22,-.15+F*.13),q.add(Q)}let $=new e.Mesh(new e.BoxGeometry(.012,1.4,.018),M%2?this.secondary:this.signal);$.position.set(-1.05,.24,.4),$.rotation.z=.11,q.add($);let P=new e.Mesh(new e.PlaneGeometry(1,1),new e.MeshBasicMaterial({transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,fog:!1})),O={value:1};u.slug===`becool-browser`&&P.material.color.setRGB(1.14,1.14,1.14),P.material.onBeforeCompile=F=>{F.uniforms.screenReveal=O,F.vertexShader=`varying float screenX;
`+F.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 screenX = uv.x;`),F.fragmentShader=`varying float screenX;
 uniform float screenReveal;
`+F.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
 if (screenX > screenReveal) discard;`)},P.position.set(0,.04,.08),P.name=`archive-screenshot`,P.visible=!1,x.add(P);let _=new e.PointLight(M%2?this.secondary.color:this.signal.color,2,7,2);_.position.set(0,1.5,2),x.add(_),x.name=u.slug,this.gallery.add(x),this.plates.push({group:x,surface:A,shell:{parent:x,procedural:W},hitTargets:[A,R],light:_,placeholder:J,folio:{parent:J,procedural:q},image:P,reveal:O,previewVisible:!!T,label:new e.Vector3(0,-1.73,.24),hover:0,focus:0})}),this.core.traverse(u=>{u.isMesh&&(u.castShadow=!0)}),this.gallery.traverse(u=>{let M=u;M.isMesh&&(u.castShadow=!(M.material instanceof e.MeshBasicMaterial))})}T;scene;screenshotAnisotropy;core;rotor;lens;coreBody;coreRotor;operator;gallery;plates=[];signal;secondary;contact;key;cinematicTravel;mascot;identityContact;floor;hemisphere;rim;finishes=[];accentLight;shadowTexture;studioIdentity=!1;selectMonitorTone(e,t){this.plates.forEach((i,s)=>{i.light.color.set(s===e?t:8950685)})}setScreenshot(e,t,i){let s=this.plates[e];if(!s)return;let[r,o]=O(i,4.28,2.68);s.image.scale.set(r,o,1),t.anisotropy!==this.screenshotAnisotropy&&(t.anisotropy=this.screenshotAnisotropy,t.needsUpdate=!0),s.image.material.map||(s.image.material.needsUpdate=!0),s.image.material.map=t,s.image.visible=!0,s.placeholder.visible=!1}setMode(e){this.mascot.setMode(e);for(let t of this.finishes){let i=t.material;i.wireframe=e===`wireframe`,i.color.copy(e===`wireframe`?this.signal.color:t.color),i.transparent=e===`xray`||t.transparent,i.opacity=e===`xray`?.13:t.opacity,i.depthWrite=e!==`xray`,i.transmission=e===`beauty`?t.transmission:0,i.roughness=e===`chrome`?.065:t.roughness,i.metalness=e===`chrome`?1:t.metalness,e===`chrome`&&i.color.setHex(12963281),i.needsUpdate=!0}this.contact.visible=e===`beauty`||e===`chrome`}identityLighting(e){this.studioIdentity=e,this.cinematicTravel=void 0,this.scene.environmentIntensity=1,this.accentLight.intensity=e?0:8,this.hemisphere.color.setHex(e?13948632:12043730),this.hemisphere.intensity=e?1.05:.75,this.hemisphere.groundColor.setHex(e?1842463:526605),this.rim.color.setHex(e?14935527:11389416),this.rim.intensity=e?5.2:2.8,this.rim.position.set(...e?[-3.5,3.5,-1.2]:[8,3,-4]),this.key.color.setHex(e?15856111:15986404),this.key.intensity=e?3.5:4.2,this.key.position.set(...e?[-3,6,6]:[-3,7,5]),this.contact.material.opacity=e?.56:.65,this.identityContact.material.opacity=e?.56:.6}cinematicLighting(e){let t=e?.skyTravel;if(this.studioIdentity||t===this.cinematicTravel)return;if(!e){this.identityLighting(!1);return}this.cinematicTravel=t;let{skyTravel:i,transit:s,flyby:r,beacon:o,handoff:a}=e,n=1-this.T.MathUtils.smoothstep(i,0,.92),h=this.T.MathUtils.smoothstep(i,.62,1)*(1-this.T.MathUtils.smoothstep(i,1.12,1.62));this.scene.environmentIntensity=1-n*.52-h*.17,this.rim.color.setRGB(.25+o*.73,.55+n*.16,.81-o*.68),this.rim.position.set(8+n*.8+o*2,4.1-n*2.7+r*1.6,-4.7-n*2.4),this.rim.intensity=1.95-n*.35+h*.85+r*.7+a*.42+o*2.7,this.key.position.set(-3-n*4.4,7-n*1.2,5-n*1.7),this.key.intensity=3.65-s*.85+n*.86-o*.62,this.key.color.setRGB(.9+n*.09+o*.08,.85-o*.07,.78-n*.08-o*.21),this.accentLight.intensity=8-n*7.4,this.hemisphere.intensity=.75-n*.42-s*.2-o*.16}dispose(){this.shadowTexture.dispose(),this.key.shadow.dispose()}finish(e){let t=new this.T.MeshPhysicalMaterial(e);return this.finishes.push({material:t,color:t.color.clone(),roughness:t.roughness,metalness:t.metalness,transmission:t.transmission,opacity:t.opacity,transparent:t.transparent}),t}roundedShape(e,t,i){let s=new this.T.Shape,r=-e/2,o=-t/2;return s.moveTo(r+i,o),s.lineTo(r+e-i,o),s.quadraticCurveTo(r+e,o,r+e,o+i),s.lineTo(r+e,o+t-i),s.quadraticCurveTo(r+e,o+t,r+e-i,o+t),s.lineTo(r+i,o+t),s.quadraticCurveTo(r,o+t,r,o+t-i),s.lineTo(r,o+i),s.quadraticCurveTo(r,o,r+i,o),s}roundedPlate(e,t,i,s){return new this.T.ExtrudeGeometry(this.roundedShape(e,t,s),{depth:i,steps:1,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:2,curveSegments:6})}archiveHitFrame(e,t){let i=this.roundedShape(e+.12,t+.12,.13),s=this.roundedShape(e,t,.06);return i.holes.push(new this.T.Path(s.getPoints().reverse())),new this.T.ExtrudeGeometry(i,{depth:.105,steps:1,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:3,curveSegments:8})}createShadow(){let t=new Uint8Array(16384);for(let s=0;s<64;s++)for(let r=0;r<64;r++){let o=Math.hypot((r-32)/32,(s-32)/32),a=(s*64+r)*4;t[a+3]=Math.round(Math.max(0,1-o)**2*220)}let i=new this.T.DataTexture(t,64,64);return i.magFilter=this.T.LinearFilter,i.minFilter=this.T.LinearFilter,i.needsUpdate=!0,i}};var ke=class{constructor(e){this.renderer=e;this.gl=e.getContext(),this.timer=this.gl.getExtension(`EXT_disjoint_timer_query_webgl2`);let t=this.gl.getExtension(`WEBGL_debug_renderer_info`);this.driver=t?String(this.gl.getParameter(t.UNMASKED_RENDERER_WEBGL)):`Not exposed`,typeof PerformanceObserver<`u`&&PerformanceObserver.supportedEntryTypes?.includes(`longtask`)&&(this.observer=new PerformanceObserver(i=>{this.disposed||this.recordTasks(i.getEntries())}),this.observer.observe({type:`longtask`})),document.addEventListener(`visibilitychange`,this.visibilityChanged)}renderer;gl;timer;frames=[];allFrames=[];foregroundFrames=[];backgroundFrames=[];longGaps=[];longTasks=[];foregroundTasks=[];taskVisibility={visible:0,hidden:0,unknown:0};createdAt=performance.now();visibilityState=document.visibilityState;visibilityMeasuredAt=this.createdAt;visibilityMs={visible:0,hidden:0};visibilityHistory=[{atMs:0,state:this.visibilityState}];visibilityChanges=0;observer;longTaskCount=0;longTaskMs=0;frameIntervals=0;frameMs=0;foregroundIntervals=0;foregroundFrameMs=0;disposed=!1;cpu=[];gpu=[];pending;active;start=0;count=0;gaps=0;driver;begin(e){if(this.count++,Number.isFinite(e)&&e>0){let t=e*1e3;this.add(this.allFrames,t),this.add(this.visibilityState===`visible`?this.foregroundFrames:this.backgroundFrames,t),this.frameIntervals++,this.frameMs+=t,this.visibilityState===`visible`&&(this.foregroundIntervals++,this.foregroundFrameMs+=t),e<=.25?this.add(this.frames,t):(this.gaps++,this.longGaps.length===64&&this.longGaps.shift(),this.longGaps.push({atMs:+(performance.now()-this.createdAt).toFixed(2),durationMs:t,visibility:this.visibilityState}))}this.pending&&this.timer&&!this.gl.isContextLost()&&this.gl.getQueryParameter(this.pending,this.gl.QUERY_RESULT_AVAILABLE)&&(this.gl.getParameter(this.timer.GPU_DISJOINT_EXT)||this.add(this.gpu,this.gl.getQueryParameter(this.pending,this.gl.QUERY_RESULT)/1e6),this.gl.deleteQuery(this.pending),this.pending=void 0),this.timer&&!this.pending&&this.count%10===0&&!this.gl.isContextLost()&&(this.active=this.gl.createQuery()??void 0,this.active&&this.gl.beginQuery(this.timer.TIME_ELAPSED_EXT,this.active)),this.start=performance.now()}end(){this.add(this.cpu,performance.now()-this.start),this.active&&this.timer&&!this.gl.isContextLost()&&(this.gl.endQuery(this.timer.TIME_ELAPSED_EXT),this.pending=this.active,this.active=void 0),this.count%30===0&&this.publish()}dispose(){this.disposed||(this.disposed=!0,document.removeEventListener(`visibilitychange`,this.visibilityChanged),this.observer&&(this.recordTasks(this.observer.takeRecords()),this.observer.disconnect()),this.gl.isContextLost()||(this.pending&&this.gl.deleteQuery(this.pending),this.active&&this.timer&&(this.gl.endQuery(this.timer.TIME_ELAPSED_EXT),this.gl.deleteQuery(this.active))),this.publish())}add(e,t){e.length===240&&e.shift(),e.push(t)}stats(e){let t=[...e].sort((a,n)=>a-n),i=e.length?e.reduce((a,n)=>a+n,0)/e.length:0,s=Math.floor(t.length/2),r=t.length%2?t[s]:(t[s-1]+t[s])/2,o=a=>t.length?+t[Math.ceil(t.length*a)-1].toFixed(2):null;return{samples:e.length,meanMs:i?+i.toFixed(2):null,medianMs:t.length?+r.toFixed(2):null,p95Ms:o(.95),p99Ms:o(.99)}}recordTasks(e){for(let t of e){this.longTaskCount++,this.longTaskMs+=t.duration,this.add(this.longTasks,t.duration);let i=t.startTime-this.createdAt,s=`unknown`;for(let r=this.visibilityHistory.length-1;r>=0;r--)if(this.visibilityHistory[r].atMs<=i){s=this.visibilityHistory[r].state;break}this.taskVisibility[s]++,s===`visible`&&this.add(this.foregroundTasks,t.duration)}}measureVisibility(){let e=performance.now();return this.visibilityMs[this.visibilityState]+=Math.max(0,e-this.visibilityMeasuredAt),this.visibilityMeasuredAt=e,e}visibilityChanged=()=>{let e=this.measureVisibility();this.visibilityState=document.visibilityState,this.visibilityChanges++,this.visibilityHistory.length===64&&this.visibilityHistory.shift(),this.visibilityHistory.push({atMs:e-this.createdAt,state:this.visibilityState})};publish(){this.measureVisibility(),this.renderer.domElement.dataset.sceneProfile=JSON.stringify({frames:this.stats(this.frames),allFrames:this.stats(this.allFrames),foregroundFrames:this.stats(this.foregroundFrames),backgroundFrames:this.stats(this.backgroundFrames),visibility:{visibleMs:+this.visibilityMs.visible.toFixed(2),hiddenMs:+this.visibilityMs.hidden.toFixed(2),transitions:this.visibilityHistory,omittedTransitions:Math.max(0,this.visibilityChanges+1-this.visibilityHistory.length)},session:{elapsedMs:+(performance.now()-this.createdAt).toFixed(2),frameIntervals:this.frameIntervals,averageFps:this.frameMs?+(this.frameIntervals*1e3/this.frameMs).toFixed(2):null,foregroundAverageFps:this.foregroundFrameMs?+(this.foregroundIntervals*1e3/this.foregroundFrameMs).toFixed(2):null},longGaps:{count:this.gaps,retained:this.longGaps},longTasks:{supported:!!this.observer,count:this.longTaskCount,totalMs:+this.longTaskMs.toFixed(2),recent:this.stats(this.longTasks),foreground:this.stats(this.foregroundTasks),visibilityCounts:this.taskVisibility},environment:{browser:navigator.userAgent,viewport:[window.innerWidth,window.innerHeight],dpr:window.devicePixelRatio,visibility:document.visibilityState},cpuRender:this.stats(this.cpu),gpu:this.stats(this.gpu),gpuTimerSupported:!!this.timer,ignoredLongGaps:this.gaps,driver:this.driver,pixelRatio:this.renderer.getPixelRatio(),drawCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,resources:k({},this.renderer.info.memory)})}};function Tt(C,e,t){let i=e.phase+C*e.speed,s=Math.sin(i)*e.radius;t.set(Math.cos(i)*e.radius,-s*Math.sin(e.inclination),s*Math.cos(e.inclination))}var kt=`
  struct NebulaSample {
    float nearFog;
    float farFog;
    float density;
    vec3 light;
  };

  NebulaSample livingNebula(sampler3D noiseTex, vec2 uv, vec2 skyUv, vec2 pointerOffsetUv,
    float aspect, float time, float quality, vec4 chapterWeights, vec4 ripple, vec4 vehicle) {
    vec2 metric = vec2(max(aspect, .0001), 1.0);
    float detail = clamp((quality - .56) / .44, 0.0, 1.0);
    vec2 displacement = vec2(0.0);
    float rippleWeight = 0.0;
    float vehicleWeight = 0.0;

    if (ripple.w > 0.0) {
      vec2 offset = (uv - ripple.xy) * metric;
      float distance = length(offset);
      float front = (distance - ripple.z) / .058;
      float support = max(0.0, 1.0 - front * front);
      rippleWeight = support * support * support * smoothstep(0.0, .035, distance) * ripple.w;
      displacement += offset / max(distance, .001) * rippleWeight * .035;
    }
    if (dot(vehicle.zw, vehicle.zw) > .00000001) {
      float energy = length(vehicle.zw);
      vec2 direction = vehicle.zw / energy;
      vec2 sideways = vec2(-direction.y, direction.x);
      vec2 offset = (uv - vehicle.xy) * metric;
      float along = -dot(offset, direction);
      float t = clamp(along / .32, 0.0, 1.0);
      float rear = 1.0 - t;
      float lateral = dot(offset, sideways) / mix(.030, .083, t);
      float support = max(0.0, 1.0 - lateral * lateral);
      vehicleWeight = smoothstep(0.0, .14, t) * rear * rear * support * support * energy;
      displacement += (-direction * .85 + sideways * lateral * .55) * vehicleWeight * .041;
    }

    vec2 warp = displacement / metric;
    vec2 parallax = skyUv - uv;
    float clock = time * quality;
    vec2 farUv = uv + parallax * .52 + pointerOffsetUv * .25 + warp * .30;
    float farNoise = texture(noiseTex, vec3(farUv * metric * .31 +
      vec2(clock * .006, -clock * .004), .72 + clock * .004)).r;
    // Use the far veil to advect the near filaments within the same two reads.
    float eddy = farNoise - .5;
    vec2 advection = vec2(eddy, eddy * abs(eddy) - .06) * mix(.045, .074, detail);
    vec2 nearUv = uv + parallax * 1.80 + pointerOffsetUv + warp;
    float nearNoise = texture(noiseTex, vec3(nearUv * metric * vec2(.48,.72) +
      advection + vec2(-clock * .013, clock * .009), .37 + clock * .009)).r;

    float farVeil = smoothstep(.24, .86, farNoise);
    float primary = 1.0 - abs(2.0 * nearNoise - 1.0);
    float secondary = 1.0 - abs(farNoise + nearNoise - 1.0);
    float ridge = mix(primary, max(primary, secondary * .82), .35 * detail);
    float filament = smoothstep(.42, .96, ridge);
    float excitation = min(.65, rippleWeight * .45 + vehicleWeight * .55);
    float nearField = filament * filament * mix(.38, 1.0, farVeil) +
      excitation * (.28 + .42 * farVeil);
    float farFog = farVeil * .72;
    float nearFog = min(1.0, nearField * .88);
    float density = 1.0 - (1.0 - farFog) * (1.0 - nearFog);

    // Weights are already nonnegative and continuous along the authored path.
    float total = dot(chapterWeights, vec4(1.0));
    vec4 weights = chapterWeights / max(1.0, total);
    float home = max(0.0, 1.0 - total);
    vec3 veil = vec3(.016,.022,.034) * home +
      vec3(.014,.028,.052) * weights.x + vec3(.012,.034,.042) * weights.y +
      vec3(.025,.020,.048) * weights.z + vec3(.038,.020,.012) * weights.w;
    vec3 filaments = vec3(.042,.058,.088) * home +
      vec3(.036,.074,.132) * weights.x + vec3(.030,.086,.104) * weights.y +
      vec3(.064,.048,.118) * weights.z + vec3(.102,.052,.028) * weights.w;
    vec3 light = veil * farFog + filaments * (nearFog + excitation * .35);
    return NebulaSample(nearFog, farFog, density, (light * .22) / (.22 + light));
  }
`;var Ct=`
  const mat3 ridgeAxes = mat3(
     .80, -.48,  .36,
     .36,  .80,  .48,
    -.48, -.36,  .80
  );
  const mat3 strataAxes = mat3(
    -.36,  .80, -.48,
    -.48, -.36,  .80,
     .80,  .48,  .36
  );

  vec3 planetaryTerrain(sampler3D noiseTex, vec3 normal, vec3 viewDir,
    vec3 sunDir, vec2 spin, float surfaceDetail) {
    vec3 p = vec3(normal.x * spin.x + normal.z * spin.y, normal.y,
                  -normal.x * spin.y + normal.z * spin.x);
    float province = texture(noiseTex, p * .32 + vec3(.13,.47,.29)).r;
    vec3 ridgePoint = (ridgeAxes * p) * .93 + vec3(.61,.19,.73);
    ridgePoint += .09 * (province - .5);
    float ridgeNoise = 2.0 * texture(noiseTex, ridgePoint).r - 1.0;
    float ridge = 1.0 - abs(ridgeNoise);
    ridge *= ridge;
    vec3 strataPoint = strataAxes * p;
    float grain = texture(noiseTex, strataPoint * 2.9 + vec3(.37,.83,.11)).r;
    float fine = .5;
    if (surfaceDetail > .5) {
      fine = texture(noiseTex, strataPoint * 8.3 + vec3(.71,.23,.59)).r;
    }

    float relief = .62 * province + .30 * ridge + .08 * grain;
    float basin = 1.0 - smoothstep(.27,.49,relief + .06 * (grain - .5));
    float weathering = smoothstep(.28,.44,relief) * (1.0 - smoothstep(.54,.72,relief));
    float rust = weathering * smoothstep(.36,.70,.65 * grain + .35 * (1.0 - province));
    float ore = smoothstep(.56,.88,ridge) * smoothstep(.48,.76,relief) *
      smoothstep(.31,.74,.75 * grain + .25 * fine);
    vec3 albedo = mix(vec3(.166,.184,.196), vec3(.050,.066,.082), basin);
    albedo = mix(albedo, vec3(.241,.143,.100), rust * .70);
    albedo = mix(albedo, vec3(.338,.395,.422), ore);
    albedo *= .91 + .17 * grain + .10 * (fine - .5);

    // Vary the slope in the planet frame, then project it onto the tangent plane.
    vec3 slope = (.19 * ridge + .10) * (ridgeAxes * vec3(ridgeNoise, grain - .5, province - .5));
    slope += .15 * (strataAxes * vec3(grain - .5, fine - .5, ridgeNoise));
    slope -= p * dot(p, slope);
    vec3 bumped = p + slope;
    vec3 shadingNormal = normalize(vec3(bumped.x * spin.x - bumped.z * spin.y, bumped.y,
                                        bumped.x * spin.y + bumped.z * spin.x));
    float daylight = dot(normal, sunDir);
    float gate = smoothstep(-.09,.13,daylight);
    float direct = mix(max(0.0,dot(shadingNormal, sunDir)),max(0.0,daylight),.28) * gate;
    float twilight = smoothstep(-.18,.02,daylight) * (1.0 - smoothstep(.02,.22,daylight));
    vec3 halfDir = sunDir + viewDir;
    halfDir *= inversesqrt(max(dot(halfDir,halfDir), .00001));
    float facing = max(0.0,dot(shadingNormal,halfDir));
    float roughLobe = facing * facing;
    roughLobe *= roughLobe;
    float sheen = mix(.007 * roughLobe,.060 * roughLobe * roughLobe,ore) * direct;
    float fill = (.060 + .062 * max(0.0,dot(normal,vec3(0.0,-.6,.8)))) * (.69 + .31 * relief);
    return albedo * (vec3(1.05,.99,.94) * (direct + sheen) +
      vec3(.28,.19,.15) * twilight * .23 + vec3(.62,.80,1.0) * fill);
  }

  vec3 planetaryAir(vec3 tangentNormal, vec3 viewDir, vec3 sunDir,
    float signedAltitude, float surfaceCover, float energy) {
    const float sigma = .135;
    const float scaleHeight = .023;
    float depth = clamp(-signedAltitude,0.0,1.0);
    float muV = sqrt(depth * (2.0 - depth));
    // The near column has the same limit on both sides of the horizon.
    float nearColumn = signedAltitude <= 0.0
      ? inversesqrt(muV * muV + sigma * sigma)
      : exp(-min(signedAltitude / scaleHeight, 40.0)) / sigma;
    float cover = clamp(surfaceCover,0.0,1.0);
    float column = nearColumn * (2.0 - cover);
    float viewLight = dot(viewDir,sunDir);
    float muS = (1.0 - depth) * dot(tangentNormal,sunDir) + muV * viewLight;
    float day = smoothstep(-.14,.18,muS);
    float twilight = smoothstep(-.23,-.02,muS) * (1.0 - smoothstep(-.02,.22,muS));
    float rayleigh = .55 + .45 * viewLight * viewLight;
    const float g = .55;
    float denom = max(1.0 + g * g + 2.0 * g * viewLight,.08);
    float mie = .14 * (1.0 - g * g) / (denom * sqrt(denom));
    vec3 opticalDepth = (vec3(.015,.029,.054) * rayleigh + vec3(.012,.013,.015) * mie) * column;
    vec3 scatter = (1.0 - exp(-opticalDepth)) * day * .46;
    float warmColumn = 1.0 - exp(-.055 * column);
    vec3 edge = vec3(.124,.060,.028) * warmColumn * twilight;
    vec3 airglow = vec3(.0010,.0016,.0030) * (sigma * nearColumn);
    float excitation = clamp(energy,0.0,1.0) * smoothstep(.24,.95,sigma * nearColumn);
    vec3 ionGlow = vec3(.024,.064,.101) * excitation * (.43 + .57 * day);
    float reach = smoothstep(-.32,-.10,signedAltitude) *
      (1.0 - smoothstep(.097,.17,signedAltitude));
    return (scatter + edge + airglow + ionGlow) * reach;
  }
`;var Ue=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;var ue=[21,3.6,-129];var ie=[13.6,1,-63.5];var Ce=[.24,.86,.46];var Ne=`
  uniform vec3 uEye;
  uniform mat3 uBasis;
  uniform float uAspect;
  uniform float uJourney;
  uniform float uPortrait;
  uniform float uLens;
  uniform float uTransit;
  uniform float uHandoff;
  uniform float uPlanetVisibility;
  uniform vec4 uWorld;
  uniform vec2 uTilt;
  const vec3 planet = vec3(${ie.map(C=>C.toFixed(1)).join(`, `)});
  const float planetRadius = 7.7;
  const vec3 beacon = vec3(${ue.map(C=>C.toFixed(1)).join(`, `)});

`;var Ht=`
  // Sub-degree rotations use a first-order basis without re-rendering the volume.
  vec3 turnView(vec3 ray, vec2 angle) {
    return ray + vec3(-angle.x * ray.z, angle.y * ray.z, dot(ray.xy, vec2(angle.x, -angle.y)));
  }
  vec2 viewSlope() { return vec2(uAspect * uLens, uLens); }
`;var At=`
  vec2 relayPoint(vec3 ray, float setback) {
    float distance = (beacon.z + setback - uEye.z) / min(ray.z, -0.01);
    vec2 p = uEye.xy + ray.xy * distance - beacon.xy;
    return (p + vec2(-uPortrait * 0.68, uPortrait * 6.2)) *
      (1.0 + uPortrait * vec2(0.21, 0.43));
  }

  // Layered, inclined annular reactor. Each ring is projected at its own depth.
  vec2 reactorPlane(vec3 ray, float setback) {
    vec2 p = relayPoint(ray, setback) - vec2(0.0, 0.8);
    const float c = 0.965926, sn = 0.258819;
    return vec2(c * p.x + sn * p.y, -sn * p.x + c * p.y) * vec2(1.12, 0.98);
  }

`;var Lt=`
  precision highp sampler3D;
  uniform sampler3D uNoise;
  uniform float uBeacon;
  uniform float uSurfaceTime;
  uniform vec4 uRingTransfer;
  uniform vec4 uOrbitalFront;
  uniform vec4 uMoon;
  uniform vec2 uPlanetSpin;
  varying vec2 vUv;
  ${Ne}
  ${At}
  ${Ct}

  const vec3 planetSun = normalize(vec3(-.62,.59,-.35));

  float field(vec3 point) {
    return texture(uNoise, point).r;
  }

  float dustDensity(vec3 point) {
    vec3 warp = vec3(
      field(point * 0.009 + vec3(0.4, 0.1, 0.0)),
      field(point * 0.014 + vec3(0.0, 0.5, 0.2)),
      field(point * 0.013 + vec3(0.1, 0.2, 0.6))
    ) - 0.5;
    vec3 q = point + warp * 7.0;
    float medium = field(q * 0.033);
    q += (medium - 0.5) * vec3(2.5, 3.1, 1.7);
    float fine = field(q * 0.089 + vec3(0.37, 0.18, 0.46));
    float detail = medium * 0.67 + fine * 0.28;
    #if STEPS > 15
      detail += field(q * 0.20) * 0.05;
    #else
      detail += fine * 0.05;
    #endif
    return detail;
  }

  // Keep the cached volume atmospheric. The reactor's precise mechanical
  // silhouette is drawn in the full-resolution composite, not this low-res pass.
  vec3 relay(vec3 ray, vec3 sky) {
    vec2 p = reactorPlane(ray, -1.0);
    float r = length(p);
    float ambient = exp(-dot(p * vec2(0.105, 0.092), p * vec2(0.105, 0.092)));
    float rim = exp(-abs(r - 8.0) * 0.53);
    float core = exp(-dot(p * vec2(0.38, 0.18), p * vec2(0.38, 0.18)));
    return sky + vec3(0.064, 0.025, 0.009) * ambient +
      vec3(0.037, 0.014, 0.004) * rim + vec3(0.028, 0.010, 0.003) * core;
  }

  // An open, atmospheric gallery: no walls, floor or ceiling geometry.
  // Two broad dust sheets give the floating screens depth without competing
  // with their screenshots or with the editorial text on the left.
  vec3 galleryVoid(vec2 uv) {
    vec2 p = (uv - vec2(mix(0.70, 0.51, uPortrait), 0.49)) * vec2(uAspect, 1.0);
    float broad = field(vec3(p * vec2(0.18, 0.27) + vec2(0.31, 0.47), 0.36));
    float wisps = field(vec3(p * vec2(0.39, 0.58) + vec2(broad * 0.06, 0.19), 0.68));
    float clouds = smoothstep(0.25, 0.78, broad * 0.70 + wisps * 0.30);
    vec2 spread = p * vec2(1.22, 1.72);
    float halo = exp(-dot(spread, spread));
    float curve = p.y + p.x * 0.25 - (broad - 0.5) * 0.32 + 0.16;
    float ribbon = exp(-curve * curve * 13.0) * exp(-p.x * p.x * 1.55);
    vec3 shade = vec3(0.0011, 0.0017, 0.0031);
    shade += vec3(0.0042, 0.0084, 0.0145) * halo * (0.38 + clouds * 0.62);
    shade += vec3(0.0034, 0.0087, 0.0124) * ribbon * clouds;
    return shade;
  }

  void main() {
    vec2 screen = vUv * 2.0 - 1.0;
    vec3 ray = normalize(uBasis * vec3(screen.x * uAspect * uLens, screen.y * uLens, 1.0));
    vec3 toPlanet = planet - uEye;
    float along = dot(toPlanet, ray);
    float impact = sqrt(max(0.0, dot(toPlanet, toPlanet) - along * along));
    float flyby = along > 0.0 ? uPlanetVisibility : 0.0;
    float disc = 1.0 - smoothstep(planetRadius - .085, planetRadius + .085, impact);
    float cover = disc * flyby;
    float hit = cover > 0.001
              ? along - sqrt(max(0.0, planetRadius * planetRadius - impact * impact)) : 80.0;
    float warmFacing = max(0.0, dot(normalize(beacon - uEye), ray));
    // The beacon sits far past the density sheets. Integrate its angular lobe once per ray.
    vec3 scattering = vec3(0.13, 0.048, 0.012) * pow(warmFacing, 22.0);

    // The arrival folds, the bridge of thin dust, and the distant lane are
    // bounded in world space. Looking away can leave them entirely behind.
    vec3 energy = vec3(0.0);
    float transmission = 1.0;
    float stepSize = mix(46.0, clamp(hit - 1.1, 2.0, 46.0), cover) / float(STEPS);
    for (int i = 0; i < STEPS; i++) {
      float distance = 1.1 + (float(i) + 0.44) * stepSize;
      vec3 p = uEye + ray * distance;
      float arrivalZ = (p.z + 19.0) / 13.5;
      float arrivalX = (p.x - 7.0) / 17.0;
      float arrival = exp(-dot(vec2(arrivalX, arrivalZ), vec2(arrivalX, arrivalZ)) * 1.25);
      float laneZ = (p.z + 81.0) / 13.0;
      float laneX = (p.x - 3.0) / 21.0;
      float lane = exp(-dot(vec2(laneX, laneZ), vec2(laneX, laneZ)) * 1.4);
      float bridge = exp(-abs(p.z + 47.0) * 0.055) * (0.12 + uHandoff * 0.14);
      if (arrival + lane + bridge < 0.035) continue;

      float grain = dustDensity(p);
      float curl = p.x - 5.5 + (grain - 0.5) * 6.9;
      float valley = p.y + 2.4 - 0.032 * curl * curl - (p.z + 15.0) * 0.23 + curl * 0.16;
      float ribbon = exp(-abs(valley) * (0.59 + grain * 0.66));
      float ridge = exp(-abs(valley - 1.55 + grain * 1.88) * 1.52);
      float dustLane = 1.0 - exp(-abs(valley + 0.46 + grain * 1.35) * 2.9) * 0.81;
      float sheet = arrival * (ribbon * dustLane + ridge * 0.64) + bridge * ribbon;
      if (lane > 0.001) {
        float filament = exp(-abs(p.y + p.x * 0.28 - sin(p.z * 0.23) * 2.7 + grain * 2.2) * 0.72);
        sheet += lane * filament * 0.62;
      }
      float knots = smoothstep(0.34, 0.69, grain);
      float density = sheet * (0.008 + knots * 0.17) * stepSize;
      density *= 1.0 - smoothstep(hit - 0.45, hit + 0.45, distance) * cover;
      float extinction = density + sheet * smoothstep(0.5, 0.75, grain) * stepSize * 0.19;
      vec3 nearTint = mix(vec3(0.027, 0.046, 0.14), vec3(0.11, 0.27, 0.39), knots);
      vec3 cold = mix(vec3(0.022, 0.028, 0.10), vec3(0.10, 0.17, 0.30), knots);
      vec3 tint = mix(cold, nearTint, arrival / max(0.001, arrival + lane + bridge));
      tint += uHandoff * bridge * vec3(0.10, 0.25, 0.36);
      float rimLight = smoothstep(-8.0, 19.0, p.x) * smoothstep(-0.4, 1.3, valley);
      tint += arrival * ridge * mix(vec3(0.04, 0.17, 0.22), vec3(0.54, 0.22, 0.09), rimLight);
      tint += scattering * (lane * 0.55 + ridge * arrival);
      energy += tint * density * transmission;
      transmission *= exp(-extinction);
    }

    if (hit < 80.0) {
      vec3 normal = normalize(uEye + ray * hit - planet);
      #if STEPS > 15
        const float detail = 1.0;
      #else
        const float detail = 0.0;
      #endif
      energy += planetaryTerrain(uNoise, normal, -ray, planetSun, uPlanetSpin, detail) * transmission * cover * .61;
    }
    if (flyby > 0.0) {
      float altitude = impact / planetRadius - 1.0;
      if (altitude > -.34 && altitude < .18) {
        vec3 tangentNormal = (ray * along - toPlanet) / impact;
        float orbitalReach = smoothstep(.28,.96,dot(tangentNormal, uOrbitalFront.xyz) / 9.7);
        float excitation = orbitalReach * uOrbitalFront.w;
        energy += planetaryAir(tangentNormal, -ray, planetSun, altitude, disc, excitation) * transmission * flyby;
      }
      // Intersect the real ring plane and compare against the surface depth.
      vec3 axis = normalize(vec3(${Ce.join(`, `)}));
      float planeFacing = dot(ray, axis);
      float orbitDepth = abs(planeFacing) > .001 ? dot(toPlanet, axis) / planeFacing : -1.0;
      if (orbitDepth > 0.0 && orbitDepth < 128.0 && (cover < 0.01 || orbitDepth < hit)) {
        vec3 ringPoint = ray * orbitDepth - toPlanet;
        float radial = length(ringPoint);
        if (radial > 8.25 && radial < 12.90) {
          float shelf = smoothstep(8.25, 8.85, radial) * (1.0 - smoothstep(10.55, 10.86, radial));
          float skirt = smoothstep(10.92, 11.12, radial) * (1.0 - smoothstep(11.85, 12.20, radial));
          float rimDust = 1.0 - smoothstep(.03, .19, abs(radial - 12.55));
          float strata = .82 + .12 * sin(radial * 15.0) + .06 * sin(radial * 27.0 + 1.6);
          float density = (shelf * .73 + skirt * .58 + rimDust * .22) * strata;
          // Two azimuthal waves shear slowly with radius, without placing extra particles.
          float ringX = abs(ringPoint.x) < .0001 ? .0001 : ringPoint.x;
          float sector = atan(ringPoint.z, ringX);
          float drift = uSurfaceTime * (.12 + (12.9 - radial) * .035);
          float stream = sin(9.0 * (sector - drift) + radial * 2.7);
          float eddy = .86 + .10 * stream + .04 * sin(21.0 * (sector - drift) - radial * 7.2);
          float towardSun = dot(ringPoint, planetSun);
          float shadow = step(towardSun, 0.0) *
            (1.0 - smoothstep(55.0, 65.0, dot(ringPoint, ringPoint) - towardSun * towardSun));
          float sideLight = smoothstep(-.28, .73, towardSun / radial);
          vec3 ore = mix(vec3(.070,.105,.152), vec3(.205,.156,.101), sideLight);
          vec3 receiver = ringPoint - uRingTransfer.xyz;
          float receiving = (1.0 - smoothstep(.15, 10.0, dot(receiver, receiver))) * uRingTransfer.w;
          float alongOrbit = dot(ringPoint, uOrbitalFront.xyz) / (radial * 9.7);
          float front = smoothstep(.94,.999,alongOrbit) *
            (1.0 - smoothstep(.60,1.95,abs(radial - 9.7))) * uOrbitalFront.w;
          ore += vec3(.080,.17,.21) * (receiving * .54 + front * (.52 + .22 * stream));
          energy += ore * density * (.30 + sideLight * .70) * eddy
            * (1.0 - shadow * .76) * flyby * transmission;
        }
      }
      vec3 moon = uMoon.xyz - uEye;
      float moonAlong = dot(moon, ray);
      float moonDistance2 = max(0.0, dot(moon, moon) - moonAlong * moonAlong);
      if (moonAlong > 0.0 && moonDistance2 < uMoon.w * uMoon.w) {
        float moonHit = moonAlong - sqrt(max(0.0, uMoon.w * uMoon.w - moonDistance2));
        if (moonHit > 0.0 && (cover < .01 || moonHit < hit)) {
          vec3 moonNormal = normalize(ray * moonHit - moon);
          float facets = field(moonNormal * .30 + .31);
          float lit = smoothstep(-.14, .80, dot(moonNormal, planetSun));
          vec3 lunarTint = mix(vec3(.047,.062,.080),vec3(.29,.26,.23),lit * (.60 + .40 * facets));
          float coverage = 1.0 - smoothstep(uMoon.w - .12,uMoon.w,sqrt(moonDistance2));
          energy = mix(energy,lunarTint * transmission,coverage * flyby);
        }
      }
    }

    // A warm point in the arrival cloud introduces the closing beacon's palette.
    vec3 sunStation = mix(vec3(16.0, 18.5, -51.0), vec3(7.0, 6.0, -51.0), uPortrait);
    float arrivalFacing = max(0.0, dot(normalize(sunStation - uEye), ray));
    float arrivalLight = (pow(arrivalFacing, 22500.0) * 1.6 + pow(arrivalFacing, 165.0) * 0.18)
                         * (1.0 - smoothstep(0.25, 0.75, uJourney));
    energy += vec3(1.0, 0.41, 0.10) * arrivalLight * transmission;

    float angle = 1.0 - warmFacing;
    energy += vec3(0.58, 0.19, 0.064) * exp(-angle * 180.0) * 0.02 * transmission;
    if (uBeacon > 0.0) energy = mix(energy, relay(ray, energy), uBeacon);
    // One close fold crosses the viewing frustum as the camera clears the Home cloud.
    // Its intersection is in world units, so it expands and slips past on either scroll direction.
    if (uTransit > 0.0) {
      float nearDepth = (-23.0 - uEye.z) / min(-0.12, ray.z);
      if (nearDepth > 0.8 && nearDepth < 20.0) {
        vec3 nearPoint = uEye + ray * nearDepth;
        float fold = nearPoint.y + 0.9 + nearPoint.x * 0.42
                   + (field(nearPoint * 0.08) - 0.5) * 2.4;
        float reach = uTransit * smoothstep(0.8, 3.2, nearDepth)
                    * exp(-abs(nearPoint.x - 5.0) * 0.18);
        energy *= 1.0 - reach * 0.83 * (1.0 - smoothstep(-1.4, 0.7, fold));
        energy += vec3(0.012, 0.15, 0.16) * reach * exp(-abs(fold) * 0.78) * 0.43;
      }
    }
    vec3 night = vec3(0.00057, 0.00076, 0.00124);
    float veil = mix(mix(0.38, 1.0, smoothstep(0.02, 0.66, vUv.x)),
                     mix(0.42, 1.0, 1.0 - smoothstep(0.38, 0.98, vUv.y)), uPortrait);
    float quiet = 1.0 - 0.29 * smoothstep(2.50, 2.98, uJourney);
    float textShade = 1.0 - 0.84 * uPortrait * flyby * smoothstep(0.35, 0.84, vUv.y);
    float gallery = smoothstep(0.62, 0.98, uJourney) * (1.0 - smoothstep(1.07, 1.59, uJourney));
    if (gallery > 0.0) energy = mix(energy, galleryVoid(vUv) + energy * 0.36, gallery);
    vec3 exposed = (energy * veil * quiet * textShade + night)
                 * (1.0 - 0.28 * smoothstep(0.59, 1.46, length(screen)));
    gl_FragColor = vec4(sqrt(1.0 - exp(-exposed * 1.09)), 1.0);
  }
`;var Vt=`
  uniform sampler2D uNebula;
  precision highp sampler3D;
  uniform sampler3D uNoise;
  uniform float uBeacon;
  uniform vec3 uAir;
  uniform vec3 uSceneResponse;
  uniform float uReactorTransfer;
  uniform vec4 uEnergyRipple;
  uniform vec4 uVehicleWake;
  uniform vec3 uPointer;
  uniform vec3 uWake;
  uniform vec3 uExhibitTone;
  uniform float uMotionScale;
  uniform float uTime;
  varying vec2 vUv;
  ${Ne}
  ${At}
  ${Ht}

  float annularMask(float r, float inner, float outer, float aa) {
    return smoothstep(inner - aa, inner + aa, r) *
      (1.0 - smoothstep(outer - aa, outer + aa, r));
  }

  vec3 refineReactor(vec3 color, vec2 front, vec2 back, float time, float response, float transfer) {
    // The rail and chassis sit at separate projected depths within the casing.
    vec2 rail = mix(back, front, .78);
    vec2 rear = mix(back, front, .18);
    float r = length(front);
    float railRadius = length(rail);
    float rearRadius = length(rear);
    // Evaluate derivatives before the per-pixel cull, with a bounded subpixel fringe.
    float aa = clamp(.5 * fwidth(r), .008, .085);
    float railAA = clamp(.5 * fwidth(railRadius), .008, .085);
    float rearAA = clamp(.5 * fwidth(rearRadius), .008, .085);
    if (r < 6.12 - aa || r > 8.82 + aa) return color;

    float angle = atan(front.y, (front.x < 0.0 ? -1.0 : 1.0) * max(abs(front.x), .0001));
    vec2 radial = front / r;
    float key = .5 + .5 * dot(radial, vec2(-.62,.7846));
    float sweep = key * key;

    float chassis = annularMask(rearRadius, 6.30, 8.82, rearAA);
    vec3 rearMetal = mix(vec3(.037,.042,.051), vec3(.112,.130,.151), key);
    rearMetal += vec3(.075,.082,.092) * annularMask(rearRadius, 8.54, 8.70, rearAA) * key;
    vec3 metal = mix(rearMetal * .70, rearMetal, chassis);

    // Seam width is measured along the circumference, independent of segment count.
    float sector = abs(fract(angle * (8.0 / 6.2831853) + .035) - .5);
    float seam = (.5 - sector) * r * (6.2831853 / 8.0);
    float cover = smoothstep(.049 - aa, .089 + aa, seam);
    float recess = annularMask(r, 7.00, 8.25, aa);
    float outerBevel = annularMask(r, 8.29, 8.52, aa);
    float innerBevel = annularMask(r, 6.76, 6.92, aa);
    float chamfer = (1.0 - smoothstep(.085, .20, seam)) * recess;
    vec3 graphite = mix(vec3(.052,.063,.077), vec3(.138,.155,.174), sweep);
    graphite *= 1.0 - recess * .20;
    graphite += vec3(.20,.218,.230) * (outerBevel * .84 + innerBevel * .54 + chamfer * .32) * (.26 + .74 * key);
    metal = mix(metal, graphite, annularMask(r, 6.71, 8.60, aa) * cover);

    float collar = annularMask(r, 6.12, 6.45, aa);
    float collarBevel = annularMask(r, 6.20, 6.31, aa);
    vec3 titanium = vec3(.082,.086,.090) + vec3(.21,.20,.18) * (collarBevel * .48 + sweep * .63);
    metal = mix(metal, titanium, collar);
    float track = annularMask(railRadius, 6.48, 6.61, railAA);
    float phase = fract(time * .23) * 6.2831853;
    float harmonic = .5 + .5 * cos(3.0 * angle - phase);
    float railEnergy = .24 + .24 * response + (.14 + .18 * harmonic) * transfer;
    vec3 amber = vec3(.92,.52,.22);
    float bounce = annularMask(railRadius, 6.36, 6.78, railAA);
    metal += amber * (track * railEnergy + bounce * (.027 + .04 * transfer));

    return mix(color, metal, annularMask(r, 6.12, 8.82, aa));
  }

  vec3 relayLight(vec3 ray, vec2 disturbance, float time) {
    vec2 p = relayPoint(ray, -1.0) - vec2(0.0, 0.8);
    float r = length(reactorPlane(ray, 1.0));
    float aperture = 1.0 - smoothstep(5.55, 6.05, r);
    if (aperture <= 0.0) return vec3(0.0);
    float y = p.y + clamp(disturbance.y * 3.5, -0.35, 0.35);
    float x = p.x + clamp(disturbance.x * 5.0, -0.48, 0.48);
    float height = clamp((y + 5.7) / 11.4, 0.0, 1.0);
    float envelope = smoothstep(-5.8, -4.7, y) * (1.0 - smoothstep(4.2, 5.8, y));
    float rising = y - time * 3.1;
    float broad = texture(uNoise, vec3(x * 0.18 + 0.34, rising * 0.075, 0.43)).r;
    float fine = texture(uNoise, vec3(x * 0.39 + broad * 0.12, (y - time * 4.4) * 0.14, 0.68)).r;
    float curl = texture(uNoise, vec3(0.21, (y - time * 2.2) * 0.11, 0.82)).r;
    float drift = (curl - 0.5) * (0.42 + height * 0.84) + sin(y * 0.82 - time * 1.9) * 0.16;
    float across = x - drift;
    float width = mix(1.36, 0.46, height) * (0.76 + broad * 0.54);
    float turbulence = smoothstep(0.25, 0.77, broad * 0.62 + fine * 0.38);
    float pulse = 0.88 + 0.12 * sin(time * 2.4 + broad * 3.0);
    float body = exp(-pow(abs(across) / max(width, 0.12), 1.65)) * envelope;
    float hot = exp(-pow(abs(across) / max(width * 0.39, 0.12), 1.7)) * envelope;
    float tongue = exp(-abs(across + sin(rising * 1.45 + curl * 3.1) * width * 0.65) * 3.2)
      * smoothstep(0.34, 0.84, fine) * envelope;
    float haze = exp(-abs(across) * 0.52 - abs(y) * 0.14) * (0.035 + turbulence * 0.065);
    vec3 flame = vec3(0.88, 0.24, 0.045) * body * (0.13 + turbulence * 0.24);
    flame += vec3(1.0, 0.66, 0.29) * hot * (0.12 + turbulence * 0.32);
    flame += vec3(1.0, 0.84, 0.56) * tongue * 0.16;
    vec2 cells = vec2((x - drift * 0.55) * 1.9, (y - time * 3.7) * 1.35);
    vec2 id = floor(cells);
    float seed = fract(sin(dot(id, vec2(17.17, 51.73))) * 13221.7);
    vec2 point = fract(cells) - vec2(0.22 + seed * 0.55, 0.2 + fract(seed * 4.7) * 0.6);
    float ember = 1.0 - smoothstep(0.035, 0.145, length(point * vec2(1.55, 0.63)));
    ember *= step(0.58, seed) * exp(-abs(x) * 0.88) * envelope * (0.20 + seed * 0.36);
    flame += vec3(1.0, 0.72, 0.34) * ember;
    return (flame * (pulse + uSceneResponse.z * .32 + uReactorTransfer * .22) +
      vec3(1.0, 0.47, 0.16) * haze) * aperture;
  }

  ${kt}

  void main() {
    vec2 metric = vec2(uAspect, 1.0);
    vec2 fromPointer = (vUv - uPointer.xy) * metric;
    float radius = length(fromPointer);
    float reach = 1.0 - smoothstep(0.018, mix(0.132, 0.218, uWake.z), radius);
    float home = max(0.0, 1.0 - dot(uWorld, vec4(1.0)));
    float pulse = reach * reach * uPointer.z * uWake.z * (1.0 - uWorld.z * 0.23);
    vec2 flow = vec2(
      uAir.x * (vUv.y - 0.36) + uAir.z * (vUv.x * vUv.y - 0.25),
      uAir.y * (vUv.x - 0.44)
    );
    vec2 wake = (uWake.xy * 0.16 - fromPointer * 0.86) * pulse / metric;
    vec2 slope = viewSlope();
    vec3 sightline = turnView(vec3((vUv * 2.0 - 1.0) * slope, 1.0), uTilt);
    vec2 skyUv = sightline.xy / (slope * sightline.z) * 0.5 + 0.5;
    vec3 color = texture2D(uNebula, skyUv + home * (flow * 0.068 * uMotionScale - wake * 0.48)).rgb;
    float highlight = smoothstep(0.22, 0.64, max(color.r, color.g));
    float lightSide = mix(smoothstep(0.28, 0.83, vUv.x), 1.0 - smoothstep(0.30, 0.79, vUv.y), uPortrait);
    vec3 shade = mix(vec3(0.39, 0.43, 0.56), vec3(0.85, 0.90, 1.0), lightSide);
    color *= mix(vec3(0.86, 0.90, 1.0), shade, home);
    color += highlight * vec3(0.030, 0.014, 0.003) * mix(1.0, lightSide, home);

    // Only the drifting sheets use the ripple and vehicle wake. The authored
    // cached sky, planet and relay keep their existing projection.
    vec2 depthShift = (skyUv - vUv) * metric * (1.0 + (1.0 - home) * 0.26);
    float t = uTime * uMotionScale;
    NebulaSample nebula = livingNebula(uNoise, vUv, skyUv, wake, uAspect, uTime, uMotionScale,
      uWorld, uEnergyRipple, uVehicleWake);
    float nearFog = nebula.nearFog;
    float farFog = nebula.farFog;
    float density = nebula.density;
    float right = smoothstep(0.16, 0.83, vUv.x);
    float floor = 1.0 - smoothstep(0.12, 0.57, vUv.y);
    float atlas = smoothstep(0.05, 0.27, vUv.x) * (1.0 - smoothstep(0.49, 0.68, vUv.x)) * floor;
    float pockets = home * (right * 0.75 + floor * 0.28) + uWorld.x * (floor * 0.82 + right * 0.19) +
      uWorld.y * right * floor * 0.92 + uWorld.z * (atlas * 1.44 + floor * right * 0.28) +
      uWorld.w * (right * 0.36 + floor * 0.57);
    float edge = smoothstep(0.022, 0.079, radius);
    float crossing = uTransit + uHandoff * .6;
    color *= 1.0 - density * pockets * .035;
    // Shape the key light around the exhibit. Leave the reading lane in graphite.
    vec2 key = (vUv - vec2(mix(.76,.53,uPortrait),mix(.5,.27,uPortrait))) * metric;
    float pool = 1.0 - smoothstep(.08,.68,length(key));
    color *= 1.0 - home * (.58 - .42 * pool) - .38 * uWorld.w;
    color += home * pool * pool * mix(vec3(.028,.067,.093),vec3(.126,.063,.029),smoothstep(-.2,.32,key.y));
    color += nebula.light * (.16 + pockets * (.64 + crossing * .14));
    color += vec3(.10,.145,.208) * pulse * (.22 + edge * .31) * mix(.48,1.0,nearFog);
    float gallery = uWorld.x;
    if (gallery > 0.0) {
      // Project-colored atmospheric light, not architectural lighting.
      vec2 pocket = (skyUv - vec2(mix(0.71, 0.5, uPortrait), 0.48)) * metric;
      pocket += vec2(uAir.x * 0.026, uAir.y * 0.018) * uMotionScale + depthShift * 0.35;
      vec2 spread = pocket * vec2(1.52, 2.38);
      float halo = exp(-dot(spread, spread));
      float cloud = smoothstep(0.28, 0.78, nearFog * 0.65 + farFog * 0.35);
      float ribbonY = pocket.y + pocket.x * 0.24 + (farFog - 0.5) * 0.28;
      float ribbon = exp(-ribbonY * ribbonY * 19.0) * exp(-pocket.x * pocket.x * 1.7);
      color += gallery * (
        (vec3(0.010, 0.016, 0.024) + uExhibitTone * 0.105) * halo * (0.36 + cloud * 0.64) +
        uExhibitTone * (0.023 + uSceneResponse.x * .045) * ribbon * cloud
      );
    }
    if (uPlanetVisibility > .0 && pulse > .01) {
      vec3 toward = planet - uEye;
      vec3 ray = normalize(uBasis * sightline);
      vec3 offset = cross(toward, ray);
      float limb = abs(length(offset) - planetRadius);
      float airglow = 1.0 - smoothstep(.06, 1.1, limb);
      color += vec3(.030,.18,.22) * airglow * pulse * uPlanetVisibility;
    }
    if (uWorld.z > .0) {
      float filament = abs((vUv.y - .25) + (vUv.x - .5) * (uSceneResponse.y - 1.0) * .23 +
        (nearFog - .5) * .12);
      float thread = 1.0 - smoothstep(.004, .065, filament);
      color += vec3(.065,.16,.24) * thread * atlas * uWorld.z * (.18 + uSceneResponse.z * .46);
    }
    if (uBeacon > 0.0) {
      vec3 ray = uBasis * sightline;
      vec3 reactor = refineReactor(color, reactorPlane(ray, 1.0), reactorPlane(ray, -1.8),
        t, uSceneResponse.z, uReactorTransfer);
      reactor *= vec3(1.10,.97,.86);
      reactor += .68 * relayLight(ray, wake, t);
      color = mix(color, reactor, uBeacon);
    }
    if (uEnergyRipple.w > 0.0) {
      float distance = length((vUv - uEnergyRipple.xy) * metric);
      float front = 1.0 - smoothstep(.002,.019,abs(distance - uEnergyRipple.z));
      vec3 rippleTint = mix(vec3(.55,.29,.13), vec3(.19,.44,.62), clamp(uWorld.x + uWorld.y + uWorld.z,0.0,1.0));
      color += rippleTint * front * uEnergyRipple.w * (.074 + .15 * density);
    }
    float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    gl_FragColor = vec4(color + (grain - 0.5) * 0.006, 1.0);
  }
`;var Ft=`
  attribute vec3 aStar;
  uniform float uPixelRatio;
  uniform float uSpeed;
  uniform float uTime;
  uniform vec3 uPointer;
  uniform vec3 uWake;
  varying vec4 vStar;
  varying vec2 vDirection;
  ${Ne}
  ${Ht}
  void main() {
    float phase = dot(position, vec3(0.071, 0.15, 0.094));
    float nearDust = aStar.z * aStar.z;
    // The far field barely drifts while closer dust follows a separate, faster current.
    float current = 1.24 + uWorld.y * .15 + uWorld.z * .08 - uWorld.w * .24;
    vec3 local = position - uEye + vec3(
      sin(uTime * 0.19 + phase), cos(uTime * 0.14 - phase), sin(uTime * 0.11 + phase)
    ) * mix(0.065, current, nearDust);
    vec3 look = local * uBasis;
    vec2 slope = viewSlope();
    // Dust receives additional depth-dependent travel. Distant stars mostly
    // inherit the small change in viewing angle.
    look.xy -= vec2(-uTilt.x, uTilt.y) * (0.6 + nearDust * 5.2);
    look = turnView(look, -uTilt);
    vec2 projected = look.xy / (max(0.12, look.z) * slope);
    if (aStar.y > 0.56 && aStar.z > 0.4 && look.z > 1.7) {
      float phaseOrbit = phase + uTime * 0.12;
      vec2 orbit = vec2(cos(phaseOrbit), sin(phaseOrbit));
      vec2 galleryDust = vec2(0.40 + orbit.x * 0.58, -0.06 + orbit.y * 0.35 - orbit.x * 0.14);
      vec2 orbitDust = vec2(0.58 + orbit.x * 0.60, 0.23 + orbit.y * 0.26 - orbit.x * 0.19);
      vec2 atlas = vec2(-0.37 + orbit.x * 0.40, -0.18 + orbit.y * 0.20 + orbit.x * 0.13);
      vec2 relay = vec2(0.43 + orbit.x * 0.22, -0.24 + orbit.y * 0.42);
      projected += (galleryDust - projected) * uWorld.x * 0.13 + (orbitDust - projected) * uWorld.y * 0.14 +
        (atlas - projected) * uWorld.z * 0.38 + (relay - projected) * uWorld.w * 0.26;
    }
    vec2 metric = vec2(uAspect, 1.0);
    vec2 fromPointer = (projected * 0.5 + 0.5 - uPointer.xy) * metric;
    float push = 1.0 - smoothstep(0.015, mix(0.14, 0.26, uWake.z), length(fromPointer));
    push *= push * uPointer.z * nearDust * uWake.z;
    projected += (fromPointer * 1.22 + uWake.xy * 0.25) * push / metric;
    float radial = length(projected);
    float entry = smoothstep(1.7, 6.3, look.z);
    float edge = 1.0 - smoothstep(0.77, 1.31, radial * 0.82);
    float band = max(uTransit, smoothstep(2.13, 2.88, uJourney) * (1.0 - smoothstep(3.2, 3.76, uJourney)));
    float distanceFade = aStar.z > 0.85 ? mix(0.50, 1.0, band) : 1.0;
    vec3 toPlanet = planet - uEye;
    vec3 ray = normalize(local);
    float along = dot(toPlanet, ray);
    float cover = dot(toPlanet, toPlanet) - along * along;
    float occ = along > 0.0 && along < length(local) && cover < planetRadius * planetRadius
                ? uPlanetVisibility : 0.0;
    float streak = abs(uSpeed) * (0.17 + band * 0.75) * aStar.z
                 * (1.0 - smoothstep(12.0, 57.0, look.z)) * smoothstep(0.17, 0.82, radial);
    vec2 axis = projected * vec2(uAspect, -1.0) + vec2(0.0001, 0.0);
    vDirection = normalize(axis);
    float breath = 0.94 + sin(phase + uTime * 0.30) * 0.06 + push * 0.29;
    float gallery = smoothstep(0.68, 0.99, uJourney) * (1.0 - smoothstep(1.08, 1.56, uJourney));
    float finale = smoothstep(3.36, 4.0, uJourney);
    vStar = vec4(aStar.x * entry * edge * distanceFade * (1.0 - occ) * breath *
                 (1.0 - gallery * mix(0.38, 0.18, nearDust)) * (1.0 - finale * mix(0.65, 0.22, nearDust)),
                 aStar.y, aStar.z, streak);
    float size = 1.05 + aStar.y * 4.1 + aStar.z * 6.7 / max(look.z, 3.0);
    gl_PointSize = uPixelRatio * (size + streak * 11.0);
    gl_Position = vec4(projected, look.z > 0.0 ? 0.9997 : 2.0, 1.0);
    if (gl_VertexID == 0 && uPortrait < 0.24) {
      // One existing vertex becomes a brief trace with a seeded interval.
      float cycle = floor(uTime / 23.0);
      float seed = fract(sin((cycle + 3.0) * 43.19) * 7438.12);
      float age = mod(uTime, 23.0) - (4.0 + 14.0 * seed);
      if (age > 0.0 && age < 0.95) {
        vec2 origin = vec2(0.72, 0.72 - 0.09 * seed);
        origin = mix(origin, vec2(-0.38, -0.54), uWorld.z);
        origin.y += uWorld.x * 0.065 - uWorld.w * 0.29;
        vec2 direction = normalize(vec2(-0.82, -0.36 + seed * 0.21));
        vec3 point = turnView(vec3((origin + direction * age * 0.22) * slope, 1.0), -uTilt);
        gl_Position = vec4(point.xy / (point.z * slope), 0.9998, 1.0);
        gl_PointSize = 24.0 * uPixelRatio;
        vStar = vec4(smoothstep(0.0, 0.16, age) * (1.0 - smoothstep(0.32, 0.95, age)) * 0.66,
                     0.9, 0.1, 0.9);
        vDirection = normalize(direction * vec2(uAspect, -1.0));
      }
    }
  }
`;var Gt=`
  varying vec4 vStar;
  varying vec2 vDirection;
  void main() {
    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    float along = dot(p, vDirection);
    float across = dot(p, vec2(-vDirection.y, vDirection.x)) * (1.0 + 4.0 * vStar.w);
    float radius = length(vec2(along, across));
    float core = exp(-radius * radius * 7.1);
    float halo = exp(-radius * radius * 3.1) * vStar.y * 0.31;
    vec3 ice = mix(vec3(0.49, 0.7, 0.86), vec3(0.93, 0.96, 1.0), vStar.y);
    gl_FragColor = vec4(ice, (core + halo) * (1.0 - smoothstep(0.68, 1.0, radius)) * vStar.x);
  }
`;var _t={radius:23.5,inclination:.43,phase:3.69,speed:-.01};function qt(C){return()=>(C=Math.imul(C,1664525)+1013904223>>>0,C/4294967296)}function ce(C,e){let t=Math.max(0,1-Math.abs(C-e));return t*t*(3-2*t)}var He=class{skyPass;passCamera;target;noise;quad;starGeometry;volume;composite;starMaterial;group;eye;basis;route;orientation;forward;right;up;worldUp;projectedView;ringTransfer;orbitalFront;moon;moonOffset;planetSpin;planetPulseAt=Number.NEGATIVE_INFINITY;staticPlanetPulse=!1;reactorTransfer={value:0};pointer;wake;air;sceneResponse;vehicleWake;exhibitTone;targetExhibitTone;aspect={value:1};portrait={value:0};journey={value:0};speed={value:0};lens={value:.54};transit={value:0};handoff={value:0};planetVisibility={value:0};beacon={value:0};motionScale={value:1};clock={value:0};surfaceTime={value:0};world;tilt;lastSkyTravel=NaN;lastSurfaceFrame=-1;tier;constructor(e,t,i=new e.Vector4(0,0,0,0)){this.eye={value:new e.Vector3},this.basis={value:new e.Matrix3},this.pointer={value:new e.Vector3(.5,.5,0)},this.wake={value:new e.Vector3},this.air={value:new e.Vector3},this.sceneResponse={value:new e.Vector3},this.vehicleWake={value:new e.Vector4(0,0,0,0)},this.world={value:new e.Vector4},this.tilt={value:new e.Vector2},this.targetExhibitTone=new e.Color(`#a9d9f3`),this.exhibitTone={value:this.targetExhibitTone.clone()},this.forward=new e.Vector3,this.right=new e.Vector3,this.up=new e.Vector3,this.worldUp=new e.Vector3(0,1,0),this.projectedView=new e.Vector3,this.ringTransfer={value:new e.Vector4(0,0,0,0)},this.orbitalFront={value:new e.Vector4(0,0,0,0)},this.moon={value:new e.Vector4(0,0,0,.83)},this.moonOffset=new e.Vector3,this.planetSpin={value:new e.Vector2(1,0)},this.route=new e.CatmullRomCurve3([new e.Vector3(0,.35,0),new e.Vector3(-2.6,.8,-29),new e.Vector3(-2.4,.3,-47),new e.Vector3(-9.5,1.4,-70),new e.Vector3(3.2,.5,-93)]),this.orientation=new e.CatmullRomCurve3([new e.Vector3(-.25,.04,-.1),new e.Vector3(-.31,.1,.03),new e.Vector3(.3,.01,-.06),new e.Vector3(-.07,-.04,.07),new e.Vector3(.16,-.025,0)],!1,`catmullrom`,.42);let s=qt(33029),r=32,o=Uint8Array.from({length:r**3},()=>s()*256);this.noise=new e.Data3DTexture(o,r,r,r),this.noise.format=e.RedFormat,this.noise.wrapS=this.noise.wrapT=this.noise.wrapR=e.RepeatWrapping,this.noise.minFilter=this.noise.magFilter=e.LinearFilter,this.noise.needsUpdate=!0,this.target=new e.WebGLRenderTarget(1,1,{depthBuffer:!1}),this.quad=new e.PlaneGeometry(2,2);let a={uEye:this.eye,uBasis:this.basis,uAspect:this.aspect,uJourney:this.journey,uPortrait:this.portrait,uLens:this.lens,uTransit:this.transit,uHandoff:this.handoff,uPlanetVisibility:this.planetVisibility,uWorld:this.world,uTilt:this.tilt};this.volume=new e.ShaderMaterial({vertexShader:Ue,fragmentShader:Lt,uniforms:l(k({},a),{uNoise:{value:this.noise},uBeacon:this.beacon,uSurfaceTime:this.surfaceTime,uRingTransfer:this.ringTransfer,uOrbitalFront:this.orbitalFront,uMoon:this.moon,uPlanetSpin:this.planetSpin}),defines:{STEPS:24},depthTest:!1,depthWrite:!1,toneMapped:!1}),this.passCamera=new e.Camera,this.skyPass=new e.Scene;let n=new e.Mesh(this.quad,this.volume);n.frustumCulled=!1,this.skyPass.add(n),this.composite=new e.ShaderMaterial({vertexShader:Ue,fragmentShader:Vt,uniforms:l(k({uNebula:{value:this.target.texture}},a),{uBeacon:this.beacon,uAir:this.air,uSceneResponse:this.sceneResponse,uReactorTransfer:this.reactorTransfer,uEnergyRipple:{value:i},uVehicleWake:this.vehicleWake,uTime:this.clock,uNoise:{value:this.noise},uPointer:this.pointer,uWake:this.wake,uExhibitTone:this.exhibitTone,uMotionScale:this.motionScale}),depthTest:!1,depthWrite:!1,toneMapped:!1});let h=new e.Mesh(this.quad,this.composite);h.frustumCulled=!1,h.renderOrder=-100,this.starGeometry=new e.BufferGeometry;let p=[],d=[];for(let l=0;l<2600;l++){let f=l%9,y=f<4,b=f<7,z=y?32+s()*190:b?7+s()*155:4+s()*104,w=y?218:b?102:44;p.push((s()-.5)*w,(s()-.5)*w*.64,-z);let v=s()**4;d.push(.19+v*.73,v,y?.12:b?.49:1)}this.starGeometry.setAttribute(`position`,new e.Float32BufferAttribute(p,3)),this.starGeometry.setAttribute(`aStar`,new e.Float32BufferAttribute(d,3)),this.starMaterial=new e.ShaderMaterial({vertexShader:Ft,fragmentShader:Gt,uniforms:l(k({},a),{uPixelRatio:{value:1},uSpeed:this.speed,uTime:this.clock,uPointer:this.pointer,uWake:this.wake}),transparent:!0,depthWrite:!1,toneMapped:!1});let c=new e.Points(this.starGeometry,this.starMaterial);c.frustumCulled=!1,c.renderOrder=-100,this.group=new e.Group,this.group.name=`Cinematic space`,this.group.visible=!1,this.group.add(h,c),t.add(this.group)}prepare(e,t,i,s,r,o=!1,a=0,n=0,h,p=0,d=0,c=0,l,f=0,y=!1){let{skyTravel:b}=r,z=e.domElement;if(!s){this.group.visible&&delete z.dataset.spaceQuality,this.group.visible=!1,this.speed.value=0,this.vehicleWake.value.set(0,0,0,0),this.planetPulseAt=Number.NEGATIVE_INFINITY;return}let w=t<850||o,v=w?`compact`:`full`,g=v!==this.tier;if(g&&(this.tier=v,this.volume.defines.STEPS=w?15:24,this.volume.needsUpdate=!0,this.starGeometry.setDrawRange(0,w?1350:2600)),z.dataset.spaceQuality!==v&&(z.dataset.spaceQuality=v),this.group.visible=!0,this.exhibitTone.value.lerp(this.targetExhibitTone,1-Math.exp(-a*9)),this.motionScale.value=w?.56:1,this.air.value.set(Math.sin(n*.23),Math.sin(n*.15+1.1),Math.sin(n*.31)),this.clock.value=n,this.sceneResponse.value.set(p,d,c),this.reactorTransfer.value=f*ce(b,4)*(.74-.26*Math.cos(n*2.55)),(y||r.planetVisibility<.8)&&(this.planetPulseAt=Number.NEGATIVE_INFINITY),r.planetVisibility>0){let U=-1.1+Math.min(1,Math.max(0,(1.25-t/i)*1.5))*.08+.1*Math.sin(n*.3),N=Math.sin(U),Y=Math.cos(U),[u,M,T]=Ce,x=-(u*N+T*Y)/M,R=9.7/Math.hypot(N,x,Y);this.ringTransfer.value.set(N*R,x*R,Y*R,f*ce(b,2))}else this.ringTransfer.value.w=0;if(l){let{x:V,y:U,directionX:N,directionY:Y,energy:u}=l;this.vehicleWake.value.set(V,U,N*u,Y*u)}else this.vehicleWake.value.set(0,0,0,0);if(h){this.tilt.value.set(h.yaw,h.pitch),this.pointer.value.set(h.x,h.y,h.presence);let V=w?.62:1;this.wake.value.set(h.velocityX*V,h.velocityY*V,Math.max(0,Math.min(1,Math.hypot(h.velocityX,h.velocityY)*2-.003))*V)}else this.tilt.value.set(0,0),this.pointer.value.z=0,this.wake.value.set(0,0,0);let S=b-this.lastSkyTravel,E=a>0&&Math.abs(S)<.2?Math.max(-1,Math.min(1,S/a/2.9)):0;this.speed.value+=(E-this.speed.value)*(1-Math.exp(-a*10));let m=Math.min(w?.55:.78,(w?404:702)/Math.max(t,i)),H=Math.max(1,Math.round(t*m)),G=Math.max(1,Math.round(i*m)),k=this.target.width!==H||this.target.height!==G,I=Math.min(1.6,e.getPixelRatio());this.starMaterial.uniforms.uPixelRatio.value=I;let D=t/i,L=b!==this.lastSkyTravel||this.aspect.value!==D,j=r.planetVisibility>.2?Math.floor(n*(w?5:9)):-1;if(!k&&!g&&!L&&j===this.lastSurfaceFrame)return;if(k&&this.target.setSize(H,G),L){this.lastSkyTravel=b;let V=Math.min(1,Math.max(0,(1.25-D)*1.5));this.portrait.value=V,this.aspect.value=D,this.journey.value=b,this.frameCamera(r,V),this.world.value.set(ce(b,1),ce(b,2),ce(b,3),ce(b,4))}this.lastSurfaceFrame=j,this.surfaceTime.value=n,r.planetVisibility>0&&this.framePlanet(n);let B=e.getRenderTarget();e.setRenderTarget(this.target),e.render(this.skyPass,this.passCamera),e.setRenderTarget(B)}pulsePlanet(e,t){this.planetPulseAt=e,this.staticPlanetPulse=!t,this.lastSurfaceFrame=-2}framePlanet(e){Tt(e,_t,this.moonOffset);let t=this.moonOffset;this.moon.value.set(ie[0]+t.x,ie[1]+t.y,ie[2]+t.z,.83),this.planetSpin.value.set(Math.cos(e*.018),Math.sin(e*.018));let i=this.ringTransfer.value,s=Math.min(1,Math.max(0,e-this.planetPulseAt)),r=(1-s)**2,o=e*.29%(Math.PI*2),a=this.staticPlanetPulse&&r>0?0:o+r*s*5.4,n=Math.cos(a),h=Math.sin(a),[p,d,c]=Ce,l=1/Math.hypot(p,d,c);this.orbitalFront.value.set(i.x*n+(d*i.z-c*i.y)*h*l,i.y*n+(c*i.x-p*i.z)*h*l,i.z*n+(p*i.y-d*i.x)*h*l,Math.min(1,i.w*.42+r*.68))}frameCamera(e,t){let i=e.skyTravel/4;this.route.getPoint(i,this.eye.value),this.orientation.getPoint(i,this.forward);let s=e.transit*(1-.33*t);this.eye.value.x+=s*1.3-e.flyby*e.pass*1.8,this.eye.value.z-=s*1.5;let r=this.forward.z+s*.045-e.flyby*.026;this.forward.x+=t*(.3+e.flyby*.04)+s*.11,this.forward.y+=t*(.12+e.flyby*.09)-s*.045,this.lens.value=.54+s*.07-e.flyby*.025,this.transit.value=e.transit,this.handoff.value=e.handoff,this.planetVisibility.value=e.planetVisibility,this.beacon.value=e.beacon,this.forward.z=-1,this.forward.normalize(),this.right.crossVectors(this.forward,this.worldUp).normalize().applyAxisAngle(this.forward,r),this.up.crossVectors(this.right,this.forward),this.basis.value.set(this.right.x,this.up.x,this.forward.x,this.right.y,this.up.y,this.forward.y,this.right.z,this.up.z,this.forward.z)}reactorCenter(e,t,i){let s=this.portrait.value;this.projectSkyPoint(e,t,i,ue[0]+s*.68,ue[1]-s*6.2+.8/(1+s*.43),ue[2]+1)}planetRingAnchor(e,t,i){let s=this.ringTransfer.value;this.projectSkyPoint(e,t,i,ie[0]+s.x,ie[1]+s.y,ie[2]+s.z)}projectSkyPoint(e,t,i,s,r,o){let a=this.projectedView.set(s,r,o).sub(this.eye.value),n=a.dot(this.right),h=a.dot(this.up),{x:p,y:d}=this.tilt.value,c=(a.dot(this.forward)-p*n+d*h)/(1+p*p+d*d),l=this.lens.value*Math.max(.01,c);e.set((1+(n+p*c)/(l*this.aspect.value))*t/2,(1-(h-d*c)/l)*i/2)}setExhibitTone(e){this.targetExhibitTone.set(e)}dispose(){this.group.removeFromParent(),this.skyPass.clear(),this.quad.dispose(),this.starGeometry.dispose(),this.volume.dispose(),this.composite.dispose(),this.starMaterial.dispose(),this.target.dispose(),this.noise.dispose()}};var _e=[.016,.04,.035,.04,.035];function Yt(C){let e=Math.min(3,Math.max(0,Math.floor(C))),t=Math.min(1,Math.max(0,C-e));return _e[e]+(_e[e+1]-_e[e])*t*t*(3-2*t)}function jt(C){return Math.max(-1,Math.min(1,C))}var Ae=class{x=.5;y=.5;velocityX=0;velocityY=0;presence=0;yaw=0;pitch=0;targetX=.5;targetY=.5;sampleX=0;sampleY=0;stamp;age=0;move(e,t,i,s){let r=this.stamp===void 0?0:(s-this.stamp)/1e3;if(r>0&&r<.15){let o=(e-this.targetX)*i,a=t-this.targetY,n=Math.min(1/Math.max(.008,r),2.6/Math.max(.001,Math.hypot(o,a)));this.sampleX=o*n,this.sampleY=a*n}else this.sampleX=this.sampleY=0,this.stamp===void 0&&this.presence<.05&&(this.x=e,this.y=t);this.targetX=e,this.targetY=t,this.stamp=s,this.age=0}advance(e){let t=1-Math.exp(-11*e);this.x+=(this.targetX-this.x)*t,this.y+=(this.targetY-this.y)*t;let i=this.stamp===void 0?0:Math.exp(-21*this.age),s=Math.exp(-6*e),r=i*(s-Math.exp(-21*e))*6/15;this.velocityX=this.velocityX*s+this.sampleX*r,this.velocityY=this.velocityY*s+this.sampleY*r,this.age+=e;let o=this.stamp===void 0?0:1;this.presence+=(o-this.presence)*(1-Math.exp(-5*e))}leave(){this.stamp=void 0}touch(e,t){this.leave(),this.x=this.targetX=e,this.y=this.targetY=t,this.sampleX=this.sampleY=this.velocityX=this.velocityY=0,this.presence=.78}advanceTilt(e,t,i){let s=Yt(e)*i*(this.stamp===void 0?0:this.presence),r=-jt((this.x-.5)*1.72+this.velocityX*.27)*s,o=jt((this.y-.5)*1.72+this.velocityY*.27)*s*.72,a=1-Math.exp(-9*t);this.yaw+=(r-this.yaw)*a,this.pitch+=(o-this.pitch)*a,!s&&Math.abs(this.yaw)+Math.abs(this.pitch)<1e-5&&(this.yaw=this.pitch=0)}reset(){this.leave(),this.x=this.y=this.targetX=this.targetY=.5,this.velocityX=this.velocityY=this.sampleX=this.sampleY=this.presence=0,this.yaw=this.pitch=0}};var me=[0,8,15.8,22.8,29];var It=`
  struct EnergyPathSample {
    vec2 point;
    vec2 tangent;
    float envelope;
  };

  vec2 energyUnit(vec2 vector, vec2 fallback) {
    float squared = dot(vector, vector);
    return squared > 1e-12 ? vector * inversesqrt(squared) : fallback;
  }

  EnergyPathSample energyPath(vec2 from, vec2 to, vec2 bend, vec3 seed, float clock, float drive) {
    float phase = fract(clock + seed.x);
    float t = phase * phase * (2.5 - 1.5 * phase);
    float arch = 4.0 * t * (1.0 - t);
    vec2 chord = to - from;
    vec2 point = from + t * chord + 0.5 * arch * bend;
    vec2 axis = energyUnit(chord, energyUnit(bend, vec2(0.0, 1.0)));
    vec2 tangent = energyUnit(chord + (2.0 - 4.0 * t) * bend, axis);

    // The transverse axis stays fixed even when the path turns back on itself.
    vec2 normal = vec2(-axis.y, axis.x);
    float width = min(0.016, 0.12 * (length(chord) + length(bend)));
    float flutter = sin(6.2831853 * (t * 1.5 + seed.z));
    float lateral = mix(seed.y * 2.0 - 1.0, flutter, 0.28);
    point += normal * (width * arch * sqrt(max(arch, 0.0)) * lateral);

    float inject = smoothstep(0.0, 0.16, phase);
    float dissipate = 1.0 - smoothstep(0.72, 1.0, phase);
    float d = clamp(drive, 0.0, 1.0);
    float threshold = seed.z * 0.34;
    float gate = smoothstep(threshold, threshold + 0.27, d);
    float envelope = inject * dissipate * gate * d * (0.63 + 0.37 * d);
    return EnergyPathSample(point, tangent, envelope);
  }
`;var Dt=196;var Ve=[{shape:[1,.72,.58],tilt:-.44,rise:.12,tint:16759423,opacity:.65},{shape:[1.34,.48,.32],tilt:.08,rise:0,tint:10147052,opacity:.47},{shape:[1.42,.59,.55],tilt:.46,rise:.02,tint:12046316,opacity:.51},{shape:[1.16,.81,.24],tilt:-.36,rise:0,tint:10544629,opacity:.54},{shape:[.68,.94,.33],tilt:.04,rise:.55,tint:16361603,opacity:.6}];var Fe=class{points;palette;shapes;uniforms;count=0;orbitalTime=0;activeRoute=[-1,-1];source;constructor(e,t){this.palette=Ve.map(o=>new e.Color(o.tint)),this.shapes=Ve.map(({shape:o})=>new e.Vector3(o[0],o[1],o[2])),this.source=new e.Vector2,this.uniforms={time:{value:0},orbitalTime:{value:0},scale:{value:1},dpr:{value:1},aspect:{value:1},orbit:{value:new e.Vector2},shape:{value:new e.Vector3},pointer:{value:new e.Vector3},wake:{value:new e.Vector2},tint:{value:new e.Color},alpha:{value:0},response:{value:new e.Vector3},uEnergyRipple:{value:t},fieldMode:{value:0},vehicle:{value:new e.Vector3},vehicleVelocity:{value:new e.Vector2},heading:{value:new e.Vector2},transferSource:{value:this.source},transferA:{value:new e.Vector4},transferB:{value:new e.Vector4},transferPower:{value:new e.Vector3}};let i=new Float32Array(Dt*3);for(let o=0;o<i.length;o++){let a=Math.sin((o+1)*127.139)*43758.5453;i[o]=a-Math.floor(a)}let s=new e.BufferGeometry;s.setAttribute(`position`,new e.BufferAttribute(i,3));let r=new e.ShaderMaterial({transparent:!0,depthWrite:!1,blending:e.AdditiveBlending,toneMapped:!1,uniforms:this.uniforms,vertexShader:`
        uniform float time, orbitalTime, scale, dpr, aspect, alpha, fieldMode;
        uniform vec3 shape, pointer, response, vehicle;
        uniform vec4 uEnergyRipple;
        uniform vec2 orbit, wake, heading, vehicleVelocity;
        uniform vec2 transferSource;
        uniform vec4 transferA, transferB;
        uniform vec3 transferPower;
        varying float strength, exhaust, stretch;
        varying vec2 tangent;

        ${It}

        float wakeLength(float speedRatio, float energy) {
          return mix(.14,.30,speedRatio) * (.35 + .65 * energy);
        }

        // Radial cushion and tapered slipstream in viewport-height units.
        vec3 vehicleWake(vec2 pointUv, vec2 vehicleUv, vec2 velocity, vec2 fallbackDirection,
          float aspect, float energy) {
          vec2 offset = (pointUv - vehicleUv) * vec2(aspect,1.0);
          float distanceSquared = dot(offset,offset);
          if (distanceSquared >= .32 * .32) return vec3(0.0);

          const float shoveRadius = .085;
          float radialU = min(1.0,sqrt(distanceSquared) / shoveRadius);
          float radialEdge = 1.0 - radialU;
          // Cancel distance against the cubic envelope so the center stays finite.
          vec2 displacement = offset * (.018 * energy * 6.75 / shoveRadius * radialEdge * radialEdge);
          float shoveWeight = energy * (1.0 - smoothstep(0.0,1.0,radialU));
          float wakeWeight = 0.0;

          float speed = length(velocity);
          vec2 direction = speed > .002 ? velocity / speed : fallbackDirection;
          float speedRatio = clamp(speed / .18,0.0,1.0);
          float lengthBehind = wakeLength(speedRatio,energy);
          float along = dot(offset,direction);
          float behind = -along;
          if (behind > 0.0 && behind < lengthBehind) {
            float t = behind / lengthBehind;
            float longitudinal = smoothstep(0.0,.18,t) * (1.0 - smoothstep(.18,1.0,t));
            float halfWidth = mix(.065,.012,t) * (.65 + .35 * speedRatio);
            vec2 lateral = offset - direction * along;
            float across = length(lateral) / halfWidth;
            if (across < 1.0) {
              float edge = 1.0 - across;
              float center = 1.0 - smoothstep(0.0,1.0,across);
              float weight = energy * (.35 + .65 * speedRatio) * longitudinal;
              displacement += (.026 * weight) *
                (lateral * (6.75 / halfWidth * edge * edge) - direction * (.35 * center));
              wakeWeight = weight * center;
            }
          }
          displacement *= min(1.0,.04 / max(length(displacement),.0001));
          return vec3(displacement,shoveWeight + wakeWeight * (1.0 - shoveWeight));
        }

        void main() {
          vec3 seed = position;
          float angle = seed.x * 6.283185 + orbitalTime * (.16 + seed.y * .18);
          float inward = fract(seed.y - orbitalTime * .30);
          float tidal = 1.0 - step(.5, abs(fieldMode - 2.0));
          float wakeMode = step(2.5, fieldMode);
          float radius = 2.25 + mix(seed.y, inward, max(response.z, tidal * .63)) * 2.85;
          float lift = fract(seed.z + time * .07) - .5;
          vec2 wheel = vec2(cos(angle), sin(angle));
          mat2 tilt = mat2(cos(orbit.x), sin(orbit.x), -sin(orbit.x), cos(orbit.x));
          vec3 p = vec3(wheel * radius, (seed.z - .5) * 4.2) * shape;
          p.xy = tilt * (p.xy + wheel.yx * tidal * lift * .52);
          p.y += orbit.y * lift * 3.1;
          vec4 clip = projectionMatrix * modelViewMatrix * vec4(p * scale, 1.);
          vec2 metric = vec2(aspect, 1.);
          vec2 screen = clip.xy / clip.w * .5 + .5;
          vec2 difference = (screen - pointer.xy) * metric;
          float nearPointer = pointer.z * exp(-dot(difference, difference) * 37.);
          vec2 swirl = vec2(-difference.y, difference.x) * (1.0 - abs(response.x)) * .75;
          clip.xy += (wake * (.043 + .038 * wakeMode) + (swirl - difference * response.x * 1.05) / metric)
            * nearPointer * clip.w;
          exhaust = 0.0;
          tangent = normalize(tilt * vec2(-wheel.y, wheel.x) + vec2(.001,0.));
          stretch = .27 + step(.5,fieldMode) * .22 + response.y * .15;
          float ripple = 0.0;
          if (uEnergyRipple.w > 0.0) {
            vec2 radial = (screen - uEnergyRipple.xy) * metric;
            float distance = length(radial);
            ripple = (1.0 - smoothstep(.01,.043,abs(distance - uEnergyRipple.z))) * uEnergyRipple.w;
            vec2 outward = radial / max(distance,.012);
            clip.xy += outward / metric * ripple * .055 * clip.w;
            stretch += ripple * .26;
          }
          if (vehicle.z > 0.0) {
            vec3 interaction = vehicleWake(screen,vehicle.xy,vehicleVelocity,heading,aspect,vehicle.z);
            clip.xy += 2.0 * interaction.xy / metric * clip.w;
            exhaust = interaction.z * .42;
            if (seed.x < .16) {
              float speedRatio = clamp(length(vehicleVelocity) / .18,0.0,1.0);
              float age = fract(seed.y + time * (.42 + seed.z * .23));
              vec2 sideways = vec2(-heading.y,heading.x);
              vec2 tail = vehicle.xy + (sideways * (seed.z - .5) * mix(.056,.018,age)
                - heading * mix(.024,wakeLength(speedRatio,vehicle.z),age)) / metric;
              float envelope = smoothstep(0.0,.14,age) * (1.0 - smoothstep(.36,1.0,age));
              float trail = smoothstep(.015,.32,vehicle.z) * envelope;
              clip.xy = mix(clip.xy,(tail * 2.0 - 1.0) * clip.w,trail);
              exhaust = max(exhaust,trail * (.48 + .40 * vehicle.z));
              tangent = normalize(mix(tangent,heading,trail * .86) + vec2(.001,0.0));
              stretch = mix(stretch,.75,trail);
            }
          }
          float transfer = 0.0;
          float pathPresence = 0.0;
          // The exhaust keeps its existing seed range during Rally. Alternate
          // cohorts crossfade between neighboring chapters without changing lanes.
          if (transferPower.z > 0.0 && seed.x >= .17 && seed.x < .56) {
            bool laneA = seed.z < .5;
            float weight = laneA ? transferPower.x : transferPower.y;
            if (weight > 0.0) {
              vec4 path = laneA ? transferA : transferB;
              float energy = transferPower.z * weight;
              vec3 pathSeed = vec3(seed.y,seed.z,fract(seed.x * 19.0));
              EnergyPathSample arc = energyPath(transferSource,path.xy,path.zw,pathSeed,time * .40585,energy);
              transfer = arc.envelope;
              pathPresence = smoothstep(0.0,.30,weight);
              clip.xy = mix(clip.xy,(2.0 * arc.point / metric - 1.0) * clip.w,pathPresence);
              tangent = energyUnit(mix(tangent,arc.tangent,pathPresence),arc.tangent);
              stretch = mix(stretch,.77,pathPresence);
            }
          }
          gl_Position = clip;
          gl_PointSize = (1.65 + 2.2 * seed.z * seed.z * seed.z + 1.3 * nearPointer +
            .7 * response.y + 3.9 * exhaust + ripple * 1.6 + transfer * 2.8) * dpr;
          float fade = mix(1., smoothstep(0., .16, .5 - abs(lift)), orbit.y);
          strength = alpha * fade * (.26 + .59 * seed.y + .58 * nearPointer + .53 * response.y) +
            exhaust * .67 + ripple * .42;
          strength = strength * (1.0 - pathPresence * .94) + transfer * 1.16;
        }`,fragmentShader:`
        uniform vec3 tint;
        varying float strength, exhaust, stretch;
        varying vec2 tangent;
        void main() {
          vec2 offset = gl_PointCoord - .5;
          float across = dot(offset,vec2(-tangent.y,tangent.x));
          float r = dot(offset, offset) * (1.0 - stretch) + across * across * stretch * 3.5;
          float fringe = 1. - smoothstep(.012, .24, r);
          float core = 1. - smoothstep(.001, .037, r);
          vec3 color = mix(tint,vec3(.28,.80,1.0),min(1.0,exhaust * 2.2));
          gl_FragColor = vec4(mix(color, vec3(1.), core * .45), (fringe * .62 + core * .38) * strength);
        }`});this.points=new e.Points(s,r),this.points.name=`journey-particles`,this.points.frustumCulled=!1,this.points.visible=!1}route(e,t,i,s,r,o,a,n){let h=this.uniforms,p=e%2;if(h.transferPower.value.setComponent(p,t),t<=0){this.activeRoute[p]=-1;return}let d=(p===0?h.transferA:h.transferB).value,c=n&&this.activeRoute[p]===e?1-Math.exp(-18*a):1;d.set(d.x+(i-d.x)*c,d.y+(s-d.y)*c,r,o),this.activeRoute[p]=e}frame(e,t,i,s,r,o,a,n,h,p,d,c,l,f=0){if(this.points.visible=h&&e.visible,this.uniforms.transferPower.value.z=f,(!this.points.visible||f<=0)&&(this.activeRoute.fill(-1),this.uniforms.transferPower.value.set(0,0,0)),!this.points.visible)return 0;let y=Math.min(3,Math.max(0,Math.floor(t))),b=Math.max(0,Math.min(1,t-y)),z=b*b*(3-2*b),w=Ve[y],v=Ve[y+1],S=Math.round((o<760||n<.91?76:Dt)*p.density);this.count!==S&&(this.count=S,this.points.geometry.setDrawRange(0,S)),this.points.position.copy(e.position);let E=this.uniforms;return E.time.value=r,this.orbitalTime+=c*p.orbit*(p.particleMode===1?1.65:1),E.orbitalTime.value=this.orbitalTime,E.fieldMode.value=p.particleMode,E.scale.value=e.scale.x,E.aspect.value=o/Math.max(1,a),E.dpr.value=n,E.orbit.value.set(w.tilt+(v.tilt-w.tilt)*z+(i-1)*.23*Math.max(0,1-Math.abs(t-3)),w.rise+(v.rise-w.rise)*z),E.shape.value.copy(this.shapes[y]).lerp(this.shapes[y+1],z),E.tint.value.copy(this.palette[y]).lerp(this.palette[y+1],z),E.alpha.value=(w.opacity+(v.opacity-w.opacity)*z)*(.55+p.energy*.75),E.response.value.set(p.force,d,Math.max(0,t-3)),E.pointer.value.set(s.x,s.y,s.presence),E.wake.value.set(s.velocityX,s.velocityY),l?(E.vehicle.value.set(l.x,l.y,l.energy),E.vehicleVelocity.value.set(l.velocityX,l.velocityY),E.heading.value.set(l.directionX,l.directionY)):E.vehicle.value.z=0,S}dispose(){this.points.removeFromParent(),this.points.geometry.dispose(),this.points.material.dispose()}};var Jt=4.25;var Wt=[148/800,652/800,148/800,652/800];var Ot=[91/400,91/400,295/400,295/400];var Qt={"developer-os-portfolio":`#aab2ff`,"barber-booking-website":`#f2bf82`,"geox-community-portal":`#96e8be`,"becool-browser":`#8cd5ee`};var fe=class C{zone=D(me$1);assets=D(g);audio=D(h);performance=D(le);stages=D(K);previews=D(v);monitorFlight=D(x);rally=D(D$1);rallyCar;T;animation;renderer;scene;space;shot=F(0);chapterPositions=[];chapterAnchors;exhibits;puzzle;particles;journeyField=e;projectPulse=0;cubeTap;rippleImpact;ripple;cubeInspection;inspectionLook;inspectionWeight=0;cubePulse=0;inspectionFrame;puzzleLayout;puzzleRay;reactorCenter;energyAnchor;puzzleMapPose;puzzleReactorWeight=0;puzzleFrame;caseRoom;modelSlots;requestedModels=new Set;selectedSkillBranch=0;skillPathAccent=`#b4e1f8`;camera;world;environment;profiler;raycaster;observer;host;viewportSize={width:0,height:0};labels=[];motion;finePointer;atmosphereListeners;atmosphere=new Ae;cameraTimeline;exhibitTween;exhibitProgress={value:1};animateExhibit=!1;shownExhibit;pulseTween;previewTweens=new Map;mediaVersion=0;skipMediaMotion=!1;disposed=!1;ready=!1;hidden=!1;exhibitOnScreen=!0;elemental;elementalRequest;elementalExit;studio;portfolioHero=!1;singleExhibit=!1;reduced=!1;framing=`desktop`;hoverTarget=-1;currentStage=`boot`;currentProject=0;currentMode=`beauty`;lastTime=0;elapsed=0;coreYOffset=0;pointer={x:0,y:0};parallax={x:0,y:0};pointerOnControl=!1;press;pulse={value:0};pose={x:0,y:2.2,z:12,tx:0,ty:0,tz:0,objectY:0,scale:1,identityTurn:-.16};projected;graphicsAttempt=0;contextUnavailable=!1;restoredOnce=!1;restorationDeadline;async initialize(e,t$1=[]){let i=++this.graphicsAttempt;this.host=e,this.labels=t$1;try{let s=await this.assets.loadRuntime();if(this.disposed||i!==this.graphicsAttempt||(this.T=s.three,this.animation=s.gsap,this.zone.runOutsideAngular(()=>{this.motion=window.matchMedia(`(prefers-reduced-motion: reduce)`),this.reduced=this.motion.matches,this.renderer=new this.T.WebGLRenderer({antialias:!0,alpha:this.portfolioHero||this.singleExhibit,powerPreference:e.clientWidth<700?`low-power`:`high-performance`}),this.renderer.debug&&(this.renderer.debug.onShaderError=(o,a)=>{if(o.isContextLost()||this.contextUnavailable)return;let n=o.getProgramInfoLog(a);queueMicrotask(()=>this.failGraphics(i,new Error(n||`WebGL shader link failed`),`shader`))}),this.renderer.setClearColor(1383459,this.portfolioHero||this.singleExhibit?0:1),this.renderer.toneMapping=this.T.ACESFilmicToneMapping,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!this.portfolioHero&&e.clientWidth>=700,this.renderer.shadowMap.type=this.T.PCFShadowMap,this.renderer.setPixelRatio(this.performance.initialize(e.clientWidth)),new URLSearchParams(window.location.search).has(`profile3d`)&&(this.profiler=new ke(this.renderer));let r=this.renderer.domElement;r.style.display=`block`,r.setAttribute(`aria-hidden`,`true`),r.setAttribute(`data-scene`,`runtime-core`),r.addEventListener(`webglcontextlost`,this.contextLost),r.addEventListener(`webglcontextrestored`,this.contextRestored),e.appendChild(r),this.assets.phase.set(`geometry`),this.build(s.RoomEnvironment,s.mergeGeometries),this.resize()}),this.assets.phase.set(`shaders`),this.puzzle?(this.world.gallery.visible=!1,await this.renderer.compileAsync(this.puzzle.root,this.camera,this.scene)):await this.renderer.compileAsync(this.scene,this.camera),this.disposed||i!==this.graphicsAttempt||this.assets.phase()===`error`))return;this.ready=!0,this.zone.runOutsideAngular(()=>{if(this.motion.addEventListener(`change`,this.motionChanged),this.hidden=document.hidden,document.addEventListener(`visibilitychange`,this.visibilityChanged),e.addEventListener(`pointermove`,this.pointerMoved),e.addEventListener(`pointerleave`,this.pointerLeft),e.addEventListener(`pointerdown`,this.pointerDown),e.addEventListener(`pointerup`,this.pointerPressed),e.addEventListener(`pointercancel`,this.pointerLeft),this.portfolioHero){this.finePointer=matchMedia(`(any-hover: hover) and (any-pointer: fine)`);let r=(this.atmosphereListeners=new AbortController).signal;window.addEventListener(t,o=>{let a=o.detail;a?.kind===`project`&&!this.reduced&&(this.projectPulse=1),(a?.kind===`discovery`||a?.kind===`cube`&&a.action===`turn`)&&(this.reduced||(this.cubePulse=1))},{signal:r}),window.addEventListener(`pointermove`,this.moveAtmosphere,{capture:!0,passive:!0,signal:r}),window.addEventListener(`pointerdown`,this.startCubeTap,{capture:!0,passive:!0,signal:r}),window.addEventListener(`pointerup`,this.finishCubeTap,{capture:!0,passive:!0,signal:r}),window.addEventListener(`pointercancel`,()=>{this.cubeTap=void 0,this.leaveAtmosphere()},{signal:r}),window.addEventListener(`keydown`,this.leaveAtmosphere,{capture:!0,signal:r}),window.addEventListener(`blur`,()=>{this.clearRipple(),this.leaveAtmosphere()},{signal:r}),document.documentElement.addEventListener(`pointerleave`,this.leaveAtmosphere,{signal:r}),this.finePointer.addEventListener(`change`,this.leaveAtmosphere,{signal:r})}this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(e),this.monitorTone(),this.mode(this.currentMode),this.updateLoop(),this.render()}),this.assets.phase.set(`ready`)}catch(s){this.failGraphics(i,s)}}failGraphics(e,t,i=`webgl_init`){this.disposed||e!==this.graphicsAttempt||this.contextUnavailable||(window.dispatchEvent(new CustomEvent(`developer-os:graphics-error`,{detail:i})),console.warn(`Developer OS graphics failed.`,t),this.ready=!1,this.assets.fail(),this.releaseGraphics())}build(e,t){let i=this.T;this.scene=new i.Scene,this.scene.fog=new i.FogExp2(1647404,.021),this.camera=new i.PerspectiveCamera(38,1,.1,65),this.raycaster=new i.Raycaster,this.projected=new i.Vector3;let s=new e,r=new i.PMREMGenerator(this.renderer);try{this.environment=r.fromScene(s,.04),this.scene.environment=this.environment.texture;let o=this.renderer?.capabilities?.getMaxAnisotropy()??1;this.world=new Te(i,this.scene,this.stages.projects,t,Math.min(4,o)),this.modelSlots=new E(i,this.assets),this.portfolioHero&&(this.ripple=new i.Vector4(0,0,0,0),this.space=new He(i,this.scene,this.ripple),this.puzzle=new q$1(i,this.ripple),this.particles=new Fe(i,this.ripple),this.energyAnchor=new i.Vector2,this.world.core.visible=!1,this.puzzleRay=new i.Vector3,this.scene.add(this.puzzle.root,this.particles.points)),this.singleExhibit&&this.buildCaseRoom()}finally{s.dispose(),r.dispose()}}buildCaseRoom(){let e=this.T,t=[];for(let s=-5;s<=5;s++)t.push(s,-2.04,2.8,s,-2.04,-6);for(let s=-6;s<=2;s++)t.push(-5,-2.04,s,5,-2.04,s);for(let s of[-2.4,-3.65,-4.9])t.push(-3.05,-2.04,s,-3.05,2.3,s),t.push(-3.05,2.3,s,3.05,2.3,s),t.push(3.05,2.3,s,3.05,-2.04,s);let i=new e.BufferGeometry;i.setAttribute(`position`,new e.Float32BufferAttribute(t,3)),this.caseRoom=new e.LineSegments(i,new e.LineBasicMaterial({transparent:!0,opacity:.17,depthWrite:!1,toneMapped:!1})),this.caseRoom.position.x=8,this.caseRoom.name=`case-room`,this.scene.add(this.caseRoom)}requestModel(e,t){!this.modelSlots||this.requestedModels.has(e)||(this.requestedModels.add(e),this.modelSlots.request(e,t,i=>{this.renderer?.domElement.setAttribute(`data-model-`+e,i),this.render()}))}requestOperatorModel(){this.world&&this.requestModel(`os01-bust`,[this.world.operator,...this.exhibits?.operators??[]])}monitorTone(){let t=Qt[this.stages.projects[this.currentProject]?.slug??``]??`#a9d9f3`;this.world?.selectMonitorTone(this.currentProject,t),this.space?.setExhibitTone(t),this.caseRoom?.material.color.set(t)}stage(e,t,i=!1){this.portfolioHero&&e===`boot`&&(e=`core`),e!==`projects`&&this.currentStage===`projects`&&this.previews.cancelPending(),this.mediaVersion++;let s=this.currentStage,r=this.currentProject;this.currentStage=e,this.currentProject=t,this.animateExhibit=this.singleExhibit&&!i,this.ready&&this.world&&(e===`projects`?(this.monitorTone(),(this.portfolioHero||this.singleExhibit)&&(this.requestModel(`gallery-monitor-shell`,this.world.plates.map(o=>o.shell)),this.requestModel(`gallery-folio`,this.world.plates.map(o=>o.folio)))):this.portfolioHero&&this.stages.chapter()===`home`&&(this.requestModel(`home-core-body`,[this.world.coreBody]),this.requestModel(`home-core-rotor`,[this.world.coreRotor])),this.zone.runOutsideAngular(()=>{this.cameraTimeline?.kill(),this.renderer.domElement.dataset.sceneStage=`transition`,this.skipMediaMotion=!1;let o=e===`projects`,a=!this.portfolioHero&&e===`core`;this.world.identityLighting(a),this.world.mascot.root.visible=a,o?this.world.gallery.visible=!0:this.world.core.visible=!this.puzzle;let n=this.framing===`mobile`,h=this.framing===`portrait-tablet`,p=this.framing===`tablet`||h,d=o&&s===e,c=this.portfolioHero,l=c&&this.viewportSize.width>=1e3,f=d&&t!==r,y=this.world.plates.length,z=(t-r+y)%y<=y/2?1:-1,w=this.reduced||i||e===`boot`||this.singleExhibit?0:this.portfolioHero?f?.27:0:d?.24:s===e?.65:1.1,v=l?Jt:h?1.6:p?2.55:3.05,g=Math.max(0,t-1)*(v-1.5),S=this.singleExhibit?.55:0,E=n||c?8:8+t*v;this.stages.transitioning.set(w>0),this.cameraTimeline=this.animation.timeline({defaults:{duration:w,ease:e===`core`||d?`power3.out`:`power3.inOut`},onUpdate:()=>{this.reduced&&this.render()},onComplete:()=>{this.world&&(c&&this.world.plates.forEach((m,H)=>{m.group.visible=H===t||l&&H===(t+1)%y}),this.world.gallery.visible=o,this.world.core.visible=!o&&!this.puzzle,this.world.mascot.root.visible=a,this.world.identityContact.visible=a&&(this.currentMode===`beauty`||this.currentMode===`chrome`),this.world.contact.visible=this.world.core.visible&&(this.currentMode===`beauty`||this.currentMode===`chrome`)),this.stages.transitioning.set(!1),this.renderer&&(this.renderer.domElement.dataset.sceneStage=e,this.renderer.domElement.dataset.sceneProject=String(t)),this.render()}}),this.cameraTimeline.to(this.pose,{x:o?l?E-this.galleryOffset()+.45:this.singleExhibit?E+.32:n?8:h?6.75+t*.9:6.4+t*1.65+g-S:h?.5:0,y:e===`boot`?2.2:o?1.05:n?.8:1.15,z:this.singleExhibit?n?7.8:7.2:e===`boot`?12:n?o?10:11:p?11.8:o?l?this.galleryDistance():10+t*.15:8.8,tx:o?l?E-this.galleryOffset():this.singleExhibit?E:n?8:h?7.2+t*.9:7.35+t*1.5+g-S:h?.5:0,ty:o?l?-.28:this.singleExhibit?n?1.3:-.45:n?.5:.12:-.1,objectY:n?-1.18:p?.7:-.27,scale:n?.47:h?.43:p?.53:.62,identityTurn:e===`core`?.035:-.05},0),this.world.plates.forEach((m,H)=>{let G=l&&t===y-1&&H===0?1:H-t,k=G===0,I=l&&G===1,D=c&&f&&w>0;if(D&&!m.group.visible&&(k||I)){let j=k?z:1;m.group.position.set(8+j*(k?3.45:v+2),-.92,-3.4),m.group.rotation.y=j*-.37,m.group.scale.setScalar(k?.74:.67)}let L=c?k?1.06:.58:n?Math.min(.78,(this.host.clientWidth-56)/this.host.clientHeight*2*Math.tan(22*Math.PI/180)*10/4.5):h?k?this.singleExhibit?.64:.5:.3:p?k?.76:.46:k?.98:.62;this.cameraTimeline.to(m.group.position,{x:c?k?8:I?8+v-.43:8-z*5.8:n?8+G*.35:8+H*v,y:n&&!c?this.host.clientHeight<740?1.3:1.65:-2.17+1.95*L,z:k?0:l?-3.15:-1.85},0).to(m.group.rotation,{y:k?l?-.045:this.singleExhibit?-.12:-.035:G>0?-.29:.18},0).to(m,{focus:k?1:0},0).to(m.group.scale,{x:L,y:L,z:L},0),m.group.visible=c?k||I||D&&m.group.visible:!n&&!this.singleExhibit||k}),(this.hidden||!this.exhibitOnScreen)&&this.cameraTimeline.pause(),w||this.skipTransition(),o&&this.preparePreview(t)}))}skipTransition(){this.skipMediaMotion=!0,this.cameraTimeline?.progress(1),this.previewTweens.forEach(e=>e.progress(1)),this.exhibitTween?.progress(1),this.elemental?.finishEntrance(),this.elementalExit?.progress(1),this.stages.transitioning.set(!1),this.render()}retryPreview(){this.currentStage===`projects`&&this.preparePreview(this.currentProject)}preparePreview(e){let t=this.stages.projects[e]?.id;if(t===void 0||!this.world)return;if(this.singleExhibit&&!y(t)){this.previews.cancelPending(),this.openExhibit(e);return}let i=++this.mediaVersion;this.previews.load(this.T,t,this.framing===`mobile`).then(s=>{if(!s||this.disposed||!this.ready||i!==this.mediaVersion||!this.world)return;let r=y(t);if(!r)return;let o=this.world.plates[e];if(this.singleExhibit){o.image.material.map!==s&&this.world.setScreenshot(e,s,r.width/r.height),o.image.material.opacity=1,this.openExhibit(e);return}if(this.portfolioHero){this.previewTweens.get(e)?.kill(),o.image.material.map!==s&&this.world.setScreenshot(e,s,r.width/r.height),o.image.material.opacity=1,o.reveal.value=1,this.render();return}o.image.material.map!==s&&(this.previewTweens.get(e)?.kill(),o.image.material.opacity=0,this.world.setScreenshot(e,s,r.width/r.height),this.zone.runOutsideAngular(()=>{let a=this.animation.to(o.image.material,{opacity:1,duration:this.reduced||this.skipMediaMotion?0:.16,ease:`power2.out`,onUpdate:()=>{this.reduced&&this.render()},onComplete:()=>this.render()});(this.hidden||!this.exhibitOnScreen)&&a.pause(),this.previewTweens.set(e,a)})),this.render()}).catch(()=>{this.disposed||this.render()}).then(()=>this.prepareNeighborPreview(e,i))}async prepareNeighborPreview(e,t){let i=this.world;if(!i||!this.portfolioHero||this.viewportSize.width<1e3||this.currentStage!==`projects`||t!==this.mediaVersion)return;let s=(e+1)%i.plates.length,r=this.stages.projects[s].id,o=y(r),a=i.plates[s];if(!(!o||a.image.material.map))try{let n=await this.previews.load(this.T,r,!1);if(!n||!this.ready||this.world!==i||this.currentStage!==`projects`||t!==this.mediaVersion)return;i.setScreenshot(s,n,o.width/o.height),a.image.material.opacity=1,this.render()}catch{}}openExhibit(e){if(this.shownExhibit===e){this.render();return}this.shownExhibit=e,this.exhibitTween?.kill(),this.exhibitProgress.value=this.animateExhibit&&!this.reduced?0:1,this.renderer.domElement.dataset.exhibitOpening=String(this.exhibitProgress.value<1),this.render(),this.exhibitProgress.value!==1&&this.zone.runOutsideAngular(()=>{this.exhibitTween=this.animation.to(this.exhibitProgress,{value:1,duration:.38,ease:`power3.out`,onUpdate:this.render,onComplete:()=>{this.renderer.domElement.dataset.exhibitOpening=`false`}}),(this.hidden||!this.exhibitOnScreen)&&this.exhibitTween.pause()})}mode(e){this.currentMode=e,this.world?.setMode(e),this.world&&this.currentStage===`projects`&&(this.world.contact.visible=!1),this.world&&(this.world.identityContact.visible=!this.portfolioHero&&this.currentStage===`core`&&(e===`beauty`||e===`chrome`)),this.render()}energize(){!this.ready||this.disposed||(this.audio.tone(`select`),this.pulseCore())}pulseCore(){this.pulseTween?.kill(),!this.reduced&&this.zone.runOutsideAngular(()=>{this.pulse.value=.14,this.pulseTween=this.animation.to(this.pulse,{value:0,duration:1.2,ease:`power3.out`})})}resize(){if(!this.host||!this.renderer||!this.camera)return;if(this.studio){let{host:s,camera:r}=this.studio,o=Math.max(1,s.clientWidth),a=Math.max(1,s.clientHeight);this.renderer.setSize(o,a),r.aspect=o/a,r.updateProjectionMatrix(),this.render();return}let e=Math.max(this.host.clientWidth,1),t=Math.max(this.host.clientHeight,1);if(e===this.viewportSize.width&&t===this.viewportSize.height)return;this.viewportSize={width:e,height:t},this.atmosphere.reset();let i=this.framing;this.framing=e<700?`mobile`:e<1100?e/t<.85?`portrait-tablet`:`tablet`:`desktop`,this.coreYOffset=e<700?Math.min(1.8,Math.max(0,(740-t)/75)):0,this.renderer.setPixelRatio(this.performance.constrain(e)),this.renderer.shadowMap.enabled=!this.portfolioHero&&e>=700&&this.performance.pixelRatio>.75,this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.fov=e<700?44:38,this.camera.updateProjectionMatrix(),this.ready&&((i!==this.framing||this.currentStage===`projects`)&&this.stage(this.currentStage,this.currentProject),this.render())}setChapterPositions(e,t,i,s=F(0)){this.chapterPositions=e,this.chapterAnchors=t,this.puzzleLayout=i,this.shot=s,this.ready&&!this.reduced&&this.stages.chapter()===`home`&&e[1]>.24&&e[1]<.92&&this.previews.state(this.stages.projects[this.currentProject].id)===`idle`&&this.preparePreview(this.currentProject),this.reduced&&this.render()}selectSkillBranch(e){e!==this.selectedSkillBranch&&!this.reduced&&(this.cubePulse=.9),this.selectedSkillBranch=e,this.exhibits?.selectBranch(e,this.skillPathAccent),this.renderer&&(this.renderer.domElement.dataset.skillBranch=String(e)),this.render()}galleryDistance(){return Math.max(7.65,12.25/this.camera.aspect)}galleryOffset(){return this.galleryDistance()*this.camera.aspect*.105}frameJourney(){let e=this.world,t=this.camera,i=this.viewportSize.width>=1e3,s=this.viewportSize.width<=850&&this.viewportSize.width<this.viewportSize.height,r=q.indexOf(this.stages.chapter());if((this.exhibits||this.puzzle)&&this.chapterAnchors?.length===4){this.frameExhibits(r);return}let o=this.chapterPositions[1],a=this.chapterPositions[2],n=!this.reduced&&Number.isFinite(o)&&Number.isFinite(a),h=this.T.MathUtils.smoothstep,p=n?1-h(o,.09,.73):+(r>=1),d=n?a<=.07:r>=2,c=i?p:0,l=this.T.MathUtils.lerp,f=8-this.galleryOffset();t.position.set(l(-.18,f+.2,c),l(.58,.72,c),l(s?9.6:8.6,this.galleryDistance(),c)+Math.sin(Math.PI*c)*.65),t.lookAt(l(0,f,c),l(.02,-.37,c),0);let y=s?.52:t.aspect*1.38;e.core.position.set(y-.94*p,(s?-1.15:.12)+p*1.65,-p*2.6),e.core.scale.setScalar((s?.5:.88)*(1-.31*p)),e.core.rotation.y+=-.38-.22*p,e.rotor.rotation.z=-.65,e.core.visible=!this.puzzle&&p<.99,e.gallery.visible=c>.001&&!d,e.contact.visible=e.core.visible&&(this.currentMode===`beauty`||this.currentMode===`chrome`),e.contact.position.set(e.core.position.x,e.core.position.y-2.08*e.core.scale.x,e.core.position.z),e.contact.scale.copy(e.core.scale)}frameExhibits(e){let t=this.camera,i=this.world,s=this.chapterAnchors,{width:r,height:o}=this.viewportSize,a=r<820&&r<o,n=this.T.MathUtils.lerp,h=this.T.MathUtils.smoothstep,p=!this.reduced&&!!this.puzzleLayout,d=p?this.shot.approach:0,c=p?this.shot.transit*(a?.55:1):0,l=p,f=l?this.shot.exhibits:0;for(let x=1;!l&&x<me.length;x++){if(x===1&&p){f+=d;continue}if(this.reduced||a){f+=+(e>=x);continue}if(x===4&&this.puzzleLayout?.maxScroll!==void 0){let{scroll:W,maxScroll:J,sections:q,header:$}=this.puzzleLayout,P=Math.min(q[4]-$,J),O=q[3]-$,_=Math.min(o*.38,Math.max(1,P-O)*.42);f+=h(W,P-_,P);continue}let R=this.chapterPositions[x],A=x>1&&this.puzzleLayout?Math.max(.09,this.puzzleLayout.header/o):.09;f+=1-h(R,A,x===1?.73:.64)}let y=Math.floor(f),b=Math.min(y+1,me.length-1),z=f-y,w=Math.tan(this.T.MathUtils.degToRad(t.fov/2)),v=x=>{if(x===0)return{x:0,y:.02,distance:a?9.6:8.6};let R=s[x-1],A=[0,4.95,3.6,4.7,2.65][x],W=[0,a?3.2:3.45,4,a?8:6.55,3.3][x],J=x===1&&!a?.94:x===4?.62:.81,q=Math.max(A/Math.max(1,R.width*.9),W/Math.max(1,R.height*J)),$=Math.max(5,q*o/(2*w)),P=(R.left+R.width/2-r/2)/o*2*w*$;return{x:me[x]-P,y:x===1?-.47:0,distance:$}},g=v(this.puzzle?Math.min(y,1):y),S=y===b||this.puzzle&&y>=1?g:v(b),E=n(g.x,S.x,z),m=n(g.y,S.y,z),H=p&&y>0?4*z*(1-z)*(a?.1:.26):0,G=y===2?-H:H,k=h(f,1.54,2),I=h(f,3,3.68),D=p?k*(a?.12:.34)-I*(a?.08:.26):0,L=n(g.distance,S.distance,z)+c*(a?.2:.42)+D;t.position.set(E+n(-.18,.21,Math.min(1,f))-c*.16+G,m+.56+c*.075+H*.24,L),t.lookAt(E-c*.06-G*.2,m-c*.04,0),c&&t.rotateZ(c*-.007);let j=Math.min(f,1),B=(a?-1.15:.12)+j*1.65;i.core.position.set((a?.52:t.aspect*1.38)-j*.94,B,-j*2.6),i.core.scale.setScalar((a?.5:.88)*(1-.31*j)),i.core.rotation.y+=-.38-.22*j,i.rotor.rotation.z=-.65,i.core.visible=!this.puzzle&&f<.99,i.contact.visible=i.core.visible&&(this.currentMode===`beauty`||this.currentMode===`chrome`),i.contact.position.set(i.core.position.x,B-2.08*i.core.scale.x,i.core.position.z),i.contact.scale.copy(i.core.scale);let V=(x,R)=>(.5-(x.top+x.height*.47)/o)*2*w*R,U=x=>{let R=s[x-1];return R.bottom>12&&R.top<o&&Math.abs(f-x)<1},N=p&&d>0&&d<1,Y=p?this.shot.galleryExit:0;i.gallery.visible=r>=1e3&&Y<1&&(N||U(1));let u=N&&!a?4*d*(1-d)*.07:0;i.gallery.position.x=Y*(a?3.6:6.3),i.gallery.position.y=V(s[0],L)+u*L*w*2-Y*1.1,i.gallery.position.z=N?-2.9*(1-d):-Y*4.8,this.puzzle&&this.puzzleLayout&&(i.mascot.root.visible=!1,this.framePuzzle(e,f,p)),this.exhibits?.objects.forEach((x,R)=>{let A=R+2;x.visible=U(A),x.visible&&(x.position.y=V(s[R+1],L),R===1&&(x.position.y-=s[R+1].height/o*w*L*.035),R===0&&(x.rotation.y=(A-f)*-.36),R===1&&x.rotation.set(0,-.18+(A-f)*.24,0),R===2&&(x.rotation.z=(A-f)*-.36))});let M=this.exhibits;e===2&&M?.aboutDisplay.parent.visible&&(this.requestOperatorModel(),this.requestModel(`about-display`,[M.aboutDisplay])),e===3&&M?.skillsBackplate.parent.visible&&(this.requestOperatorModel(),this.requestModel(`skills-backplate`,[M.skillsBackplate])),e===4&&M?.beacon.parent.visible&&this.requestModel(`contact-beacon`,[M.beacon]);let T=this.renderer.domElement.dataset;T.sceneChapter!==q[e]&&(T.sceneChapter=q[e])}framePuzzle(e,t,i){let s=this.puzzleLayout,r=this.camera,{width:o,height:a}=this.viewportSize,n=this.puzzle,h=e===0&&this.rally.mobile(),{assembly:p,solve:d,aboutReveal:c}=j(s,e,this.reduced),l=this.puzzleFrame;if(l?.layout===s&&l.active===e&&l.reduced===this.reduced&&l.width===o&&l.height===a&&l.position===t&&l.compactDrive===h&&l.assembly===p&&l.solve===d&&l.aboutReveal===c&&l.shot===this.shot)return;this.puzzleFrame={layout:s,active:e,reduced:this.reduced,width:o,height:a,position:t,compactDrive:h,assembly:p,solve:d,aboutReveal:c,shot:this.shot};let[f,y,b,z]=this.chapterAnchors,w=o<820,v=this.T.MathUtils.lerp,g=(F,Q,K,se,Z=.9)=>({x:F.left+F.width/2,y:F.top+F.height/2+K,size:Math.min(F.width*Q,F.height*Z,se)}),S=o<1e3?48:this.T.MathUtils.clamp(f.width*.14,52,118),E=[g(s.hero,w?.9:.97,w?0:-9,o<700?260:510),{x:f.left+f.width*(o<1e3?.84:.16),y:f.bottom-S*(o<1e3?.45:.42),size:S},g(y,w?.26:.29,w?0:o<1e3?36:65,w?125:188),g(b,.24,0,w?70:123,.38),g(z,w?.45:.55,0,w?128:228,w?.79:.86)];E[2].x=y.left+y.width*(w?.29:.6),E[3].y=b.top+b.height*.485;let m=this.T.MathUtils.smoothstep,H=Math.floor(t),G=Math.min(H+1,4),k=t-H,I=E[H],D=E[G],L=v(I.x,D.x,k),j$1=v(I.y,D.y,k),B=v(I.size,D.size,k);h&&(L=o*.76,j$1=s.header+126,B=Math.min(112,o*.27));let V=i?4*k*(1-k):0,U=H===0?V:0,N=o<1e3,Y=s.header+B*.54;if(V>0){let F=H===3&&N?a-B*.63:s.header+(a-s.header)*(H===2?.64:.53);j$1=v(j$1,F,V*(H===3?N?.94:.63:N?.68:.5)),L+=V*Math.min(o,a)*(H>=2?.035:-.018),B*=1-V*(N?.07:.12)}if(t>0){let F=m(t,0,.45);L=v(L,this.T.MathUtils.clamp(L,B*.54,o-B*.54),F),j$1=v(j$1,this.T.MathUtils.clamp(j$1,Y,a-B*.54),F)}n.root.visible=B>=2,n.pose(p,d);let u=(1-m(t,0,.52))*(1-m(U,0,.42)),M=m(t,1.72,2)*(1-m(t,2,2.28))*(1-m(c,0,.44))*.28,T=1-m(Math.abs(d-Math.round(d)),0,.07);n.setChapter(t,(u+M)*T);let x=[-.63,-.46,-.4-.36*c,-.57,-.54],R=[.38,.38,.32+.1*c,.46,.34],A=[0,0,.045,0,-.095];n.root.rotation.set(v(R[H],R[G],k),v(x[H],x[G],k)-U*.67,v(A[H],A[G],k)+U*.17),r.updateMatrixWorld();let W=this.puzzleRay.set(L/o*2-1,1-j$1/a*2,.5).unproject(r).sub(r.position),J=r.position.z+U*2.1;n.root.position.copy(r.position).addScaledVector(W,-J/W.z);let q=i?this.shot.constellation*m(t,2.74,3)*(1-m(t,3.02,3.4)):+(t===3);this.puzzleReactorWeight=i?this.shot.beacon*m(t,N?3.66:3.23,N?3.99:3.92):0,this.puzzleMapPose=n.root.visible&&(q>0||this.puzzleReactorWeight>0)?{x:L,y:j$1,weight:q,base:n.root.position.clone()}:void 0;let $=2*J*Math.tan(this.T.MathUtils.degToRad(r.fov/2))/a;n.root.scale.setScalar(B*$/v(4.87,4.5,p));let P=this.renderer.domElement.dataset;n.root.visible&&!P.puzzleReady&&(P.puzzleReady=`true`);let O=p.toFixed(5),_=d.toFixed(5);P.puzzleAssembly!==O&&(P.puzzleAssembly=O),P.puzzleTurns!==_&&(P.puzzleTurns=_),this.refreshRallyArena()}refreshRallyArena(){if(!this.portfolioHero||!this.camera||this.studio||this.cubeInspection||this.contextUnavailable){this.rally.setArena();return}let{width:e,height:t}=this.viewportSize,i=e<700||t<500,s=Math.min(i?32:39,e/9,t/10),r=U(s,i),o=r+65,a=t-r-(i?64:32);if(a<=o||e<=2*r){this.rally.setArena();return}this.rally.setArena({left:r,right:e-r,top:o,bottom:a,scale:s},i)}setRallyMode(e){e&&this.refreshRallyArena(),this.updateLoop(),this.render()}frameRally(e){let t=this.rally.drive;if(!t){this.rallyCar&&(this.rallyCar.root.visible=!1);return}this.rallyCar||(this.rallyCar=new Gt$1(this.T,this.host.ownerDocument,this.assets),this.scene.add(this.rallyCar.root)),this.rally.step(e),this.rallyCar.root.visible=!0;let{width:i,height:s}=this.viewportSize;this.rallyCar.place(t,this.camera,i,s,this.elapsed,e,this.reduced)}render=e=>{if(this.disposed||this.hidden||!this.ready||!this.renderer||!this.scene||!this.camera||!this.world)return;let t=e===void 0||!this.lastTime?0:(e-this.lastTime)/1e3,i=Math.min(t,.06);if(e!==void 0&&(this.lastTime=e),this.elapsed+=i,this.studio){let{host:g,scene:S,camera:E,yaw:m,pitch:H,zoom:G}=this.studio,k=this.world.mascot.root,I={width:Math.max(1,g.clientWidth),height:Math.max(1,g.clientHeight)};this.profiler?.begin(t),this.elemental?this.elemental.draw(this.renderer,I,0,!0,this.scene.environment,this.studio):(k.rotation.set(H,m,0),E.position.set(0,.16,Math.max(7,5.5/E.aspect)/G),E.lookAt(0,.02,0),this.renderer.render(S,E)),this.profiler?.end();return}if(this.elemental&&this.currentStage===`core`){this.profiler?.begin(t),this.elemental.draw(this.renderer,this.viewportSize,i,this.reduced,this.scene.environment),this.profiler?.end();return}let s=1-Math.exp(-4*i);this.parallax.x+=(this.pointer.x-this.parallax.x)*s,this.parallax.y+=(this.pointer.y-this.parallax.y)*s;let r=this.portfolioHero&&this.currentStage!==`boot`;if(!r&&!(this.singleExhibit&&this.currentStage===`projects`)){let g=this.reduced?0:.12;this.camera.position.set(this.pose.x+this.parallax.x*g,this.pose.y-this.parallax.y*g,this.pose.z),this.camera.lookAt(this.pose.tx,this.pose.ty,this.pose.tz)}let o=this.framing===`mobile`,a=o?-.8:this.framing===`portrait-tablet`?1.65:this.framing===`tablet`?1.9:2.85,n=this.pose.objectY-this.coreYOffset;this.world.core.position.set(a,n,0),this.world.core.scale.setScalar(this.pose.scale),this.world.contact.position.x=a,this.world.contact.position.y=n-2.14*this.pose.scale,this.world.contact.scale.setScalar(this.pose.scale),this.world.rotor.rotation.y=-.22+(this.reduced?0:Math.sin(this.elapsed*.18)*.09),this.world.core.rotation.y=(this.reduced?.035:Math.sin(this.elapsed*.14)*.055)+this.pulse.value;let h=this.framing===`portrait-tablet`,p=this.viewportSize.height<740,d=o?p?.4:.53:h?.52:this.framing===`tablet`?.62:.7,c=this.world.mascot.root,l=o||this.framing===`desktop`?n-2.14*this.pose.scale+1.59*d:h?-1:-.85;if(c.position.set(o?1:h?1.5:this.framing===`tablet`?.65:.78,l,o?0:.5),c.scale.setScalar(d),c.rotation.y=this.pose.identityTurn+(this.reduced?0:Math.sin(this.elapsed*.16)*.012+this.parallax.x*.02),this.world.identityContact.position.set(c.position.x,c.position.y-1.59*d,c.position.z),this.world.identityContact.scale.setScalar(d),this.portfolioHero&&this.currentStage===`core`){let g=this.stages.chapter()===`home`;if(this.world.contact.visible=!this.puzzle&&!g&&(this.currentMode===`beauty`||this.currentMode===`chrome`),g){let{width:S,height:E}=this.viewportSize,m=S<=850&&S<E;this.world.core.position.set(m?0:this.camera.aspect*1.4,m?1.38:0,0),this.world.core.scale.setScalar(m?.44:.7)}}if(r&&this.frameJourney(),this.singleExhibit&&this.currentStage===`projects`){let g=this.world.plates[this.currentProject],S=1-this.exhibitProgress.value,E=Math.tan(this.T.MathUtils.degToRad(this.camera.fov/2)),m=Math.max(4.15,5.65/this.camera.aspect)/(2*E);this.camera.position.set(8.03,.38,m),this.camera.lookAt(8,-.22,0),g.group.position.set(8+S*.32,S*-.12,S*-.9),g.group.rotation.set(-S*.1,-.105-S*.37,S*-.025),g.group.scale.setScalar(1)}this.world.floor.position.y=this.currentStage===`core`?Math.min(this.world.contact.position.y,this.world.identityContact.position.y)-.025:-2.17,this.world.floor.visible=!this.portfolioHero&&!this.singleExhibit,this.world.plates.forEach((g,S)=>{g.hover+=((this.hoverTarget===S?1:0)-g.hover)*(this.reduced?1:s),g.light.intensity=g.focus*.92+g.hover*.28,this.portfolioHero||(g.image.position.x=this.reduced?0:this.parallax.x*g.hover*.025,g.image.position.z=.08+g.hover*.018)});let f=this.rally.active(),y=!this.reduced;if(this.portfolioHero&&this.world.cinematicLighting(y?this.shot:void 0),this.atmosphere.advance(i),this.portfolioHero&&this.puzzleLayout&&y){let g=this.currentStage===`projects`&&this.hoverTarget>=0,S=this.finePointer?.matches?f||this.pointerOnControl||this.press?.3:g?.55:1:0;this.atmosphere.advanceTilt(this.shot.skyTravel,i,S);let{yaw:E,pitch:m}=this.atmosphere;if(E||m){let H=1.4+.45*this.T.MathUtils.smoothstep(this.shot.skyTravel,.45,1);this.camera.translateX(-E*H),this.camera.translateY(m*H),this.camera.rotateY(E),this.camera.rotateX(m),this.camera.updateMatrixWorld()}}this.portfolioHero&&(this.rally.drive||this.rallyCar)&&this.frameRally(i);let b=this.rallyCar?.root.visible?this.rallyCar.wake:void 0;this.projectPulse=Math.max(0,this.projectPulse-i*1.65),this.cubePulse=this.reduced?0:Math.max(0,this.cubePulse-i*1.35);let z=this.journeyField,w=y&&this.puzzleLayout&&this.chapterAnchors&&this.puzzle?.root.visible&&!this.cubeInspection&&this.inspectionWeight===0?Math.min(1,(.32+z.energy*.32)*(.68+z.flow*.32)+(f?0:(this.ripple?.w??0)*.68)):0;this.profiler?.begin(t),this.space?.prepare(this.renderer,this.viewportSize.width,this.viewportSize.height,y,this.shot,this.performance.pixelRatio<1,i,this.elapsed,this.atmosphere,this.projectPulse,this.selectedSkillBranch,this.cubePulse,b,w,f||!!this.cubeInspection||this.inspectionWeight>0);let v=!1;if(this.puzzle){let g=this.puzzleMapPose;if(g&&this.puzzle.root.visible&&this.puzzleRay){let{width:k,height:I}=this.viewportSize;this.camera.updateMatrixWorld();let D=this.puzzleReactorWeight,{x:L,y:j,weight:B}=g;if(D>0&&this.space){this.reactorCenter??=new this.T.Vector2,this.space.reactorCenter(this.reactorCenter,k,I);let U=this.reactorCenter;L=this.T.MathUtils.lerp(L,U.x,D),j=this.T.MathUtils.lerp(j,U.y,D),B=Math.max(B,D)}let V=this.puzzleRay.set(L/k*2-1,1-j/I*2,.5).unproject(this.camera).sub(this.camera.position);Math.abs(V.z)>1e-5?(V.multiplyScalar((g.base.z-this.camera.position.z)/V.z).add(this.camera.position),this.puzzle.root.position.lerpVectors(g.base,V,B)):this.puzzle.root.position.copy(g.base)}let S=this.renderer.domElement,E=this.viewportSize.width>=850&&(this.performance.pixelRatio>=1||this.stages.chapter()===`home`);v=this.frameCubeInspection(i),this.frameRipple(v||f);let m=this.T.MathUtils.smoothstep(this.shot.skyTravel,3.55,4);this.puzzle.pulse(Math.max(this.cubePulse,w*m*(.12-.05*Math.cos(this.elapsed*2.55)))),this.puzzle.tuneJourneySurface(this.shot.skyTravel,this.journeyField),this.puzzle.animate(i,E,this.reduced,this.atmosphere,this.camera,S.width,S.height,this.journeyField.flow),w>0&&!v&&this.frameEnergyTransfer(this.puzzle.root,i,w);let H=this.particles?.frame(this.puzzle.root,this.shot.skyTravel,this.selectedSkillBranch,this.atmosphere,this.elapsed,this.viewportSize.width,this.viewportSize.height,this.renderer.getPixelRatio(),y&&!v,this.journeyField,Math.max(this.projectPulse,this.cubePulse),i,b,v?0:w)??0,G=String(H);S.dataset.journeyParticles!==G&&(S.dataset.journeyParticles=G)}if(this.renderer.render(this.scene,this.camera),v&&this.inspectionFrame&&this.puzzle){let{position:g,rotation:S,scale:E}=this.inspectionFrame;this.puzzle.root.position.copy(g),this.puzzle.root.quaternion.copy(S),this.puzzle.root.scale.setScalar(E)}this.profiler?.end(),this.projectLabels(),t>0&&this.performance.sample(t)&&(this.renderer.setPixelRatio(this.performance.pixelRatio),this.renderer.shadowMap.enabled=!this.portfolioHero&&this.viewportSize.width>=700&&this.performance.pixelRatio>.75)};frameEnergyTransfer(e,t,i){let s=this.particles,r=this.camera,o=this.energyAnchor,a=this.projected,{width:n,height:h}=this.viewportSize,p=n/h;r.updateMatrixWorld(),e.getWorldPosition(a).project(r),s.source.set((a.x+1)*.5*p,(a.y+1)*.5);let d=this.shot.skyTravel,c=Math.min(3,Math.floor(d)),l=this.T.MathUtils.smoothstep(d,c,c+1);for(let f=c;f<=c+1;f++){let y=f===c?1-l:l,b=0,z=0;if(y>0){if(f===0){let v=Math.min(.33,p*.39),g=this.elapsed*.48,S=Math.cos(g),E=Math.sin(g);o.set((s.source.x+S*v)*h,(1-s.source.y-E*v*.8)*h),b=-E*v*.7,z=S*v*.53}else if(f===1){let v=this.world.plates[this.currentProject];if(n<1e3){let g=this.chapterAnchors[0],S=(this.currentProject+.5)/this.world.plates.length;o.set(g.left+g.width*S,g.bottom-32),z=-.045}else v&&this.world.gallery.visible?(v.group.localToWorld(a.set(-1.35,-1.17*v.surface.scale.y,.18)).project(r),o.set((a.x+1)*n/2,(1-a.y)*h/2),z=-.064,v.light.intensity+=y*i*v.focus*(.66-.29*Math.cos(this.elapsed*2.55))):y=0}else if(f===2)this.space.planetRingAnchor(o,n,h),y*=this.shot.planetVisibility,b=Math.min(.12,p*.18),z=-.085;else if(f===3){let v=this.chapterAnchors[2],g=this.selectedSkillBranch;o.set(v.left+v.width*(Wt[g]??Wt[0]),v.top+v.height*(Ot[g]??Ot[0])),y*=this.shot.constellation,z=g<2?-.055:.055}else this.space.reactorCenter(o,n,h),o.y+=Math.min(n,h)*.078,y*=this.shot.beacon,b=-Math.min(.34,p*.48),z=-.095;let w=Math.min(o.x/n,1-o.x/n,o.y/h,1-o.y/h);y*=this.T.MathUtils.smoothstep(w,-.04,.07)}s.route(f,y,o.x/h,1-o.y/h,b,z,t,f===1||f===3)}}inspectCube(e){e&&this.cubeInspection&&e.pieces!==this.cubeInspection.pieces&&!this.reduced&&(this.cubePulse=Math.max(this.cubePulse,.37));let t=!!e!=!!this.cubeInspection;this.cubeInspection=e,t&&this.portfolioHero&&this.refreshRallyArena(),e&&(this.inspectionLook=e),this.reduced&&this.render()}pulsePlanet(e){!this.ready||this.reduced||this.hidden||this.studio||this.cubeInspection||this.inspectionWeight>0||this.rally.active()||this.stages.chapter()!==`about`||this.shot.planetVisibility<.8||(this.space?.pulsePlanet(this.elapsed,e),this.render())}setJourneyField(e$1){if(!e$1||e$1===this.journeyField)return;let t=e$1.burst>0&&e$1.burst!==this.journeyField.burst;if(this.journeyField=e$1,this.renderer&&(this.renderer.domElement.dataset.journeyField=String(e$1.force)),e$1===e&&(this.cubePulse=0),t&&!this.reduced&&this.puzzle?.root.visible&&this.projected&&this.camera){let i=this.projected.copy(this.puzzle.root.position).project(this.camera);this.atmosphere.touch((i.x+1)/2,(i.y+1)/2),this.cubePulse=1}this.reduced&&this.render()}frameCubeInspection(e){let t=this.puzzle,i=this.puzzleFrame,s=this.camera;if(!i||!t.root.visible)return!1;let r=this.cubeInspection;if(!r&&this.inspectionWeight===0)return!1;let o=this.T,a=+!!r;this.inspectionWeight=this.reduced?a:o.MathUtils.damp(this.inspectionWeight,a,r?10:15,e),!r&&this.inspectionWeight<.002&&(this.inspectionWeight=0),t.pose(r?1:i.assembly,i.solve,r?.pieces);let n=this.inspectionWeight;if(!n)return this.inspectionLook=void 0,!1;let h=t.root,{width:p,height:d}=this.viewportSize,c=this.inspectionFrame??={position:new o.Vector3,rotation:new o.Quaternion,scale:1,target:new o.Vector3,orientation:new o.Quaternion,angles:new o.Euler};c.position.copy(h.position),c.rotation.copy(h.quaternion),c.scale=h.scale.x,s.updateMatrixWorld();let l=s.position.distanceTo(h.position);c.target.set(0,p<761?.29:.27,.5).unproject(s).sub(s.position).normalize().multiplyScalar(l).add(s.position),h.position.lerp(c.target,n);let f=Math.min(p*.84,d*.52),y=2*l*Math.tan(o.MathUtils.degToRad(s.fov/2))*f/(d*4.5)*(this.inspectionLook?.zoom??1);return h.scale.setScalar(o.MathUtils.lerp(c.scale,y,n)),c.angles.set(this.inspectionLook?.pitch??.36,this.inspectionLook?.yaw??-.53,0),h.quaternion.slerp(c.orientation.setFromEuler(c.angles),n),!0}projectLabels(){if(!this.labels.length||!this.camera||!this.projected)return;let{width:e,height:t}=this.viewportSize;this.world?.plates.forEach((i,s)=>{let r=this.labels[s];if(!r)return;this.projected.copy(i.label),i.group.localToWorld(this.projected),this.projected.project(this.camera);let o=(this.projected.x+1)*e/2,a=(1-this.projected.y)*t/2,n=this.currentStage===`projects`&&s===this.currentProject&&i.group.visible&&this.projected.z<1&&o>(this.framing===`mobile`?90:e*.47)&&o<e-90&&a>160&&a<t-100;r.style.visibility=n?`visible`:`hidden`,r.style.transform=`translate3d(${o.toFixed(1)}px,${a.toFixed(1)}px,0) translate(-50%,-50%)`})}hitTest(e){if(this.singleExhibit||this.elemental||!this.host||!this.camera||!this.world||!this.raycaster)return-1;let t=this.portfolioHero?void 0:this.host.getBoundingClientRect(),i=(e.clientX-(t?.left??0))/(t?.width??this.viewportSize.width)*2-1,s=(e.clientY-(t?.top??0))/(t?.height??this.viewportSize.height)*2-1;if(this.raycaster.setFromCamera(new this.T.Vector2(i,-s),this.camera),this.currentStage===`projects`&&this.world.gallery.visible){let r=this.world.plates.filter(a=>a.group.visible).flatMap(a=>a.hitTargets),o=this.raycaster.intersectObjects(r,!1)[0];return o?o.object.userData.projectIndex:-1}return!this.puzzle&&this.currentStage===`core`&&this.stages.chapter()===`home`&&this.raycaster.intersectObjects([this.world.coreBody.procedural,this.world.coreRotor.procedural],!0).length?-2:-1}pointerMoved=e=>{if(!this.host)return;if(this.press&&Math.hypot(e.clientX-this.press.x,e.clientY-this.press.y)>8&&(this.press=void 0),!this.portfolioHero&&e.pointerType===`mouse`&&!this.reduced){let i=this.host.getBoundingClientRect();this.pointer.x=(e.clientX-i.left)/i.width*2-1,this.pointer.y=(e.clientY-i.top)/i.height*2-1}let t=this.hitTest(e);t!==-1&&t!==this.hoverTarget&&this.audio.tone(`hover`),this.hoverTarget=t,this.host.style.cursor=t!==-1?`pointer`:``,this.reduced&&this.render()};moveAtmosphere=e=>{let t=this.cubeTap;t&&t.id===e.pointerId&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>8&&(this.cubeTap=void 0);let{width:i,height:s}=this.viewportSize;if(!this.ready||this.hidden||this.reduced||this.studio||!this.finePointer?.matches||e.pointerType!==`mouse`||!i||!s||e.clientX<0||e.clientX>i||e.clientY<0||e.clientY>s||e.target instanceof Element&&e.target.closest(`dialog, [role="dialog"], [popover], app-ping`)){this.leaveAtmosphere();return}this.pointerOnControl=e.target instanceof Element&&!!e.target.closest(`a, button, input, summary, [role="button"]`),this.atmosphere.move(e.clientX/i,1-e.clientY/s,i/s,e.timeStamp)};leaveAtmosphere=()=>{this.atmosphere.leave()};startCubeTap=e=>{this.cubeTap=void 0,e.isPrimary&&e.button===0&&!this.rippleImpact&&this.cubeHit(e)&&(this.cubeTap={id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp,scroll:window.scrollY})};finishCubeTap=e=>{let t=this.cubeTap;if(!t||t.id!==e.pointerId||(this.cubeTap=void 0,e.timeStamp-t.time>380||Math.abs(window.scrollY-t.scroll)>2||Math.hypot(e.clientX-t.x,e.clientY-t.y)>8||this.rippleImpact))return;let i=this.cubeHit(e);i&&(this.rippleImpact={local:i,time:this.elapsed,scroll:t.scroll},n({kind:`cube`,action:`tap`}))};cubeHit(e){let{width:t,height:i}=this.viewportSize,s=this.puzzle;if(!(!this.ready||!s?.root.visible||!this.camera||!this.raycaster||this.reduced||this.hidden||this.studio||this.cubeInspection||this.inspectionWeight>0||this.rally.active()||!t||!i||e.target instanceof Element&&e.target.closest(`a,button,input,select,textarea,summary,label,dialog,[role="dialog"],[popover],app-ping,[role="button"]`))&&!(this.currentStage===`projects`&&this.hitTest(e)>=0))return this.raycaster.setFromCamera(new this.T.Vector2(e.clientX/t*2-1,1-e.clientY/i*2),this.camera),s.hit(this.raycaster)}frameRipple(e){let t=this.rippleImpact;if(!t)return;let i=(this.elapsed-t.time)/.72;if(e||this.reduced||!this.puzzle?.root.visible||i>=1||Math.abs(window.scrollY-t.scroll)>2){this.clearRipple();return}this.camera.updateMatrixWorld();let s=this.puzzle.root.localToWorld(this.projected.copy(t.local)).project(this.camera),r=.008+.32*i*(2-i),o=Math.min(1,i*24)*(1-i)**2;this.ripple.set((s.x+1)/2,(s.y+1)/2,r,o)}clearRipple(){this.cubeTap=void 0,this.rippleImpact=void 0,this.ripple?.set(0,0,0,0)}pointerLeft=()=>{this.pointer.x=this.pointer.y=0,this.hoverTarget=-1,this.press=void 0,this.host&&(this.host.style.cursor=``),this.reduced&&this.render()};pointerDown=e=>{if(e.button!==0||e.isPrimary===!1)return;let t=this.hitTest(e);t!==-1&&(this.press={x:e.clientX,y:e.clientY,id:e.pointerId,time:e.timeStamp,target:t})};pointerPressed=e=>{let t=this.press;if(this.press=void 0,!t||t.id!==e.pointerId||e.timeStamp-t.time>750||Math.hypot(e.clientX-t.x,e.clientY-t.y)>8)return;let i=this.hitTest(e);i===t.target&&(i>=0?(this.audio.tone(`select`),this.zone.run(()=>{i===this.currentProject&&this.portfolioHero&&this.currentStage===`projects`?this.monitorFlight.openCase(this.stages.projects[i],this.stages.projectNavigationState()):this.stages.activateProject(i)})):i===-2&&this.energize())};visibilityChanged=()=>{this.hidden=document.hidden,this.hidden&&(this.clearRipple(),this.atmosphere.reset()),this.audio.visibility(this.hidden),this.updateLoop(),!this.hidden&&(this.reduced||this.singleExhibit||this.studio)&&this.render()};motionChanged=e=>{this.reduced=e.matches,this.reduced&&(this.clearRipple(),this.atmosphere.reset(),this.skipTransition(),this.pulseTween?.progress(1)),this.updateLoop(),this.render()};contextLost=e=>{if(!this.contextUnavailable){if(this.contextUnavailable=!0,se(this.renderer,this.scene),this.graphicsAttempt++,this.ready=!1,this.assets.fail(),!this.portfolioHero||this.restoredOnce||!this.renderer){this.portfolioHero||e.preventDefault(),this.releaseGraphics();return}e.preventDefault(),this.renderer.domElement.style.visibility=`hidden`,this.updateLoop(),this.profiler?.dispose(),this.profiler=void 0,this.rally.setArena(),this.restorationDeadline=window.setTimeout(()=>this.releaseGraphics(),8e3)}};contextRestored=()=>{this.disposed||!this.contextUnavailable||this.restoredOnce||!this.host||(this.restoredOnce=!0,this.releaseGraphics(),this.contextUnavailable=!1,this.initialize(this.host,this.labels))};setExhibitOnScreen(e){e===this.exhibitOnScreen||this.disposed||(this.exhibitOnScreen=e,this.updateLoop())}updateLoop(){this.lastTime=0,this.performance.reset();let e=!this.ready||this.hidden||!this.exhibitOnScreen||!!this.studio;e?(this.atmosphere.reset(),this.cameraTimeline?.pause(),this.pulseTween?.pause(),this.previewTweens.forEach(i=>i.pause()),this.exhibitTween?.pause()):(this.cameraTimeline?.resume(),this.pulseTween?.resume(),this.previewTweens.forEach(i=>i.resume()),this.exhibitTween?.resume());let t=this.portfolioHero&&this.rally.active();this.renderer?.setAnimationLoop(e||this.reduced&&!t||this.singleExhibit?null:this.render)}useSingleExhibit(){this.singleExhibit=!0}usePortfolioHero(){this.portfolioHero=!0}openStudio(e){if(!this.ready||!this.world||!this.scene||!this.renderer)return!1;this.portfolioHero&&this.rally.setArena(),this.closeElemental(),this.requestOperatorModel();let t=this.T,i=new t.Scene;i.background=new t.Color(`#10161e`),i.environment=this.scene.environment;let s=new t.DirectionalLight(`#fff2e9`,3);s.position.set(-2,3,5);let r=new t.DirectionalLight(`#85d7ff`,2.6);r.position.set(2,1,-3);let o=this.world.mascot.root;return o.position.set(0,0,0),o.scale.setScalar(1),o.visible=!0,i.add(o,s,r,new t.HemisphereLight(`#e0efff`,`#42577b`,2)),this.studio={host:e,scene:i,camera:new t.PerspectiveCamera(34,1,.1,30),yaw:-.12,pitch:0,zoom:1},e.appendChild(this.renderer.domElement),this.renderer.domElement.dataset.studio=`active`,this.observer?.observe(e),this.updateLoop(),this.resize(),!0}poseStudio(e,t,i){this.studio&&(Object.assign(this.studio,{yaw:e,pitch:t,zoom:i}),this.render())}closeStudio(){if(!this.studio||!this.world||!this.scene||!this.renderer)return;this.observer?.unobserve(this.studio.host),this.studio=void 0,this.puzzleFrame=void 0,this.puzzleMapPose=void 0,this.scene.add(this.world.mascot.root),this.world.mascot.root.visible=!1,this.host?.appendChild(this.renderer.domElement),delete this.renderer.domElement.dataset.studio,this.closeElemental();let{width:e,height:t}=this.viewportSize;this.renderer.setSize(e,t),this.updateLoop(),this.render()}async openElemental(e,t=!1){if(!this.ready||this.disposed)return!1;this.elementalRequest?.abort();let i=new AbortController;this.elementalRequest=i;try{let s=this.elemental;if(s){if(!this.reduced&&!t&&await this.withdrawElemental(s,i.signal),i.signal.aborted)return!1;this.releaseElemental(),this.pulseCore()}let r=await e.load(i.signal);return i.signal.aborted||this.disposed||!this.ready?(r.dispose(),!1):(t&&r.finishEntrance(),this.elemental=r,this.renderer.domElement.dataset.elementalStage=`ready`,this.render(),!0)}catch{return!1}finally{this.elementalRequest===i&&(this.elementalRequest=void 0)}}withdrawElemental(e,t){return this.zone.runOutsideAngular(()=>new Promise(i=>{let s={value:0},r=()=>{t.removeEventListener(`abort`,o),this.elementalExit=void 0,i()},o=()=>{this.elementalExit?.kill(),e.withdraw(0),r()};this.elementalExit=this.animation.to(s,{value:1,duration:.34,ease:`power2.inOut`,onUpdate:()=>e.withdraw(s.value),onComplete:r}),t.addEventListener(`abort`,o,{once:!0})}))}controlElemental(e){this.elemental&&(e===`reset`?this.elemental.reset():e===`effects`?this.elemental.toggleEffects():this.elemental.rotate(e===`left`?-1:1),this.reduced&&this.render())}closeElemental(){this.elementalRequest?.abort(),this.elementalRequest=void 0,this.releaseElemental()}releaseElemental(){this.elemental?.dispose(),this.elemental=void 0,this.renderer&&delete this.renderer.domElement.dataset.elementalStage,this.reduced&&this.render()}releaseGraphics(){this.graphicsAttempt++,this.restorationDeadline!==void 0&&(window.clearTimeout(this.restorationDeadline),this.restorationDeadline=void 0),this.observer?.disconnect(),this.observer=void 0,this.motion?.removeEventListener(`change`,this.motionChanged),typeof document<`u`&&document.removeEventListener(`visibilitychange`,this.visibilityChanged),this.host?.removeEventListener(`pointermove`,this.pointerMoved),this.host?.removeEventListener(`pointerleave`,this.pointerLeft),this.host?.removeEventListener(`pointerdown`,this.pointerDown),this.host?.removeEventListener(`pointerup`,this.pointerPressed),this.host?.removeEventListener(`pointercancel`,this.pointerLeft),this.clearRipple(),this.atmosphereListeners?.abort(),this.atmosphereListeners=void 0,this.atmosphere.reset(),this.closeStudio(),this.closeElemental(),this.mediaVersion++,this.previews.clear(),this.previewTweens.forEach(i=>i.kill()),this.previewTweens.clear(),this.profiler?.dispose(),this.profiler=void 0,this.renderer?.setAnimationLoop(null),se(this.renderer,this.scene),this.cameraTimeline?.kill(),this.pulseTween?.kill(),this.exhibitTween?.kill(),this.modelSlots?.dispose(),this.modelSlots=void 0,this.requestedModels.clear(),this.stages.transitioning.set(!1);let e=new Set,t=new Set;this.portfolioHero&&this.rally.setArena(),this.rallyCar?.dispose(),this.rallyCar=void 0,this.space?.dispose(),this.space=void 0,this.puzzle?.dispose(),this.particles?.dispose(),this.scene?.traverse(i=>{let s=i;s.geometry&&e.add(s.geometry),s.material&&(Array.isArray(s.material)?s.material:[s.material]).forEach(r=>t.add(r))}),e.forEach(i=>i.dispose()),t.forEach(i=>i.dispose()),this.particles=void 0,this.puzzle=void 0,this.puzzleFrame=void 0,this.puzzleMapPose=void 0,this.world?.dispose(),this.environment?.dispose(),this.renderer?.domElement.removeEventListener(`webglcontextlost`,this.contextLost),this.renderer?.domElement.removeEventListener(`webglcontextrestored`,this.contextRestored),this.renderer?.dispose(),this.renderer?.forceContextLoss(),this.renderer?.domElement.remove(),this.scene?.clear(),this.labels.forEach(i=>{i.style.visibility=`hidden`}),this.renderer=void 0,this.scene=void 0,this.world=void 0,this.exhibits=void 0,this.environment=void 0,this.viewportSize={width:0,height:0}}ngOnDestroy(){this.disposed=!0,this.ready=!1,this.releaseGraphics()}static ɵfac=function(t){return new(t||C)};static ɵprov=Z({token:C,factory:C.ɵfac})};var $t=[`mount`];var Zt=[`projectLabel`];var Kt=(C,e)=>e.slug;function ei(C,e){if(C&1){let t=Jv();Ua(0,`button`,5,1),Ff(`click`,function(){let s=yl(t).$index,r=tI(2);return vl(r.select(s))}),Ua(2,`span`,6),DI(3),Ga(),Ua(4,`strong`),DI(5),Ga(),Ua(6,`small`),DI(7),Ua(8,`span`,7),DI(9,`↗`),Ga()()()}if(C&2){let t=e.$implicit,i=e.$index,s=tI(2);$f(`archive-label--image`,s.previews.state(t.id)===`ready`),Lf(`title`,s.language.t(`experience.project.open`)),xf(`aria-pressed`,s.stages.projectIndex()===i)(`aria-description`,t.name+` · `+s.previewDescription(t.id)),Mm(3),Wf(`0`,i+1,` / `,t.cover),Mm(2),Gf(t.name),Mm(2),Wa(``,s.language.t(`project.details`),` `)}}function ti(C,e){if(C&1&&(Ua(0,`div`,3),qv(1,ei,10,9,`button`,4,Kt),Ga()),C&2){let t=tI();xf(`aria-label`,t.language.t(`experience.project`)),Mm(),zv(t.stages.projects)}}var Bt=class C{exhibitIndex=mR(null);exhibitInstant=mR(!1);portfolioHero=mR(!1);archiveLabels=mR(!0);skillBranch=mR(0);cubeInspection=mR();journeyField=mR();mount=yR.required(`mount`);labels=vR(`projectLabel`);scene=D(fe);assets=D(g);rally=D(D$1);stages=D(K);language=D(ap);previews=D(v);constructor(){let e=D(le$1);sm(()=>{let t=this.mount().nativeElement;if(this.exhibitIndex()!==null&&this.scene.useSingleExhibit(),this.portfolioHero()&&this.scene.usePortfolioHero(),this.scene.initialize(t,this.labels().map(i=>i.nativeElement)),this.exhibitIndex()!==null&&typeof IntersectionObserver<`u`){let i=new IntersectionObserver(([s])=>this.scene.setExhibitOnScreen(s.intersectionRatio>=.5),{threshold:.5});i.observe(t),e.onDestroy(()=>i.disconnect())}}),uo(()=>{this.assets.phase()===`ready`&&this.scene.mode(this.exhibitIndex()===null?this.stages.renderMode():`beauty`)}),uo(()=>{this.assets.phase()===`ready`&&this.portfolioHero()&&this.scene.selectSkillBranch(this.skillBranch())}),uo(()=>{this.portfolioHero()&&this.scene.inspectCube(this.cubeInspection())}),uo(()=>{let t=this.journeyField();this.portfolioHero()&&t&&this.scene.setJourneyField(t)}),uo(()=>{if(this.portfolioHero()&&this.assets.phase()===`ready`){let t=this.rally.active();Jf(()=>this.scene.setRallyMode(t))}}),uo(()=>{if(this.assets.phase()===`ready`){let t=this.exhibitIndex(),i=t===null?this.stages.stage():`projects`,s=t??this.stages.projectIndex(),r=this.exhibitInstant();Jf(()=>{this.scene.stage(i,s,t===null?this.stages.consumeResumeMotion():r)})}})}setChapterPositions(e,t,i,s){this.scene.setChapterPositions(e,t,i,s)}openStudio(e){return this.scene.openStudio(e)}poseStudio(e,t,i){this.scene.poseStudio(e,t,i)}closeStudio(){this.scene.closeStudio()}openElemental(e,t=!1){return this.scene.openElemental(e,t)}closeElemental(){this.scene.closeElemental()}controlElemental(e){this.scene.controlElemental(e)}energize(){this.scene.energize()}pulsePlanet(e){this.scene.pulsePlanet(e)}skipTransition(){this.scene.skipTransition()}select(e){this.stages.activateProject(e)}retryPreview(){this.scene.retryPreview()}previewDescription(e){let t=y(e);return t?t.alt[this.language.activeLanguage()]:this.language.t(`experience.preview.missing`)}static ɵfac=function(t){return new(t||C)};static ɵcmp=nv({type:C,selectors:[[`app-webgl-viewport`]],viewQuery:function(t,i){t&1&&Hf(i.mount,$t,5)(i.labels,Zt,5),t&2&&oI(2)},inputs:{exhibitIndex:[1,`exhibitIndex`],exhibitInstant:[1,`exhibitInstant`],portfolioHero:[1,`portfolioHero`],archiveLabels:[1,`archiveLabels`],skillBranch:[1,`skillBranch`],cubeInspection:[1,`cubeInspection`],journeyField:[1,`journeyField`]},features:[_I([fe,le])],decls:3,vars:1,consts:[[`mount`,``],[`projectLabel`,``],[1,`webgl-mount`],[`role`,`group`,1,`archive-labels`],[`type`,`button`,1,`archive-label`,3,`archive-label--image`,`title`],[`type`,`button`,1,`archive-label`,3,`click`,`title`],[1,`archive-file`],[`aria-hidden`,`true`]],template:function(t,i){t&1&&(Rf(0,`div`,2,0),Bv(2,ti,3,1,`div`,3)),t&2&&(Mm(2),Uv(i.exhibitIndex()===null&&i.archiveLabels()?2:-1))},styles:[`[_nghost-%COMP%]{position:fixed;inset:0;display:block;overflow:hidden;z-index:0}.webgl-mount[_ngcontent-%COMP%]{position:absolute;inset:0;display:block;overflow:hidden}.archive-labels[_ngcontent-%COMP%]{position:absolute;inset:0;pointer-events:none}.archive-label[_ngcontent-%COMP%]{position:absolute;top:0;left:0;visibility:hidden;width:244px;min-height:44px;padding:6px 12px;background:#0b1018f5;border:1px solid rgba(255,255,255,.1294117647);border-radius:4px;text-align:left;color:#edf2f5;cursor:pointer;pointer-events:auto;line-height:1.4}.archive-label[_ngcontent-%COMP%]:hover, .archive-label[_ngcontent-%COMP%]:focus-visible{background:#111d27;outline:2px solid var(--%NS%scene-accent, var(--%NS%accent));outline-offset:3px}.archive-file[_ngcontent-%COMP%]{display:block;font:10px/1.6 Consolas,monospace;color:var(--%NS%scene-accent, var(--%NS%accent))}.archive-label[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:none;font-size:13px;font-weight:500}.archive-label--image[_ngcontent-%COMP%]{min-height:44px}.archive-label--image[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:none}.archive-label[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{display:block;font-size:10px;color:#e1e7eb;margin-top:3px}.archive-label[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{float:right;color:var(--%NS%scene-accent, var(--%NS%accent));font-size:14px}@media(max-width:699px){.archive-labels[_ngcontent-%COMP%]{display:none}}`]})};export{Bt as t};