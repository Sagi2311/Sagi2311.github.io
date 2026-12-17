import{n as l,t as k}from"./chunk-KOOFp351.js";import{$t as mR,At as _I,Cn as vl,D as Ga,Dt as Z,Gt as jf,Ln as zv,M as Hf,N as Jf,Nn as yl,Nt as ap,O as Gf,On as xf,P as Jv,Sn as vR,V as Mm,Zt as le,_t as Wf,an as oI,bn as tI,ct as Ua,dt as Uv,en as me,et as Rf,gt as Wa,in as nv,jn as yR,m as Bv,mn as qv,n as $f,v as D,vn as sm,xn as uo,y as DI,z as Lf}from"./chunk-6j9rPjZd.js";import{r as K$1,u as q}from"./chunk-CbCXgvHt.js";import{n as U}from"./chunk-N3ChNWOx.js";import{n as t,t as n}from"./chunk-agCrRwmI.js";import{a as E,c as g,d as O,f as x,o as F,p as y,s as v,t as h,v as D$1}from"./main-QB3S4WU7.js";import{t as e}from"./chunk-CSmo16Y9.js";import{o as j}from"./chunk-BNPJmYzC.js";import{n as q$1,t as ae}from"./chunk-Ba6ctYsY.js";import{t as Gt$1}from"./chunk-trIDkNLq.js";var ce=class z{cap=1;pressureSeconds=0;headroomSeconds=0;recoveryHold=5;recoveryTrial=0;pixelRatio=1;initialize(e){return this.cap=this.viewportCap(e),this.pixelRatio=this.cap,this.recoveryHold=5,this.reset(),this.pixelRatio}constrain(e){let t=this.viewportCap(e);return t!==this.cap&&(this.cap=t,this.pixelRatio=Math.min(this.pixelRatio,t),this.reset()),this.pixelRatio}reset(){this.pressureSeconds=0,this.headroomSeconds=0,this.recoveryTrial=0}sample(e){if(!Number.isFinite(e)||e<=0)return!1;if(e>=.25)return this.reset(),!1;let t=Math.min(e,.05);if(this.recoveryTrial=Math.max(0,this.recoveryTrial-t),e>.025){this.headroomSeconds=0;let i=Math.min(this.cap,.75);return this.pixelRatio<=i||(this.pressureSeconds+=t,this.pressureSeconds<.85)?!1:(this.recoveryTrial>0&&(this.recoveryHold=Math.min(20,this.recoveryHold*2)),this.pixelRatio=Math.max(i,this.pixelRatio-.25),this.reset(),!0)}return e<.017?(this.pressureSeconds=0,this.pixelRatio>=this.cap||(this.headroomSeconds+=e,this.headroomSeconds<this.recoveryHold)?!1:(this.pixelRatio=Math.min(this.cap,this.pixelRatio+.25),this.headroomSeconds=0,this.recoveryTrial=2,!0)):(this.pressureSeconds=Math.max(0,this.pressureSeconds-e*1.5),this.headroomSeconds=Math.max(0,this.headroomSeconds-e*2),!1)}viewportCap(e){let t=window.devicePixelRatio;return Math.min(Number.isFinite(t)&&t>0?t:1,e<700?1.25:1.75)}static ɵfac=function(t){return new(t||z)};static ɵprov=Z({token:z,factory:z.ɵfac})};var Vt=[`home`,`projects`,`about`,`skills`];var he=z=>Math.max(0,Math.min(1,z));function Gt(z,e,t){let i=he((z-.21*e)/.79);return{t:i,radius:t*(1-i**1.55),bend:(.14+e*.16)*i*i+1.32*i**8}}var Re=class{letters=new Intl.Segmenter;layer;last=``;source;frame(e,t){let i=Math.floor(e),s=(e-i-.32)/.47;if(!t||s<=0||s>=1||i>=Vt.length){this.source&&this.dispose();return}let r=document.getElementById(`journey-`+Vt[i]+`-title`);if(!r||r.matches(`:focus-visible`)||r.closest(`[data-narrative]:has(:focus-visible)`)||document.getSelection()?.containsNode(r,!0)){this.dispose();return}let o=innerWidth,a=innerHeight,l=[e,o,a,r.textContent,document.fonts.status].join(`/`);if(this.last===l&&r===this.source)return;let c=r.getBoundingClientRect();if(c.top>a||!c.width||!r.closest(`[data-pinned]`)&&c.bottom<-a*.58){this.dispose();return}r!==this.source&&this.dispose(),this.source=r,this.last=l,this.layer||(this.layer=document.createElement(`canvas`),this.layer.className=`tidal-type`,this.layer.setAttribute(`aria-hidden`,`true`),this.layer.style.cssText=`position:fixed;inset:0;pointer-events:none;z-index:2;width:100%;height:100%`,document.body.append(this.layer));let p=this.layer,d=Math.min(devicePixelRatio,1.5);(p.width!==Math.round(o*d)||p.height!==Math.round(a*d))&&(p.width=Math.round(o*d),p.height=Math.round(a*d));let n=p.getContext(`2d`);if(!n)return this.dispose();let h=he(s*8),v=he((s-.18)/.34),g=Math.max(0,a*.15-c.top)*v*(2-v),b=String(1-h);r.style.opacity!==b&&(r.style.opacity=b),n.resetTransform(),n.clearRect(0,0,p.width,p.height),n.scale(d,d);let S=t.x*o,x=(1-t.y)*a,f=o<a?-1:1,y=document.createRange(),R=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),M=0;for(let u=R.nextNode();u;u=R.nextNode()){let k=getComputedStyle(u.parentElement),G=k.animationName===`hero-arrival`&&k.transform!==`none`?new DOMMatrixReadOnly(k.transform).m42:0,H=parseFloat(k.fontSize);n.font=[k.fontStyle,k.fontWeight,k.fontSize,k.fontFamily].join(` `),n.textBaseline=`middle`,n.textAlign=`center`;for(let{segment:j,index:O}of this.letters.segment(u.textContent??``)){if(!j.trim())continue;y.setStart(u,O),y.setEnd(u,O+j.length);let A=y.getBoundingClientRect();if(!A.width)continue;let D=A.left+A.width/2-S,W=A.top+A.height/2+g-G-x,I=Math.hypot(D,W),N=Math.atan2(W,D),X=++M*.618034%1,Q=a*t.z*1.09,{t:m,radius:E,bend:P}=Gt(s,X,I-Q),w=N+f*P,C=h*he((1-m)*5);n.save(),n.translate(S+Math.cos(w)*(E+Q),x+Math.sin(w)*(E+Q)),n.rotate(f*P*2.3),n.scale(1+m*.3,1-m*.94),n.globalAlpha=C*he((.85-m)*3),n.fillStyle=k.color,n.fillText(j,0,0),n.restore();for(let L=0;L<22;L++){let F=(X+L*.381966)%1,_=Gt(s,F,I-Q),B=N+f*_.bend+.04*Math.sin(L*31+M),q=_.radius+Q+H*.14*Math.cos(L*7);n.save(),n.translate(S+q*Math.cos(B),x+q*Math.sin(B)),n.rotate(B-f*_.t**4),n.globalAlpha=h*he((_.t-.16)*2)*(1-_.t**12),n.fillStyle=L%4?`#ff9854`:`#fff2cf`,n.fillRect(0,0,1+_.t**3*17,.8+F),n.restore()}}}}dispose(){this.source?.style.removeProperty(`opacity`),this.layer?.remove(),this.layer=this.source=void 0,this.last=``}};var Te=class{constructor(e,t,i=!0){this.T=e;this.root=new e.Group,this.root.name=`operator-sculpture`,this.root.visible=!1;let s=this.finish(`ink-hair`,526344,.75,0),r=this.finish(`porcelain`,15329765,.82,0),o=this.finish(`graphite`,1579032,.82,.08),a=this.finish(`brushed-silver`,11184810,.4,.85),l=this.finish(`expression`,328965,1,0),c=m=>{let E=new e.Group;return E.name=m,this.root.add(E),E},p=c(`mascot-face`),d=c(`mascot-hair`),n=c(`mascot-expression`),h=c(`mascot-headphones`),v=c(`mascot-jacket`),g=c(`mascot-collar`),b=c(`mascot-mount`),S=[[-.46,.012,.025],[-.4,.095,.12],[-.28,.26,.27],[-.04,.46,.43],[.3,.57,.51],[.6,.6,.52],[.92,.56,.45],[1.13,.36,.29],[1.23,.012,.035]],x=m=>.28*e.MathUtils.clamp((.2-m)/.66,0,1)**2,f=this.profile(S),y=f.attributes.position;for(let m=0;m<y.count;m++)y.setZ(m,y.getZ(m)+x(y.getY(m)));f.computeVertexNormals(),this.mesh(p,f,r);let R=new e.CatmullRomCurve3(S.map(([m,E,P])=>new e.Vector3(E,m,P))),M=(m,E)=>{let P=0,w=1;for(let L=0;L<16;L++){let F=(P+w)/2;R.getPoint(F).y<E?P=F:w=F}let C=R.getPoint((P+w)/2);return new e.Vector3(m,E,C.z*Math.sqrt(Math.max(0,1-(m/C.x)**2))+x(E)+.008)};this.mesh(d,this.profile([[-.23,.14,.1],[-.13,.55,.26],[.1,.82,.43],[.52,.96,.59],[1,.99,.62],[1.4,.85,.51],[1.76,.54,.28],[1.89,.02,.025]],20,28),s,[0,0,-.35]);let u=new e.Shape;u.moveTo(-.53,-.08),u.bezierCurveTo(-.59,-.19,-.68,-.34,-.83,-.27),u.bezierCurveTo(-.73,-.25,-.72,-.15,-.78,-.12),u.bezierCurveTo(-.93,-.19,-1.07,-.07,-1.04,.04),u.bezierCurveTo(-1,-.02,-.94,.06,-.98,.12),u.bezierCurveTo(-1.15,.05,-1.24,.24,-1.16,.36),u.bezierCurveTo(-1.16,.25,-1.02,.31,-1.06,.41),u.bezierCurveTo(-1.22,.4,-1.29,.57,-1.2,.72),u.bezierCurveTo(-1.21,.6,-1.05,.65,-1.04,.74),u.bezierCurveTo(-1.22,.79,-1.25,.91,-1.15,1.07),u.bezierCurveTo(-1.17,.94,-.98,1,-.96,1.13),u.bezierCurveTo(-1.12,1.13,-1.22,1.33,-1.1,1.48),u.bezierCurveTo(-1.11,1.32,-.87,1.4,-.83,1.49),u.bezierCurveTo(-.99,1.58,-.96,1.77,-.85,1.85),u.bezierCurveTo(-.91,1.66,-.61,1.61,-.53,1.74),u.bezierCurveTo(-.66,1.87,-.58,2,-.45,2.06),u.bezierCurveTo(-.54,1.92,-.27,1.77,-.13,1.82),u.bezierCurveTo(-.24,2.03,-.1,2.13,.04,2.08),u.bezierCurveTo(-.12,2.04,.15,1.87,.26,1.82),u.bezierCurveTo(.43,1.96,.7,1.97,.75,1.73),u.bezierCurveTo(.64,1.87,.53,1.78,.58,1.68),u.bezierCurveTo(.78,1.76,.98,1.66,.96,1.52),u.bezierCurveTo(.86,1.62,.83,1.45,.91,1.38),u.bezierCurveTo(1.08,1.33,1.2,1.41,1.18,1.54),u.bezierCurveTo(1.31,1.29,1.14,1.15,1.03,1.17),u.bezierCurveTo(1.1,1.02,1.26,1.07,1.26,1.22),u.bezierCurveTo(1.37,.99,1.18,.86,1.08,.85),u.bezierCurveTo(1.16,.73,1.32,.85,1.3,.96),u.bezierCurveTo(1.42,.65,1.18,.56,1.08,.59),u.bezierCurveTo(1.14,.41,1.28,.5,1.28,.6),u.bezierCurveTo(1.32,.36,1.13,.27,1.04,.3),u.bezierCurveTo(1.13,.15,1.22,.22,1.23,.31),u.bezierCurveTo(1.21,.07,.99,.06,.94,.14),u.bezierCurveTo(.97,-.04,1.08,0,1.11,.07),u.bezierCurveTo(1.09,-.15,.87,-.2,.81,-.1),u.bezierCurveTo(.8,-.25,.91,-.24,.94,-.19),u.bezierCurveTo(.86,-.4,.66,-.29,.54,-.11),u.bezierCurveTo(.58,.14,.62,.4,.59,.64),u.bezierCurveTo(.56,1.03,-.48,1.06,-.56,.64),u.bezierCurveTo(-.61,.39,-.56,.13,-.53,-.08),u.closePath(),this.mesh(d,this.hairMantle(u),s,[0,0,-.06]),[[.36,.19,[[.21,1.47,.03],[-.11,1.78,.56],[-.93,1.32,.58],[-.86,.75,.48]]],[.27,.13,[[.25,1.34,.2],[-.12,1.16,.73],[-.62,.4,.7],[-.44,.48,.55]]],[.24,.11,[[.43,1.22,.25],[.22,1.11,.77],[.04,.35,.73],[-.23,.43,.61]]],[.34,.18,[[.25,1.5,.03],[.75,1.68,.53],[1.02,.9,.56],[.72,.66,.51]]],[.16,.1,[[.53,1.01,.53],[.72,.8,.69],[.46,.54,.67],[.61,.37,.47]]],[.12,.09,[[-.7,.72,.03],[-.57,.51,.08],[-.67,.19,.04],[-.55,.12,-.06]]],[.11,.08,[[.7,.57,.04],[.61,.33,.08],[.66,.1,.02],[.54,.02,-.1]]]].forEach(([m,E,P])=>this.mesh(d,this.lock(P,m,E),s));for(let m of[-1,1]){let E=[.1,.24,.39,.52].map(P=>M(m*P,.3-P*.025));this.mesh(n,new e.TubeGeometry(new e.CatmullRomCurve3(E),16,.016,6,!1),l)}this.mesh(n,new e.TubeGeometry(new e.CatmullRomCurve3([M(-.2,-.205),M(0,-.207),M(.2,-.215)]),16,.013,6,!1),l),d.updateWorldMatrix(!0,!0);let G=new e.Raycaster,H=Array.from({length:33},(m,E)=>{let P=E/32*Math.PI,w=Math.cos(P)*.94,C=.61+Math.sin(P)*1.02;G.set(new e.Vector3(w,C,3),new e.Vector3(0,0,-1));let L=G.intersectObject(d,!0)[0];return new e.Vector3(w,C,Math.max(.18,(L?.point.z??.15)+.045))}),j=H.map((m,E)=>{let P=0,w=0;for(let C=-3;C<=3;C++){let L=4-Math.abs(C);P+=H[e.MathUtils.clamp(E+C,0,32)].z*L,w+=L}return new e.Vector3(m.x,m.y,P/w)}),O=Math.max(0,...H.map((m,E)=>m.z-j[E].z))+.01;j.forEach(m=>m.z+=O);let A=new e.CatmullRomCurve3(j);this.mesh(h,new e.TubeGeometry(A,64,.03,8,!1),r);let D=new e.CatmullRomCurve3(A.getPoints(32).map(m=>new e.Vector3(m.x,m.y-.008,m.z-.025)));this.mesh(h,new e.TubeGeometry(D,64,.045,8,!1),o);for(let m of[-1,1]){let E=new e.Group;E.position.set(m*.79,.35,.18),E.rotation.set(0,m*.48,m*.12),E.updateMatrix();let P=(L,F,_)=>{let B=this.mesh(h,L,F,_);return B.applyMatrix4(E.matrix),B};P(this.plate(.34,.7,.16,.12),s,[0,0,-.13]),P(this.plate(.27,.61,.07,.08),a,[0,0,.025]),P(this.plate(.17,.49,.022,.05),o,[0,0,.096]);let w=new e.CatmullRomCurve3([A.getPoint(m===1?0:1),new e.Vector3(m*.91,.74,.18),new e.Vector3(m*.8,.7,.18)]);this.mesh(h,new e.TubeGeometry(w,8,.015,6,!1),a);let C=this.mesh(h,new e.CylinderGeometry(.027,.027,.018,16),l,[0,-.21,.125]);C.rotation.x=Math.PI/2,C.applyMatrix4(E.matrix)}this.mesh(g,this.profile([[-.82,.24,.17],[-.62,.24,.18],[-.47,.19,.16],[-.3,.16,.15]],12,24),r,[0,0,.02]);let W=[[-1.45,.76,.27],[-1.32,.9,.34],[-1.05,.95,.37],[-.81,.72,.31],[-.6,.31,.19],[-.53,.23,.15]];this.mesh(v,this.profile(W),o);let I=new e.CatmullRomCurve3(W.map(([m,E,P])=>new e.Vector3(E,m,P))),N=(m,E=.04)=>{let P=m.attributes.position,w=[],C=[],L=(T,U,Y,V)=>{if(V===0){for(let Z of[T,U,Y])w.push(Z.x,Z.y,Z.z),C.push(Z.x,Z.y);return}let $=T.clone().add(U).multiplyScalar(.5),ee=U.clone().add(Y).multiplyScalar(.5),re=Y.clone().add(T).multiplyScalar(.5);L(T,$,re,V-1),L($,U,ee,V-1),L(re,ee,Y,V-1),L($,ee,re,V-1)};for(let T=0;T<P.count;T+=3){let U=new e.Vector3().fromBufferAttribute(P,T),Y=new e.Vector3().fromBufferAttribute(P,T+1),V=new e.Vector3().fromBufferAttribute(P,T+2);L(U,Y,V,Math.abs(U.z-Y.z)<1e-6&&Math.abs(U.z-V.z)<1e-6?2:0)}m.setAttribute(`position`,new e.Float32BufferAttribute(w,3)),m.setAttribute(`uv`,new e.Float32BufferAttribute(C,2)),m.deleteAttribute(`normal`),m.clearGroups();let F=m.attributes.position;for(let T=0;T<F.count;T++){let U=F.getX(T),Y=F.getY(T),V=0,$=1;for(let Z=0;Z<16;Z++){let We=(V+$)/2;I.getPoint(We).y<Y?V=We:$=We}let ee=I.getPoint((V+$)/2),re=ee.z*Math.sqrt(Math.max(0,1-(U/ee.x)**2));F.setZ(T,F.getZ(T)+Math.max(.1,re)+E+.045*e.MathUtils.smoothstep(Math.abs(U),.2,.6))}m.computeVertexNormals();let _=m.attributes.normal,B=new Map,q=T=>[F.getX(T),F.getY(T),F.getZ(T)].map(U=>Math.round(U*1e5)).join(`,`);for(let T=0;T<F.count;T++){let U=q(T),Y=B.get(U)??new e.Vector3;Y.add(new e.Vector3().fromBufferAttribute(_,T)),B.set(U,Y)}B.forEach(T=>T.normalize());for(let T=0;T<F.count;T++){let U=B.get(q(T));_.setXYZ(T,U.x,U.y,U.z)}return m};for(let m of[-1,1])this.mesh(g,N(this.polygon([[.18,-.49],[.39,-.59],[.64,-.87],[.41,-.94],[.49,-1.11],[.16,-1.35],[.24,-.85]].map(([P,w])=>[m*P,w]),.045)),r);this.mesh(g,N(this.polygon([[-.21,-.6],[.21,-.6],[.17,-1.05],[0,-1.32],[-.17,-1.05]],.025),.015),r),this.mesh(b,new e.CylinderGeometry(.77,.81,.12,48),o,[0,-1.52,0]);let X=this.mesh(b,new e.TorusGeometry(.77,.009,6,64),a,[0,-1.48,0]);if(X.rotation.x=Math.PI/2,!i)return;let Q=new Set;for(let m of this.root.children){let E=new Map;for(let P of m.children){P.updateMatrix(),Q.add(P.geometry);let w=P.geometry.clone().applyMatrix4(P.matrix),C=w.index?w.toNonIndexed():w;C!==w&&w.dispose();let L=P.material;E.has(L)||E.set(L,[]),E.get(L).push(C)}m.clear();for(let[P,w]of E){let C=t(w);if(w.forEach(F=>F.dispose()),!C)throw new Error(`Incompatible sculpture geometry.`);let L=new e.Mesh(C,P);L.castShadow=L.receiveShadow=!0,m.add(L)}}Q.forEach(m=>m.dispose())}T;root;materials=[];setMode(e){for(let t of this.materials){let i=t.material;i.wireframe=e===`wireframe`,i.color.copy(t.color),e===`wireframe`&&i.color.setHex(12303291),e===`chrome`&&i.color.setHex(12171705),i.transparent=e===`xray`,i.opacity=e===`xray`?.13:1,i.depthWrite=e!==`xray`,i.roughness=e===`chrome`?.2:t.roughness,i.metalness=e===`chrome`?1:t.metalness,i.needsUpdate=!0}}finish(e,t,i,s){let r=new this.T.MeshPhysicalMaterial({color:t,roughness:i,metalness:s,envMapIntensity:s>.5?.6:e===`ink-hair`?.17:.08,specularIntensity:s>.5?.5:e===`ink-hair`?.3:.1});return r.name=e,this.materials.push({material:r,color:r.color.clone(),roughness:i,metalness:s}),r}mesh(e,t,i,s=[0,0,0]){let r=new this.T.Mesh(t,i);return r.position.set(s[0],s[1],s[2]),e.add(r),r}polygon(e,t){let i=new this.T.Shape;return e.forEach(([s,r],o)=>o?i.lineTo(s,r):i.moveTo(s,r)),i.closePath(),new this.T.ExtrudeGeometry(i,{depth:t,steps:1,bevelEnabled:!0,bevelSegments:2,bevelSize:.012,bevelThickness:.012})}hairMantle(e){let t=this.T,i=new t.ExtrudeGeometry(e,{depth:.22,bevelEnabled:!0,bevelSize:.018,bevelThickness:.045,bevelSegments:2,curveSegments:6}),s=e.getPoints(6),r=[],o=[],a=[],l=new Map,c=h=>{let v=1/0;for(let G=1;G<s.length;G++){let H=s[G-1],j=s[G],O=j.x-H.x,A=j.y-H.y,D=t.MathUtils.clamp(((h.x-H.x)*O+(h.y-H.y)*A)/(O*O+A*A||1),0,1);v=Math.min(v,Math.hypot(h.x-H.x-O*D,h.y-H.y-A*D))}let g=.14*Math.sin(Math.min(1,v/.2)*Math.PI/2),b=t.MathUtils.smoothstep(Math.abs(h.x),.65,1.2),S=Math.max(b,t.MathUtils.smoothstep(h.y,1.4,2.05)),x=(-.16-.32*b+.08*Math.sin(h.y*1.7+h.x*.4))*S,M=.265+g+x-(.025+.62*t.MathUtils.smoothstep(v,.02,.3))*(1-t.MathUtils.clamp((h.z+.045)/.31,0,1)),u=[h.x,h.y,M].map(G=>Math.round(G*1e6)).join(`,`),k=l.get(u);return k===void 0&&(k=r.length/3,l.set(u,k),r.push(h.x,h.y,M),a.push((h.x+1.5)/3,(h.y+.5)/3)),k},p=(h,v,g,b)=>{if(b===0){o.push(c(h),c(v),c(g));return}let S=h.clone().add(v).multiplyScalar(.5),x=v.clone().add(g).multiplyScalar(.5),f=g.clone().add(h).multiplyScalar(.5);p(h,S,f,b-1),p(S,v,x,b-1),p(f,x,g,b-1),p(S,x,f,b-1)},d=i.attributes.position;for(let h=0;h<d.count;h+=3){let v=new t.Vector3().fromBufferAttribute(d,h),g=new t.Vector3().fromBufferAttribute(d,h+1),b=new t.Vector3().fromBufferAttribute(d,h+2),S=[v,g,b].every(f=>Math.abs(f.z-.265)<1e-5),x=[v,g,b].every(f=>Math.abs(f.z+.045)<1e-5);p(v,g,b,S?2:x?1:0)}i.dispose();let n=new t.BufferGeometry;return n.setAttribute(`position`,new t.Float32BufferAttribute(r,3)),n.setAttribute(`uv`,new t.Float32BufferAttribute(a,2)),n.setIndex(o),n.computeVertexNormals(),n}plate(e,t,i,s){let r=new this.T.Shape,o=-e/2,a=-t/2;return r.moveTo(o+s,a),r.lineTo(o+e-s,a),r.quadraticCurveTo(o+e,a,o+e,a+s),r.lineTo(o+e,a+t-s),r.quadraticCurveTo(o+e,a+t,o+e-s,a+t),r.lineTo(o+s,a+t),r.quadraticCurveTo(o,a+t,o,a+t-s),r.lineTo(o,a+s),r.quadraticCurveTo(o,a,o+s,a),new this.T.ExtrudeGeometry(r,{depth:i,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2,curveSegments:8})}profile(e,t=36,i=48){let s=this.T,r=new s.CatmullRomCurve3(e.map(([c,p,d])=>new s.Vector3(p,c,d))),o=[],a=[],l=[];for(let c=0;c<=t;c++){let p=r.getPoint(c/t);for(let d=0;d<=i;d++){let n=d/i*Math.PI*2;if(o.push(Math.sin(n)*p.x,p.y,Math.cos(n)*p.z),a.push(d/i,c/t),c<t&&d<i){let h=c*(i+1)+d;l.push(h,h+1,h+i+1,h+1,h+i+2,h+i+1)}}}return this.surface(o,a,l,t,i)}lock(e,t,i){let s=this.T,r=new s.CubicBezierCurve3(...e.map(d=>new s.Vector3(...d))),o=[],a=[],l=[],c=16,p=8;for(let d=0;d<=c;d++){let n=d/c,h=r.getPoint(n),v=r.getTangent(n),g=new s.Vector3(-v.y,v.x,0).normalize(),b=Math.max(.002,(1-n)**.85*(.7+Math.sin(Math.PI*n)*.6));for(let S=0;S<=p;S++){let x=S/p*Math.PI*2;if(o.push(h.x+g.x*Math.cos(x)*t*b,h.y+g.y*Math.cos(x)*t*b,h.z+Math.sin(x)*i*b),a.push(S/p,n),d<c&&S<p){let f=d*9+S;l.push(f,f+1,f+p+1,f+1,f+p+2,f+p+1)}}}return this.surface(o,a,l,c,p)}surface(e,t,i,s,r){for(let l of[0,s]){let c=l*(r+1),p=e.length/3,d=[0,0,0];for(let n=0;n<r;n++)for(let h=0;h<3;h++)d[h]+=e[(c+n)*3+h]/r;e.push(...d),t.push(.5,.5);for(let n=0;n<r;n++)i.push(p,c+n+(l===0?1:0),c+n+(l===0?0:1))}let o=this.T,a=new o.BufferGeometry;return a.setAttribute(`position`,new o.Float32BufferAttribute(e,3)),a.setAttribute(`uv`,new o.Float32BufferAttribute(t,2)),a.setIndex(i),a.computeVertexNormals(),a}};var pe={width:4.38,height:2.74};var Ce=.049;var Pe={halfWidth:pe.width/2+Ce,halfHeight:pe.height/2+Ce,back:-.086,front:.091};var ke=[[.019,Pe.front],[.031,Pe.front],[Ce,.052],[Ce,-.049],[.028,Pe.back],[.009,Pe.back],[0,-.074],[0,.056]];var Ye=[[-1,-1],[1,-1],[1,1],[-1,1]];var ri=[2370612,6980241,2239798,3292745,1580582,2502973,922908,1515047];var oi=[2698029,8090991,2237735,3684153,2104866,3157554,1250587,2105122];function Dt(z){let e=[],t=[],i=new z.Color(2437700),s=ri.map((l,c)=>[new z.Color(l),new z.Color(oi[c])]),r=(l,c)=>{e.push(...l),t.push(c.r,c.g,c.b)},o=(l,c,p)=>ke.map(([d,n])=>[l[0]*(pe.width/2+d)+c,l[1]*(pe.height/2+d)+p,n]);Ye.forEach((l,c)=>{let p=Ye[(c+1)%Ye.length],d=.001,n=Math.sign(p[0]-l[0])*d,h=Math.sign(p[1]-l[1])*d,v=o(l,n,h),g=o(p,-n,-h);for(let b=0;b<ke.length;b++){let S=(b+1)%ke.length,[x,f]=s[b],y=l[0]<0?x:f,R=p[0]<0?x:f;r(v[b],y),r(v[S],y),r(g[S],R),r(v[b],y),r(g[S],R),r(g[b],R)}for(let b=1;b<ke.length-1;b++)r(v[0],i),r(v[b+1],i),r(v[b],i),r(g[0],i),r(g[b],i),r(g[b+1],i)});let a=new z.BufferGeometry;return a.setAttribute(`position`,new z.Float32BufferAttribute(e,3)),a.setAttribute(`color`,new z.Float32BufferAttribute(t,3)),a.computeVertexNormals(),a}var He=class{constructor(e,t,i,s,r=1){this.T=e;this.scene=t;this.screenshotAnisotropy=r;let o=this.finish({color:8886696,metalness:.88,roughness:.3,clearcoat:.5}),a=this.finish({color:1383715,metalness:.9,roughness:.32}),l=this.finish({color:527634,metalness:.5,roughness:.46,envMapIntensity:.35});this.signal=new e.MeshBasicMaterial({color:13887458,toneMapped:!1}),this.secondary=new e.MeshBasicMaterial({color:10267303,toneMapped:!1}),this.hemisphere=new e.HemisphereLight(12046824,1383976,1.05),t.add(this.hemisphere),this.key=new e.DirectionalLight(14742015,4.5),this.key.position.set(-3,7,5),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),Object.assign(this.key.shadow.camera,{left:-6,right:15,top:6,bottom:-5,far:30}),this.key.shadow.bias=-5e-4,this.key.shadow.normalBias=.025;let c=this.rim=new e.DirectionalLight(11389416,3.2);c.position.set(8,3,-4),this.accentLight=new e.PointLight(this.signal.color,8,9,2),this.accentLight.position.set(2,.3,2.5),t.add(this.key,c,this.accentLight),this.core=new e.Group,this.core.name=`runtime-instrument`,t.add(this.core);let d=new e.Mesh(new e.LatheGeometry([[0,-1.26],[.23,-1.24],[.34,-1.04],[.4,-.8],[.4,.55],[.32,.94],[.18,1.12],[0,1.14]].map(([m,E])=>new e.Vector2(m,E)),64),a),n=new e.Group;this.coreBody={parent:this.core,procedural:n},this.core.add(n),n.add(d),this.rotor=new e.Group,this.rotor.rotation.set(.16,-.22,-.47),this.core.add(this.rotor);let h=new e.Group;this.coreRotor={parent:this.rotor,procedural:h},this.rotor.add(h);let v=new e.Mesh(new e.TorusGeometry(1.55,.105,16,128,Math.PI*1.55),this.finish({color:8819613,metalness:.87,roughness:.34,clearcoat:.27,envMapIntensity:.72}));v.rotation.z=-.55,h.add(v);let g=new e.Mesh(new e.TorusGeometry(1.2,.045,12,112,Math.PI*1.35),a);g.rotation.set(.35,.48,1.7),h.add(g);let b=new e.Mesh(new e.TorusGeometry(1.56,.009,6,128,Math.PI*1.49),this.signal);b.rotation.z=-.52,h.add(b);let S=new e.Mesh(new e.TorusGeometry(1.21,.008,6,112,Math.PI*1.28),this.secondary);S.rotation.copy(g.rotation),h.add(S);let x=new e.BoxGeometry(.17,.025,.21);for(let m=0;m<19;m++){let E=-.5+m*.25,P=new e.Mesh(x,m%4===0?l:o);P.position.set(Math.cos(E)*1.55,Math.sin(E)*1.55,.055),P.rotation.z=E,h.add(P)}for(let m=0;m<8;m++){let E=new e.Mesh(new e.CylinderGeometry(.42,.42,.035,64),o);E.position.y=-.93+m*.26,n.add(E)}let f=new e.Mesh(new e.CylinderGeometry(.66,.64,.28,64),o);f.rotation.x=Math.PI/2,f.position.set(0,.1,.38),n.add(f);let y$1=new e.Mesh(new e.CircleGeometry(.56,64),l);y$1.position.set(0,.1,.53),n.add(y$1);let R=this.finish({color:1454653,metalness:.15,roughness:.08,transmission:0,clearcoat:1,envMapIntensity:.7});this.lens=new e.Mesh(new e.SphereGeometry(.47,48,32),R),this.lens.scale.set(1,1,.42),this.lens.position.set(0,.1,.58),n.add(this.lens);for(let m=0;m<3;m++){let E=new e.Mesh(new e.TorusGeometry(.2+m*.105,.007,6,80,Math.PI*1.65),m===1?this.secondary:this.signal);E.position.set(0,.1,.8+m*.003),E.rotation.z=m*1.9,n.add(E)}let M=new e.Mesh(new e.CircleGeometry(.052,24),this.signal);M.position.set(0,.1,.805),n.add(M);let u=this.finish({color:198153,metalness:.05,roughness:.85,specularIntensity:.15,envMapIntensity:.04}),k=new e.Mesh(new e.CylinderGeometry(.98,1.24,.16,80),u);k.position.y=-1.9,n.add(k);let G=new e.Mesh(new e.TorusGeometry(1.18,.008,6,96,Math.PI*1.65),this.secondary);G.rotation.x=Math.PI/2,G.position.y=-1.96,n.add(G),this.shadowTexture=this.createShadow(),this.mascot=new Te(e,s);let H=new e.Group;for(let m of[...this.mascot.root.children])H.add(m);this.mascot.root.add(H),this.operator={parent:this.mascot.root,procedural:H},t.add(this.mascot.root),this.identityContact=new e.Mesh(new e.PlaneGeometry(3.2,2.8),new e.MeshBasicMaterial({map:this.shadowTexture,transparent:!0,depthWrite:!1,opacity:.6})),this.identityContact.name=`operator-contact`,this.identityContact.rotation.x=-Math.PI/2,this.identityContact.visible=!1,t.add(this.identityContact),this.contact=new e.Mesh(new e.PlaneGeometry(6,5),new e.MeshBasicMaterial({map:this.shadowTexture,transparent:!0,depthWrite:!1,opacity:.65})),this.contact.rotation.x=-Math.PI/2,this.contact.position.y=-2.14,t.add(this.contact);let j=this.floor=new e.Mesh(new e.PlaneGeometry(60,35),new e.ShadowMaterial({opacity:.23}));j.rotation.x=-Math.PI/2,j.position.set(5,-2.17,-3),j.receiveShadow=!0,t.add(j),this.gallery=new e.Group,this.gallery.name=`project-archive`,t.add(this.gallery);let{width:O,height:A}=pe,D=this.archiveHitFrame(O,A),W=new e.MeshBasicMaterial({visible:!1}),I=new e.PlaneGeometry(4.34,2.72),N=Dt(e),X=this.finish({vertexColors:!0,metalness:.71,roughness:.34,clearcoat:.18,envMapIntensity:.47}),Q=this.roundedPlate(2.45,1.5,.045,.06);i.forEach((m,E)=>{let P=y(m.id),w=new e.Group;w.position.set(8+E*3.6,.15,-E*2.6),w.rotation.y=-.13;let C=new e.Mesh(D,W);C.name=`archive-frame`,C.userData.projectIndex=E;let L=new e.Mesh(I,u);L.position.z=-.035,L.userData.projectIndex=E;let F=new e.Group;F.name=`archive-titanium-frame`,F.add(new e.Mesh(N,X)),P&&P.width/P.height>1.95&&(F.scale.y=C.scale.y=L.scale.y=.81),w.add(F,C,L);let _=new e.Group;w.add(_);let B=new e.Group;_.add(B);for(let V=0;V<3;V++){let $=new e.Mesh(Q,V===2?a:o);$.position.set((V-1)*.17,.12+V*.06,.08+V*.12),$.rotation.set(-.06,-.22,-.15+V*.13),B.add($)}let q=new e.Mesh(new e.BoxGeometry(.012,1.4,.018),E%2?this.secondary:this.signal);q.position.set(-1.05,.24,.4),q.rotation.z=.11,B.add(q);let T=new e.Mesh(new e.PlaneGeometry(1,1),new e.MeshBasicMaterial({transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,fog:!1})),U={value:1};m.slug===`becool-browser`&&T.material.color.setRGB(1.14,1.14,1.14),T.material.onBeforeCompile=V=>{V.uniforms.screenReveal=U,V.vertexShader=`varying float screenX;
`+V.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 screenX = uv.x;`),V.fragmentShader=`varying float screenX;
 uniform float screenReveal;
`+V.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
 if (screenX > screenReveal) discard;`)},T.position.set(0,.04,.08),T.name=`archive-screenshot`,T.visible=!1,w.add(T);let Y=new e.PointLight(E%2?this.secondary.color:this.signal.color,2,7,2);Y.position.set(0,1.5,2),w.add(Y),w.name=m.slug,this.gallery.add(w),this.plates.push({group:w,surface:L,shell:{parent:w,procedural:F},hitTargets:[L,C],light:Y,placeholder:_,folio:{parent:_,procedural:B},image:T,reveal:U,previewVisible:!!P,label:new e.Vector3(0,-1.73,.24),hover:0,focus:0})}),this.core.traverse(m=>{m.isMesh&&(m.castShadow=!0)}),this.gallery.traverse(m=>{let E=m;E.isMesh&&(m.castShadow=!(E.material instanceof e.MeshBasicMaterial))})}T;scene;screenshotAnisotropy;core;rotor;lens;coreBody;coreRotor;operator;gallery;plates=[];signal;secondary;contact;key;skyLit=!1;mascot;identityContact;floor;hemisphere;rim;finishes=[];accentLight;shadowTexture;studioIdentity=!1;selectMonitorTone(e,t){this.plates.forEach((i,s)=>{i.light.color.set(s===e?t:8950685)})}setScreenshot(e,t,i){let s=this.plates[e];if(!s)return;let[r,o]=O(i,4.28,2.68);s.image.scale.set(r,o,1),t.anisotropy!==this.screenshotAnisotropy&&(t.anisotropy=this.screenshotAnisotropy,t.needsUpdate=!0),s.image.material.map||(s.image.material.needsUpdate=!0),s.image.material.map=t,s.image.visible=!0,s.placeholder.visible=!1}setMode(e){this.mascot.setMode(e);for(let t of this.finishes){let i=t.material;i.wireframe=e===`wireframe`,i.color.copy(e===`wireframe`?this.signal.color:t.color),i.transparent=e===`xray`||t.transparent,i.opacity=e===`xray`?.13:t.opacity,i.depthWrite=e!==`xray`,i.transmission=e===`beauty`?t.transmission:0,i.roughness=e===`chrome`?.065:t.roughness,i.metalness=e===`chrome`?1:t.metalness,e===`chrome`&&i.color.setHex(12963281),i.needsUpdate=!0}this.contact.visible=e===`beauty`||e===`chrome`}identityLighting(e){this.studioIdentity=e,this.skyLit=!1,this.scene.environmentIntensity=1,this.accentLight.intensity=e?0:8,this.hemisphere.color.setHex(e?13948632:12043730),this.hemisphere.intensity=e?1.05:.75,this.hemisphere.groundColor.setHex(e?1842463:526605),this.rim.color.setHex(e?14935527:11389416),this.rim.intensity=e?5.2:2.8,this.rim.position.set(...e?[-3.5,3.5,-1.2]:[8,3,-4]),this.key.color.setHex(e?15856111:15986404),this.key.intensity=e?3.5:4.2,this.key.position.set(...e?[-3,6,6]:[-3,7,5]),this.contact.material.opacity=e?.56:.65,this.identityContact.material.opacity=e?.56:.6}cinematicLighting(e){if(this.studioIdentity)return;if(!e){this.skyLit&&this.identityLighting(!1);return}let t=e.w*Math.min(1,e.z*4.7);this.skyLit=!0,this.scene.environmentIntensity=.48,this.rim.color.setRGB(.31+t*.68,.68-t*.19,.92-t*.68),this.rim.position.set((e.x-.5)*17,(e.y-.5)*6,-11),this.rim.intensity=1.48+t*.86,this.key.position.set(-7.4,6.2,3.3),this.key.intensity=4.51,this.key.color.setRGB(.99,.85,.7),this.accentLight.intensity=.6,this.hemisphere.intensity=.33}dispose(){this.shadowTexture.dispose(),this.key.shadow.dispose()}finish(e){let t=new this.T.MeshPhysicalMaterial(e);return this.finishes.push({material:t,color:t.color.clone(),roughness:t.roughness,metalness:t.metalness,transmission:t.transmission,opacity:t.opacity,transparent:t.transparent}),t}roundedShape(e,t,i){let s=new this.T.Shape,r=-e/2,o=-t/2;return s.moveTo(r+i,o),s.lineTo(r+e-i,o),s.quadraticCurveTo(r+e,o,r+e,o+i),s.lineTo(r+e,o+t-i),s.quadraticCurveTo(r+e,o+t,r+e-i,o+t),s.lineTo(r+i,o+t),s.quadraticCurveTo(r,o+t,r,o+t-i),s.lineTo(r,o+i),s.quadraticCurveTo(r,o,r+i,o),s}roundedPlate(e,t,i,s){return new this.T.ExtrudeGeometry(this.roundedShape(e,t,s),{depth:i,steps:1,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:2,curveSegments:6})}archiveHitFrame(e,t){let i=this.roundedShape(e+.12,t+.12,.13),s=this.roundedShape(e,t,.06);return i.holes.push(new this.T.Path(s.getPoints().reverse())),new this.T.ExtrudeGeometry(i,{depth:.105,steps:1,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:3,curveSegments:8})}createShadow(){let t=new Uint8Array(16384);for(let s=0;s<64;s++)for(let r=0;r<64;r++){let o=Math.hypot((r-32)/32,(s-32)/32),a=(s*64+r)*4;t[a+3]=Math.round(Math.max(0,1-o)**2*220)}let i=new this.T.DataTexture(t,64,64);return i.magFilter=this.T.LinearFilter,i.minFilter=this.T.LinearFilter,i.needsUpdate=!0,i}};var Le=class{constructor(e){this.renderer=e;this.gl=e.getContext(),this.timer=this.gl.getExtension(`EXT_disjoint_timer_query_webgl2`);let t=this.gl.getExtension(`WEBGL_debug_renderer_info`);this.driver=t?String(this.gl.getParameter(t.UNMASKED_RENDERER_WEBGL)):`Not exposed`,typeof PerformanceObserver<`u`&&PerformanceObserver.supportedEntryTypes?.includes(`longtask`)&&(this.observer=new PerformanceObserver(i=>{this.disposed||this.recordTasks(i.getEntries())}),this.observer.observe({type:`longtask`})),document.addEventListener(`visibilitychange`,this.visibilityChanged)}renderer;gl;timer;frames=[];allFrames=[];foregroundFrames=[];backgroundFrames=[];longGaps=[];longTasks=[];foregroundTasks=[];taskVisibility={visible:0,hidden:0,unknown:0};createdAt=performance.now();visibilityState=document.visibilityState;visibilityMeasuredAt=this.createdAt;visibilityMs={visible:0,hidden:0};visibilityHistory=[{atMs:0,state:this.visibilityState}];visibilityChanges=0;observer;longTaskCount=0;longTaskMs=0;frameIntervals=0;frameMs=0;foregroundIntervals=0;foregroundFrameMs=0;disposed=!1;cpu=[];gpu=[];pending;active;start=0;count=0;gaps=0;driver;begin(e){if(this.count++,Number.isFinite(e)&&e>0){let t=e*1e3;this.add(this.allFrames,t),this.add(this.visibilityState===`visible`?this.foregroundFrames:this.backgroundFrames,t),this.frameIntervals++,this.frameMs+=t,this.visibilityState===`visible`&&(this.foregroundIntervals++,this.foregroundFrameMs+=t),e<=.25?this.add(this.frames,t):(this.gaps++,this.longGaps.length===64&&this.longGaps.shift(),this.longGaps.push({atMs:+(performance.now()-this.createdAt).toFixed(2),durationMs:t,visibility:this.visibilityState}))}this.pending&&this.timer&&!this.gl.isContextLost()&&this.gl.getQueryParameter(this.pending,this.gl.QUERY_RESULT_AVAILABLE)&&(this.gl.getParameter(this.timer.GPU_DISJOINT_EXT)||this.add(this.gpu,this.gl.getQueryParameter(this.pending,this.gl.QUERY_RESULT)/1e6),this.gl.deleteQuery(this.pending),this.pending=void 0),this.timer&&!this.pending&&this.count%10===0&&!this.gl.isContextLost()&&(this.active=this.gl.createQuery()??void 0,this.active&&this.gl.beginQuery(this.timer.TIME_ELAPSED_EXT,this.active)),this.start=performance.now()}end(){this.add(this.cpu,performance.now()-this.start),this.active&&this.timer&&!this.gl.isContextLost()&&(this.gl.endQuery(this.timer.TIME_ELAPSED_EXT),this.pending=this.active,this.active=void 0),this.count%30===0&&this.publish()}dispose(){this.disposed||(this.disposed=!0,document.removeEventListener(`visibilitychange`,this.visibilityChanged),this.observer&&(this.recordTasks(this.observer.takeRecords()),this.observer.disconnect()),this.gl.isContextLost()||(this.pending&&this.gl.deleteQuery(this.pending),this.active&&this.timer&&(this.gl.endQuery(this.timer.TIME_ELAPSED_EXT),this.gl.deleteQuery(this.active))),this.publish())}add(e,t){e.length===240&&e.shift(),e.push(t)}stats(e){let t=[...e].sort((a,l)=>a-l),i=e.length?e.reduce((a,l)=>a+l,0)/e.length:0,s=Math.floor(t.length/2),r=t.length%2?t[s]:(t[s-1]+t[s])/2,o=a=>t.length?+t[Math.ceil(t.length*a)-1].toFixed(2):null;return{samples:e.length,meanMs:i?+i.toFixed(2):null,medianMs:t.length?+r.toFixed(2):null,p95Ms:o(.95),p99Ms:o(.99)}}recordTasks(e){for(let t of e){this.longTaskCount++,this.longTaskMs+=t.duration,this.add(this.longTasks,t.duration);let i=t.startTime-this.createdAt,s=`unknown`;for(let r=this.visibilityHistory.length-1;r>=0;r--)if(this.visibilityHistory[r].atMs<=i){s=this.visibilityHistory[r].state;break}this.taskVisibility[s]++,s===`visible`&&this.add(this.foregroundTasks,t.duration)}}measureVisibility(){let e=performance.now();return this.visibilityMs[this.visibilityState]+=Math.max(0,e-this.visibilityMeasuredAt),this.visibilityMeasuredAt=e,e}visibilityChanged=()=>{let e=this.measureVisibility();this.visibilityState=document.visibilityState,this.visibilityChanges++,this.visibilityHistory.length===64&&this.visibilityHistory.shift(),this.visibilityHistory.push({atMs:e-this.createdAt,state:this.visibilityState})};publish(){this.measureVisibility(),this.renderer.domElement.dataset.sceneProfile=JSON.stringify({frames:this.stats(this.frames),allFrames:this.stats(this.allFrames),foregroundFrames:this.stats(this.foregroundFrames),backgroundFrames:this.stats(this.backgroundFrames),visibility:{visibleMs:+this.visibilityMs.visible.toFixed(2),hiddenMs:+this.visibilityMs.hidden.toFixed(2),transitions:this.visibilityHistory,omittedTransitions:Math.max(0,this.visibilityChanges+1-this.visibilityHistory.length)},session:{elapsedMs:+(performance.now()-this.createdAt).toFixed(2),frameIntervals:this.frameIntervals,averageFps:this.frameMs?+(this.frameIntervals*1e3/this.frameMs).toFixed(2):null,foregroundAverageFps:this.foregroundFrameMs?+(this.foregroundIntervals*1e3/this.foregroundFrameMs).toFixed(2):null},longGaps:{count:this.gaps,retained:this.longGaps},longTasks:{supported:!!this.observer,count:this.longTaskCount,totalMs:+this.longTaskMs.toFixed(2),recent:this.stats(this.longTasks),foreground:this.stats(this.foregroundTasks),visibilityCounts:this.taskVisibility},environment:{browser:navigator.userAgent,viewport:[window.innerWidth,window.innerHeight],dpr:window.devicePixelRatio,visibility:document.visibilityState},cpuRender:this.stats(this.cpu),gpu:this.stats(this.gpu),gpuTimerSupported:!!this.timer,ignoredLongGaps:this.gaps,driver:this.driver,pixelRatio:this.renderer.getPixelRatio(),drawCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,resources:k({},this.renderer.info.memory)})}};function jt(z,e,t){let i=e.phase+z*e.speed,s=Math.sin(i)*e.radius;t.set(Math.cos(i)*e.radius,-s*Math.sin(e.inclination),s*Math.cos(e.inclination))}var ai=3*Math.sqrt(3);var ni=5.4;var K=2*Math.PI/255;function Ae(z){return(3*z-1)*z}function It(){let z=new Uint8Array(655360);for(let e=0;e<640;e++){let t=e/639*2-1,i=1+t*Math.abs(t)*(t<0?1:ni-1),s=0,r=1/(Math.max(i,.04)*ai),o=0;for(let l=1;l<256;l++){let c=Ae(s),p=s+r*K*.5,d=r+c*K*.5,n=Ae(p),h=Ae(s+d*K*.5),v=r+h*K,g=Ae(s+(r+n*K*.5)*K),b=s+(r+2*d+2*(r+n*K*.5)+v)*K/6;if(r+=(c+2*n+2*h+g)*K/6,b>=.5){for(let f=l;f<256;f++){let y=(f*640+e)*4;z[y]=z[y+1]=255}break}if(b<=0){o=(l-1+s/(s-b))/255;break}s=b;let S=(l*640+e)*4,x=Math.round(s*2*65535);z[S]=x>>>8,z[S+1]=x&255}let a=Math.round(o*65535);for(let l=0;l<256;l++){let c=(l*640+e)*4;z[c+2]=a>>>8,z[c+3]=a&255}}return z}var Ot=`
  precision highp sampler3D;
  varying vec2 vUv;
  uniform sampler3D uNoise;
  uniform float uTime;
  uniform float uPlasmaRange;
  const float turn = 6.28318530718;

  float field(vec3 point) {
    return texture(uNoise, point).r;
  }

  float epochSeed(float epoch) {
    return fract(sin(mod(epoch, 4093.0) * 12.9898) * 43758.5453);
  }

  // Backtrace with dr/dt proportional to -1/sqrt(r) and angular speed
  // proportional to r^(-3/2). Inner knots wind up and move faster than the tail.
  vec2 upstream(float angle, float radius, float age, float inflow) {
    float launchRadius = pow(pow(radius, 1.5) + inflow * age, 2.0 / 3.0);
    float winding = (23.0 / inflow) * log(pow(launchRadius / radius, 1.5));
    return vec2(angle - winding, launchRadius);
  }

  vec2 packet(float angle, float radius, float age, float epoch) {
    float seed = epochSeed(epoch);
    vec2 source = upstream(angle, radius, age, 1.65 + .65 * seed);
    vec2 direction = vec2(cos(source.x), sin(source.x));
    vec2 filament = vec2(cos(source.x * 3.0), sin(source.x * 3.0));
    float turbulence = field(vec3(direction * .078 + seed, source.y * .018));
    float roll = source.x + (turbulence - .5) * .6;
    vec2 eddy = vec2(cos(roll), sin(roll));
    float arms = .5 + .5 * cos(3.0 * roll - 12.0 * log(source.y) + seed * turn);
    float folds = field(vec3(eddy * .21 + seed, source.y * .097 + turbulence * .13));
    float threads = field(vec3(filament * .25 + eddy * .13, source.y * .19 + folds * .08));

    // Longitudinal striations break up along the streamlines, with fine
    // incandescent edges where the shearing sheets fold over one another.
    float wake = source.y + .35 * folds + .14 * threads + .55 * turbulence;
    float seam = .5 + .5 * cos(wake * 6.7 - 3.0 * source.x + seed * turn);
    float lace = .5 + .5 * cos(wake * 15.8 - 5.0 * source.x + threads * 3.2);
    float band = smoothstep(.36,.71,.38*arms + .41*folds + .21*threads);
    band *= .21 + .79 * seam * seam;
    float flare = pow(lace, 5.0) * (.22 + band) * smoothstep(.29,.74,threads + .24 * arms);
    return vec2(band, flare);
  }

  // A small set of knots leave continuous cooling trails at their earlier
  // orbital positions. The trails are evaluated in the same disk coordinates
  // as the rest of the material and appear through both lensed crossings.
  vec3 fallingKnots(float angle, float radius) {
    vec3 light = vec3(0.0);
    float radialPhase = pow(radius, 1.5);
    for (int stream = 0; stream < 12; stream++) {
      float index = float(stream);
      float seed = epochSeed(index + 23.0);
      float period = mix(5.0, 13.0, seed);
      float lifetime = uTime / period + fract(index * .6180339);
      float age = fract(lifetime);
      float origin = pow(10.5 + index * 2.1, 1.5);
      float drain = (origin - pow(5.55 + .19 * index, 1.5)) / period;
      float head = origin - drain * age * period;
      float lag = (radialPhase - head) / drain;
      if (lag < -.38 || lag > 2.8 || radialPhase > origin) continue;
      float launch = turn * epochSeed(floor(lifetime) + index * 29.0 + 211.0);
      float track = launch + (47.0 / drain) * log(origin / radialPhase);
      float distance = 2.0 * (1.0 - cos(angle - track));
      float width = mix(.205, .084, age) + .030 * max(0.0, lag);
      float ribbon = exp(-.5 * distance / (width * width));
      float tail = smoothstep(-.36, -.05, lag) * (1.0 - smoothstep(.35, 2.65, lag));
      float core = exp(-lag * lag * 9.0 - .75 * distance / (width * width));
      float alive = smoothstep(0.0, .14, age) * (1.0 - smoothstep(.85, 1.0, age));
      vec3 tint = mix(vec3(.45,.17,.11), vec3(.96,.45,.18), smoothstep(.0,.87,age));
      light += (tint * ribbon * tail * 1.4 + vec3(1.0,.52,.18) * core * 3.2) * alive;
    }
    return light;
  }

  void main() {
    float radius = mix(4.0, 58.0, vUv.y);
    float angle = vUv.x * turn;
    const float interval = 5.4;
    float localTime = uTime + radius * .125;
    float epoch = floor(localTime / interval);
    float age = localTime - epoch * interval;
    vec2 weather = mix(packet(angle, radius, age + interval, epoch - 1.0),
      packet(angle, radius, age, epoch), smoothstep(0.0, interval, age));
    // A broader source feeds several generations of inward-moving material.
    vec2 source = upstream(angle, radius, mod(uTime, 54.0), .57);
    float feedAge = fract(uTime / 54.0);
    vec2 direction = vec2(cos(source.x), sin(source.x));
    float feed = field(vec3(direction * .087 + .47, source.y * .038));
    float base = field(vec3(cos(angle) * .14, sin(angle) * .14, radius * .041));
    feed = mix(base, feed, smoothstep(0.0, .15, feedAge) * (1.0 - smoothstep(.82, 1.0, feedAge)));
    float disk = smoothstep(5.25, 6.4, radius) * (1.0 - smoothstep(24.0, 53.0, radius));
    float heat = exp(-max(0.0, radius - 7.2) * .112);
    // Two long-lived compression fronts travel across the turbulent
    // background. A radial phase lag stretches their wakes into spirals.
    float track = angle - .83 * uTime + .24 * (radius - 9.0);
    float stream = angle - .43 * uTime + .16 * (radius - 15.0) + 2.1;
    float inner = exp(7.0 * (cos(track) - 1.0) - .11 * (radius - 9.0) * (radius - 9.0));
    float outer = exp(10.0 * (cos(stream) - 1.0) - .048 * (radius - 15.0) * (radius - 15.0));
    // Compact, long-lived arcs orbit independently of the regenerated noise.
    // Angular distance is periodic so the head never pops at the atlas seam.
    vec3 phase = angle - uTime * vec3(1.08,.61,.326) + vec3(.8,3.9,2.1);
    vec3 dr = radius - vec3(8.,11.7,17.8) + .74 * sin(phase);
    phase += dr * vec3(.28,.21,.14);
    vec3 head = exp((cos(phase) - 1.) * vec3(82.,119.,147.) - dr*dr * vec3(1.1,.74,.43));
    vec3 tail = exp((cos(phase + .34) - 1.) * 9. - dr*dr*.52);
    float marker = dot(head,vec3(1.4,2.2,3.1));
    float wakeHeat = dot(tail,vec3(.38,.58,.85));
    float squeeze = .62 + .38 * cos(track + 1.7 * sin(stream) + feed * 1.4);
    float matter = (.021 + 1.08 * weather.x + .092 * feed) * (.47 + squeeze);
    matter *= .74 + .18 * feed;
    matter += (inner + outer * 1.7) * (.42 + 1.1 * feed + weather.x);
    float hot = smoothstep(.08, .96, heat * (.39 + weather.x + weather.y));
    vec3 amber = mix(vec3(.91,.19,.022),vec3(1.,.59,.138), feed);
    vec3 tint = mix(vec3(.08,.30,.94), mix(amber,vec3(1.,.73,.285),hot),
      smoothstep(.07,.34,heat + feed * .14));
    vec3 emission = disk * (tint * (.14 + heat * 1.63) * (matter + weather.y * 1.09)
      + fallingKnots(angle, radius) * (.54 + heat * .83));
    emission += disk * (vec3(1.,.63,.22) * marker + vec3(.94,.24,.042) * wakeHeat * (.6 + weather.x));
    gl_FragColor = vec4(emission / uPlasmaRange, disk * (1.0 - exp(-matter * 1.8)));
  }
`;var $e=`
  uniform vec4 uSingularity;
  uniform sampler2D uOrbitalRays;
  const float pi = 3.14159265;
  const vec2 raySize = vec2(640.0, 256.0);

  vec2 orbitOffset(vec2 uv) {
    return (uv - uSingularity.xy) * vec2(uAspect, 1.0) / uSingularity.z;
  }

  vec4 orbitLookup(float impact, float angle) {
    float delta = impact - 1.0;
    float column = .5 + .5 * sign(delta) * sqrt(clamp(abs(delta) / (delta < 0.0 ? 1.0 : 4.4), 0.0, 1.0));
    vec2 texel = vec2(column, clamp(angle / (2.0 * pi), 0.0, 1.0)) * (raySize - 1.0) + .5;
    return texture2D(uOrbitalRays, texel / raySize);
  }

  float unpackRay(vec2 packedRay) {
    return dot(packedRay, vec2(65280.0, 255.0)) / 65535.0;
  }

  float lensDisplacement(float impact) {
    float exit = unpackRay(orbitLookup(impact, 0.0).ba) * (2.0 * pi);
    float bend = exit < .01 ? pi : max(0.0, exit - pi);
    return .62 * (1.0 - exp(-1.16 * bend)) * (1.0 - smoothstep(3.3, 5.4, impact));
  }
`;var Wt=`
  uniform vec2 uOrbitPlane;
  uniform sampler2D uPlasma;
  uniform float uPlasmaRange;

  vec2 bentSky(vec2 uv) {
    vec2 p = orbitOffset(uv);
    float r = length(p);
    float displacement = 0.0;
    if (r > 1.0 && r < 5.4) displacement = lensDisplacement(r);
    return uv - p * (displacement * uSingularity.w / max(r, .1))
      * uSingularity.z / vec2(uAspect, 1.0);
  }

  float inverseOrbit(float impact, float angle) {
    return .5 * unpackRay(orbitLookup(impact, angle).rg);
  }

  // All optical crossings resolve to the same advected disk.
  vec4 plasmaSurface(float impact, float angle, vec2 axis, float incline) {
    float inverseRadius = inverseOrbit(impact, angle);
    float radius = 1.0 / max(inverseRadius, .012);
    vec3 intersection = vec3(axis * sin(angle), cos(angle));
    vec2 tangent = normalize(vec2(intersection.x,
      intersection.y * incline - intersection.z * sqrt(1.0 - incline * incline)) + vec2(.00001, 0.0));
    float azimuth = atan(tangent.y, tangent.x);
    vec2 uv = vec2(azimuth / (2.0 * pi), (radius - 4.0) / 54.0);
    vec4 sampleColor = texture2D(uPlasma, uv);
    // Strong radial compression near the critical curve can put several
    // filaments inside one pixel. Integrate a wider footprint there.
    float footprint = min(.07, max(fwidth(radius) / 64.0, .001));
    if (footprint > .006) {
      vec4 spread = texture2D(uPlasma, uv + vec2(-.012,-footprint))
                  + texture2D(uPlasma, uv + vec2(.012,footprint));
      sampleColor = (sampleColor + spread) / 3.0;
    }
    float approach = tangent.x * sqrt(6.0 / max(radius, 6.0));
    float doppler = exp(.97 * approach);
    vec3 spectrum = mix(vec3(1.02,.80,.63), vec3(1.,1.01,1.07), smoothstep(-.5,.85,approach));
    return vec4(sampleColor.rgb * spectrum * (doppler * uPlasmaRange), sampleColor.a);
  }

  // At large radii the optical crossings merge into an extended, flared
  // atmosphere. This finite envelope also tapers the bounded lookup domain.
  vec3 outerMatter(vec2 plane, float incline, float time) {
    float width = mix(.79, 1.12, smoothstep(.2, .48, incline));
    vec2 disk = vec2(plane.x, (plane.y + .18) / (incline + .11)) / width;
    float radius = length(disk);
    if (radius <= 1.2 || radius >= 6.0) return vec3(0.0);
    vec2 direction = disk / radius;
    float rate = -time * 1.21 / pow(max(.8, radius), 1.32);
    vec2 advected = mat2(cos(rate), sin(rate), -sin(rate), cos(rate)) * direction;
    float curl = texture(uNoise, vec3(advected * .077 + .54, radius * .045)).r;
    float detail = texture(uNoise, vec3(advected * .18 + .28, radius * .112 + curl * .11)).r;
    float lanes = .5 + .5 * cos(radius * 3.2 - atan(advected.y, advected.x) * 2.0 + curl * 5.6);
    float density = smoothstep(.19, .82, curl * .55 + detail * .25 + lanes * .20);
    float extent = smoothstep(1.2, 2.0, radius) * (1.0 - smoothstep(3.2, 6.0, radius));
    float warm = (1.0 - smoothstep(2.0, 4.6, radius)) * (.69 + .31 * direction.x);
    vec3 tint = mix(mix(vec3(.057,.14,.32), vec3(.136,.077,.25), curl), vec3(.56,.24,.067), warm);
    // The extended disk exposes the same feeding knots at a lower optical
    // depth. Keep their heads distinct where the front surface becomes thin.
    vec2 fieldUv = vec2(atan(direction.y,direction.x) / (2.0 * pi), (radius * 6.3 - 4.0) / 54.0);
    vec3 feedingStream = texture2D(uPlasma,fieldUv).rgb * uPlasmaRange;
    float hot = smoothstep(.17,.74,feedingStream.r);
    // The leading edge casts a short amber penumbra on the flared outer disk.
    float crest = pow(max(0., cos(atan(direction.y,direction.x) - time * .326
      + 2.1 + (radius * 6.3 - 17.8) * .14)), 18.);
    feedingStream += vec3(1.,.36,.046) * crest * exp(-3.1 * (radius-2.83)*(radius-2.83));
    float foreground = .35 + .65 * smoothstep(-.32,.58,-direction.y);
    return extent * ((tint * (.05 + density * density * .48) + feedingStream * hot * foreground * .51)
      * (.81 - .19 * direction.y));
  }

  vec3 orbitRadiance(vec3 sky, vec2 p, float time) {
    float impact = length(p);
    float aa = max(fwidth(impact), .002);
    vec2 axis = p / max(impact, .0001);
    float angle = uOrbitPlane.x;
    float c = cos(angle), s = sin(angle);
    mat2 alignment = mat2(c, -s, s, c);
    axis = alignment * axis;
    float incline = uOrbitPlane.y;
    float first = atan(-incline, axis.y * sqrt(1.0 - incline * incline)) + pi;
    vec4 front = plasmaSurface(impact, first, axis, incline);
    vec4 back = plasmaSurface(impact, first + pi, axis, incline);

    // Low-opacity inclined layers thicken the optically thin plasma surface.
    float thickness = .028 + .056 * abs(axis.x);
    vec4 raised = plasmaSurface(impact, max(.004, first - thickness), axis, incline);
    vec4 lower = plasmaSurface(impact, min(pi, first + thickness), axis, incline);
    float exterior = smoothstep(1.0 - aa, 1.0 + aa, impact);
    float ringProfile = exp(-abs(impact - 1.009) / max(.006, aa * .57));
    float ringLight = .13 + .63 * smoothstep(-.75,.84,axis.x);
    float haze = exp(-abs(impact - 1.025) * 5.3) * exterior;
    vec3 gold = vec3(1.0,.52,.117);
    vec3 glare = gold * (ringProfile * ringLight + haze * (.04 + .23 * back.a));
    // Integrate the far crossing through the absorbing foreground layers.
    vec3 farImage = back.rgb * vec3(.90,.88,1.08) * (1.0 - front.a * .93);
    vec3 scattered = lower.rgb * .19 + raised.rgb * .15 * (1.0 - lower.a);
    scattered *= .48 + .52 * front.a;
    farImage *= .63 + .37 * smoothstep(-.9,.05,axis.y);
    vec3 outer = outerMatter(alignment * p, incline, time) * exterior;
    vec3 radiance = front.rgb + farImage + scattered + glare + outer;
    // A common shoulder preserves the color of glowing gas. Only the
    // brightest compact knots roll into a hot ivory core.
    float peak = max(max(radiance.r,radiance.g),radiance.b);
    vec3 encoded = radiance * (1.35 / (.88 + peak));
    encoded = mix(encoded, vec3(1.,.93,.71), smoothstep(2.1,7.0,peak) * .66);
    float shadow = (1.0 - exterior) * smoothstep(.045, .28, uSingularity.w);
    vec3 background = mix(sky, vec3(.003, .002, .005), shadow);
    return background * (1.0 - front.a * .46 * uSingularity.w) +
      min(encoded, vec3(1.0)) * (1.0 - background) * uSingularity.w;
  }
`;var Bt=`
  struct NebulaSample {
    float nearFog;
    float farFog;
    float density;
    vec3 light;
  };

  NebulaSample livingNebula(sampler3D noiseTex, vec2 uv, vec2 skyUv, vec2 pointerOffsetUv,
    float aspect, float time, float detail, vec3 eye, vec3 ray, vec4 source, vec4 ripple, vec4 vehicle) {
    vec2 metric = vec2(max(aspect, .0001), 1.0);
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
    float clock = time;
    vec2 farUv = uv + parallax * .52 + pointerOffsetUv * .25 + warp * .30;
    float farNoise = texture(noiseTex, (eye + ray * 46.) * .009 + vec3(farUv * metric * .15 +
      vec2(clock * .006, -clock * .004), .72 + clock * .004)).r;
    // Use the far veil to advect the near filaments within the same two reads.
    float eddy = farNoise - .5;
    vec2 advection = vec2(eddy, eddy * abs(eddy) - .06) * mix(.045, .074, detail);
    vec2 nearUv = uv + parallax * 1.80 + pointerOffsetUv + warp;
    float nearNoise = texture(noiseTex, (eye + ray * 13.) * .026 + vec3(nearUv * metric * vec2(.24,.36) +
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

    // Copper scattering falls away with angular distance from the disk.
    vec2 offset = (uv - source.xy) * metric;
    float warmth = source.w * exp(-dot(offset, offset) / (source.z * 1.8));
    vec3 veil = mix(vec3(.015,.026,.048), vec3(.062,.029,.016), warmth);
    vec3 filaments = mix(vec3(.042,.073,.143), vec3(.18,.079,.031), warmth);
    vec3 light = veil * farFog + filaments * (nearFog + excitation * .35);
    return NebulaSample(nearFog, farFog, density, (light * .22) / (.22 + light));
  }
`;var Ut=`
  const mat3 terrainFrame = mat3(
     .80, -.48,  .36,
     .36,  .80,  .48,
    -.48, -.36,  .80
  );
  float terrainHeight(sampler3D atlas, vec3 p) {
    vec3 domain = terrainFrame * p;
    vec3 q = domain * .104 + vec3(.25,.35,.52);
    float basin = texture(atlas, q).r;
    float shelf = texture(atlas, terrainFrame * q * 2.31 + basin * .046).r;
    vec3 fault = terrainFrame * q * 5.7 + vec3(.32,-.11,.52) * shelf * .14;
    float ridge = 1.0 - abs(2.0 * texture(atlas, fault).r - 1.0);
    float crest = 1.0 - abs(2.0 * texture(atlas, terrainFrame * fault * 2.21).r - 1.0);
    float rock = texture(atlas, fault * 6.8).r;
    return .56 * basin + .23 * shelf + .14 * ridge * crest + .07 * rock;
  }

  float planetWeather(sampler3D atlas, vec3 p) {
    vec3 sphere = terrainFrame * p;
    float latitude = sin(13.0 * p.y + 2.4 * p.x);
    sphere += vec3(.077,-.022,.06) * latitude;
    float belt = .57 + .43 * latitude;
    float pressure = texture(atlas, sphere * .23 + vec3(.23,.61,.72)).r;
    float curls = texture(atlas, sphere * .84 + pressure * vec3(.09,-.04,.07)).r;
    vec2 cells = texture(atlas, sphere * 2.2 + vec3(.51,.31,.12)).rg;
    float cirrus = .65 * cells.r + .35 * (1.0 - cells.g);
    return smoothstep(.47,.73,(.54 * pressure + .46 * curls) * (.79 + .21 * belt) + .12 * cirrus);
  }

  vec3 planetaryTerrain(sampler3D noiseTex, vec3 normal, vec3 viewDir,
    vec3 sunDir, vec2 spin, float surfaceDetail, float ringShade, float time) {
    vec3 p = vec3(normal.x * spin.x + normal.z * spin.y, normal.y,
                  -normal.x * spin.y + normal.z * spin.x);
    float relief = terrainHeight(noiseTex, p);
    float grain = texture(noiseTex, terrainFrame * p * 3.8 + vec3(.37,.83,.11)).r;
    float fine = mix(.5, texture(noiseTex, p * 8.0 + vec3(.71,.23,.59)).r, surfaceDetail);
    float upland = smoothstep(.436,.469,relief);
    float salt = smoothstep(.50,.67,relief + grain * .12) * smoothstep(.51,.83,abs(p.y) + .22 * grain);
    vec3 albedo = mix(vec3(.009,.046,.081), vec3(.34,.189,.083), upland);
    albedo = mix(albedo, vec3(.34,.37,.36), salt * .83);
    albedo *= .72 + .42 * grain + .16 * fine;

    // Neighboring height differences create coherent slopes, including across
    // the terminator. The planet frame avoids a latitude seam.
    const float stepSize = .005;
    vec3 tangent = normalize(cross(p, abs(p.y) < .90 ? vec3(0.,1.,0.) : vec3(1.,0.,0.)));
    vec3 bitangent = cross(p, tangent);
    float east = terrainHeight(noiseTex, normalize(p + tangent * stepSize)) - relief;
    float north = terrainHeight(noiseTex, normalize(p + bitangent * stepSize)) - relief;
    vec3 bumped = normalize(p - (tangent * east + bitangent * north) * 5.7 * upland);
    vec3 shadingNormal = normalize(vec3(bumped.x * spin.x - bumped.z * spin.y, bumped.y,
                                        bumped.x * spin.y + bumped.z * spin.x));
    float daylight = dot(normal, sunDir);
    float gate = smoothstep(-.025,.11,daylight);
    float direct = mix(max(0.0,dot(shadingNormal, sunDir)),max(0.0,daylight),.34) * gate;
    float twilight = smoothstep(-.18,.02,daylight) * (1.0 - smoothstep(.02,.22,daylight));
    vec3 halfDir = sunDir + viewDir;
    halfDir *= inversesqrt(max(dot(halfDir,halfDir), .00001));
    float facing = max(0.0,dot(shadingNormal,halfDir));
    float roughLobe = facing * facing;
    roughLobe *= roughLobe;
    float sheen = mix(.68 * pow(roughLobe,12.0),.004 * roughLobe,upland) * direct;
    float fill = .025 + .025 * max(0.0,dot(normal,vec3(0.0,-.6,.8)));
    float wind = time * .016 * (1.0 + .65 * (1.0 - p.y * p.y));
    vec3 weatherDir = vec3(cos(wind) * p.x + sin(wind) * p.z, p.y,
                          cos(wind) * p.z - sin(wind) * p.x);
    float clouds = planetWeather(noiseTex, weatherDir);
    float cloudShadow = planetWeather(noiseTex, normalize(weatherDir + vec3(-.019,.035,.007)));
    float groundLight = (1.0 - .59 * ringShade) * (1.0 - .48 * cloudShadow);
    vec3 ground = albedo * (vec3(1.16,.98,.83) * (direct + sheen) * groundLight +
      vec3(.29,.16,.10) * twilight * .21 + vec3(.58,.75,1.0) * fill);
    float cloudLight = (.12 + .88 * max(0.0, daylight)) * gate * (1.0 - .35 * ringShade);
    vec3 cloudColor = vec3(1.,.84,.63) * cloudLight * (1.24 - .6 * cloudShadow) + vec3(.006,.014,.035);
    // Grazing light picks out the clear side of high cloud banks.
    float silver = max(0., clouds - cloudShadow) * smoothstep(-.12,.32,daylight);
    return mix(ground, cloudColor, clouds * .94) + silver * vec3(.48,.34,.21) * (1. - ringShade);
  }

  vec3 planetaryAir(vec3 tangentNormal, vec3 viewDir, vec3 sunDir,
    float signedAltitude, float surfaceCover, float energy) {
    const float sigma = .135;
    const float scaleHeight = .017;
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
    vec3 scatter = (1.0 - exp(-opticalDepth)) * day * .72;
    float warmColumn = 1.0 - exp(-.055 * column);
    vec3 edge = vec3(.195,.088,.037) * warmColumn * twilight;
    vec3 airglow = vec3(.0010,.0016,.0030) * (sigma * nearColumn);
    float excitation = clamp(energy,0.0,1.0) * smoothstep(.24,.95,sigma * nearColumn);
    vec3 ionGlow = vec3(.024,.064,.101) * excitation * (.43 + .57 * day);
    float reach = smoothstep(-.32,-.10,signedAltitude) *
      (1.0 - smoothstep(.097,.17,signedAltitude));
    return (scatter + edge + airglow + ionGlow) * reach;
  }
`;var Fe=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;var fe=[21,3.6,-129];var se=[13.6,1,-63.5];var Ve=[.24,.86,.46];var Je=`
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
  const vec3 planet = vec3(${se.map(z=>z.toFixed(1)).join(`, `)});
  const float planetRadius = 7.7;
  const vec3 beacon = vec3(${fe.map(z=>z.toFixed(1)).join(`, `)});

`;var Nt=`
  // Sub-degree rotations use a first-order basis without re-rendering the volume.
  vec3 turnView(vec3 ray, vec2 angle) {
    return ray + vec3(-angle.x * ray.z, angle.y * ray.z, dot(ray.xy, vec2(angle.x, -angle.y)));
  }
  vec2 viewSlope() { return vec2(uAspect * uLens, uLens); }
`;var _t=`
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

`;var qt=`
  precision highp sampler3D;
  uniform sampler3D uNoise;
  uniform float uBeacon;
  uniform float uSurfaceTime;
  uniform vec4 uRingTransfer;
  uniform vec4 uOrbitalFront;
  uniform vec4 uMoon;
  uniform vec2 uPlanetSpin;
  varying vec2 vUv;
  ${Je}
  ${_t}
  ${Ut}

  const vec3 planetSun = normalize(vec3(-.71,.41,-.39));
  const vec3 ringAxis = normalize(vec3(${Ve.join(`, `)}));

  float ringOpacity(float radius) {
    float inner = smoothstep(8.13,8.53,radius) * (1.0 - smoothstep(10.31,10.48,radius));
    float outer = smoothstep(10.73,10.86,radius) * (1.0 - smoothstep(12.32,12.63,radius));
    float grooves = .5 + .5 * sin(radius * 66.0 + 2.3 * sin(radius * 11.0));
    float gaps = (.69 + .21 * cos(radius * 17.0 + .64 * cos(radius * 4.7)) + .10 * grooves)
      * smoothstep(.012,.084,abs(radius - 9.38)) * smoothstep(.026,.12,abs(radius - 11.76));
    float fine = exp(-pow((radius - 12.74) * 16.0,2.0));
    return (inner * .65 + outer * .48) * gaps + fine * .13;
  }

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

  float cloudLobe(vec3 p) {
    return 1.0 - smoothstep(.39, 1.14, dot(p, p));
  }

  // World-space banks with large cavities. The same density field is used
  // along the view ray and toward the light for directional attenuation.
  float cloudMass(vec3 p) {
    // World-space differential shear lets near knots deform faster without
    // moving the distant banks or the camera. Secondary billows erode their edges.
    float current = .21 + .79 * exp(-max(0.0,-p.z - 16.0) * .018);
    float wind = uSurfaceTime * .092 * current;
    p.x += sin(wind + p.z * .093 + p.y * .068) * 2.3;
    p.y += cos(wind * 1.28 + p.x * .087 - p.z * .036) * 1.6;
    vec3 cell = p * vec3(.008, .015, .011);
    float twist = field(cell + vec3(.41, .18, .78)) - .5;
    p += vec3(twist * 8.7, twist * 5.6, -twist * 5.4);
    float arc = p.y - (.21 * p.x + 3.2 * sin((p.z + 35.0) * .17));
    float arrival = cloudLobe(vec3((p.x - 13.0) / 16.0, (arc + 6.7) / 9.3, (p.z + 21.0) / 19.0));
    float bend = sin((arc - 1.0) * .36) * 2.1 + sin(p.z * .39) * 1.4;
    float pillar = cloudLobe(vec3((p.x - 3.1 + bend) / 6.6, (arc - 3.4) / 13.3, (p.z + 70.0) / 11.7));
    float arch = cloudLobe(vec3((p.x - 12.0) / 14.4, (arc - 11.6 + bend) / 7.0, (p.z + 74.0) / 18.0));
    float crown = cloudLobe(vec3((p.x - 1.6 + bend) / 8.1, (arc - 13.4) / 7.7, (p.z + 85.0) / 11.0));
    float wake = cloudLobe(vec3((p.x - 16.0) / 22.0, (arc + 7.0) / 10.0, (p.z + 111.0) / 23.0));
    float spire = cloudLobe(vec3((p.x - 6.5 + bend) / 4.4, (arc + 4.5) / 9.2, (p.z + 23.0) / 7.5));
    // A fractured ridge on the far side of the path is visible on approach
    // and again from inside the bend. Its central cavity opens onto the stars.
    float ridge = cloudLobe(vec3((p.x + 5. + bend) / 9.5, (arc + 6. - bend) / 4.1, (p.z + 39.) / 25.));
    float structure = max(max(arrival * .82, spire), max(pillar, max(max(arch, crown), wake)));
    structure = max(structure, ridge * .94);
    if (structure < .001) return 0.0;
    float cavity = cloudLobe(vec3((p.x - 7.6 + bend * .4) / 4.8, (arc - 3.3) / 8.8, (p.z + 72.0) / 11.0));
    float shape = max(0.0, structure - cavity * .86);
    // Carve a branching channel into the bank. Broad convective rolls
    // carry successively smaller scallops, leaving a cold, hollow interior.
    vec3 q = cell * 1.73 + vec3(twist * .085, .39, .11);
    float plume = field(q);
    q += vec3(.083,-.057,.097) * plume;
    float crest = 1.0 - abs(2.0 * field(q * 2.37 + vec3(.71,.19,.33)) - 1.0);
    vec2 detail = texture(uNoise, q * 5.32 + crest * .081).rg;
    float scallop = texture(uNoise, q * 12.5 + detail.r * .11).g;
    float lace = detail.r * .35 + detail.g * .65;
    float channel = smoothstep(.07,.36,abs(plume - .38 + .15 * (crest - .5)));
    float mass = shape * (.43 + .68 * plume + .32 * channel);
    return smoothstep(.29,.75,mass - .12 * crest - .27 * lace + .14 * (.5 - scallop));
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
      float bridge = exp(-abs(p.z + 47.0) * 0.055) * .22;
      float cloudBody = cloudMass(p);
      if (cloudBody < .014 && arrival + lane + bridge < .035) continue;
      float grain = dustDensity(p);
      float curl = p.x - 5.5 + (grain - 0.5) * 6.9;
      float valley = p.y + 2.4 - 0.032 * curl * curl - (p.z + 15.0) * 0.23 + curl * 0.16;
      float ribbon = exp(-abs(valley) * (0.59 + grain * 0.66));
      float ridge = exp(-abs(valley - 1.55 + grain * 3.18) * 1.52);
      float dustLane = 1.0 - exp(-abs(valley + 0.46 + grain * 1.35) * 2.9) * 0.81;
      float fold = p.y + 3.1 * sin(p.z * .093 + p.x * .115) + grain * 4.1;
      float cavity = length(vec2(p.x * .62, p.y) - vec2(4., -1.)) - 5.3 + grain * 3.;
      float dustWall = exp(-abs(fold) * .58) * smoothstep(-1., 2., cavity);
      float sheet = dustWall * .36 + arrival * (ribbon * dustLane + ridge * 0.64) + bridge * ribbon;
      if (lane > 0.001) {
        float filament = exp(-abs(p.y + p.x * 0.28 - sin(p.z * 0.23) * 2.7 + grain * 2.2) * 0.72);
        sheet += lane * filament * 0.62;
      }
      float knots = smoothstep(0.34, 0.69, grain);
      float exposed = 1.0 - smoothstep(hit - .45, hit + .45, distance) * cover;
      float cloud = cloudBody * exposed;
      float density = sheet * (.004 + knots * .10) * stepSize * exposed;
      float cloudDepth = cloud * stepSize * mix(.72, .052, cover);
      float extinction = density + cloudDepth + sheet * smoothstep(.5, .75, grain) * .12 * stepSize;
      vec3 nearTint = mix(vec3(0.023, 0.018, 0.027), vec3(0.21, 0.088, 0.030), knots);
      vec3 cold = mix(vec3(0.020, 0.023, 0.045), vec3(0.067, 0.092, 0.151), knots);
      vec3 tint = mix(cold, nearTint, arrival / max(0.001, arrival + lane + bridge));
      tint += bridge * vec3(0.10, 0.25, 0.36);
      float rimLight = smoothstep(-8.0, 19.0, p.x) * smoothstep(-0.4, 1.3, valley);
      tint += arrival * ridge * mix(vec3(0.045, 0.105, 0.21), vec3(0.61, 0.26, 0.075), rimLight);
      tint += dustWall * mix(vec3(.026,.089,.19),vec3(.63,.24,.056),rimLight) * (1. - smoothstep(.0,4.,abs(cavity)));
      tint += scattering * (lane * 0.55 + ridge * arrival);
      energy += tint * density * transmission;
      if (cloud > .014) {
        vec3 keyDirection = vec3(.53, .76, -.37);
        float towardLight = cloudMass(p + keyDirection * 1.4) * .62 +
                            cloudMass(p + keyDirection * 4.1) * .54 +
                            cloudMass(p + keyDirection * 8.8) * .36;
        float wall = cloudMass(p + keyDirection * .48);
        float bevel = max(0.0,cloud - wall);
        float backlit = max(0.0, cloud - cloudMass(p - keyDirection * .85));
        float sun = exp(-towardLight * 4.2 - wall * 1.7) * (.58 + bevel * 3.1);
        float gold = smoothstep(-3.0, 12.0, p.x + p.y * .39) * (.54 + .46 * warmFacing);
        vec3 direct = mix(vec3(.092,.37,1.27), vec3(1.86,.68,.11), gold);
        vec3 fill = mix(vec3(.001,.004,.018), vec3(.013,.004,.003), gold);
        float lane = mix(.15 + .85 * smoothstep(.24, .67, vUv.x),
                         .27 + .73 * (1.0 - smoothstep(.44, .88, vUv.y)), uPortrait);
        float forward = .60 + .52 * pow(max(0.0,dot(ray,keyDirection)),4.0);
        energy += (fill + direct * sun * forward + vec3(.062,.21,.70) * backlit * exp(-cloud * 2.4)) * (1.0 - exp(-cloudDepth)) * transmission * lane;
      }
      transmission *= exp(-extinction);
      if (transmission < .006) break;
    }

    if (hit < 80.0) {
      vec3 normal = normalize(uEye + ray * hit - planet);
      #if STEPS > 15
        const float detail = 1.0;
      #else
        const float detail = 0.0;
      #endif
      vec3 surface = normal * planetRadius;
      float lightPlane = dot(planetSun, ringAxis);
      float shadowDistance = -dot(surface, ringAxis) / lightPlane;
      float ringShade = shadowDistance > 0.0
        ? ringOpacity(length(surface + planetSun * shadowDistance)) : 0.0;
      energy += planetaryTerrain(uNoise, normal, -ray, planetSun, uPlanetSpin, detail,
        ringShade, uSurfaceTime) * transmission * cover * .70;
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
      float planeFacing = dot(ray, ringAxis);
      float orbitDepth = abs(planeFacing) > .001 ? dot(toPlanet, ringAxis) / planeFacing : -1.0;
      if (orbitDepth > 0.0 && orbitDepth < 128.0 && (cover < 0.01 || orbitDepth < hit)) {
        vec3 ringPoint = ray * orbitDepth - toPlanet;
        float radial = length(ringPoint);
        if (radial > 8.25 && radial < 12.90) {
          float density = ringOpacity(radial);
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
          vec3 ore = mix(vec3(.085,.136,.23), vec3(1.04,.62,.27), sideLight);
          vec3 receiver = ringPoint - uRingTransfer.xyz;
          float receiving = (1.0 - smoothstep(.15, 10.0, dot(receiver, receiver))) * uRingTransfer.w;
          float alongOrbit = dot(ringPoint, uOrbitalFront.xyz) / (radial * 9.7);
          float front = smoothstep(.94,.999,alongOrbit) *
            (1.0 - smoothstep(.60,1.95,abs(radial - 9.7))) * uOrbitalFront.w;
          ore += vec3(.080,.17,.21) * (receiving * .54 + front * (.52 + .22 * stream));
          float opacity = (1.0 - exp(-density / (.26 + abs(planeFacing)))) * flyby;
          vec3 litRing = ore * (.45 + sideLight * .55) * eddy * (1.0 - shadow * .87) * transmission;
          energy = mix(energy, litRing, opacity);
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
    float quiet = 1.0 - 0.18 * warmFacing;
    float textShade = 1.0 - 0.84 * uPortrait * flyby * smoothstep(0.35, 0.84, vUv.y);
    float gallery = smoothstep(0.62, 0.98, uJourney) * (1.0 - smoothstep(1.07, 1.59, uJourney));
    if (gallery > 0.0) energy = mix(energy, galleryVoid(vUv) * .54 + energy * 0.72, gallery);
    vec3 exposed = (energy * veil * quiet * textShade + night)
                 * (1.0 - 0.28 * smoothstep(0.59, 1.46, length(screen)));
    gl_FragColor = vec4(sqrt(1.0 - exp(-exposed * 1.09)), 1.0);
  }
`;var Yt=`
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
  uniform float uGasDetail;
  uniform float uTime;
  varying vec2 vUv;
  ${Je}
  ${_t}
  ${Nt}
  ${$e}
  ${Wt}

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
    float graze = smoothstep(.55, .99, dot(radial, vec2(.74, -.67)));
    graphite += vec3(.13,.067,.027) * graze * (outerBevel + innerBevel * .32);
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

  ${Bt}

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
    vec2 bend = bentSky(vUv) - vUv;
    vec2 skyUv = sightline.xy / (slope * sightline.z) * 0.5 + 0.5 + bend;
    // Preserve the planet and mechanical aperture while breathing the distant dust.
    float driftTime = uTime * .071;
    vec2 wind = vec2(sin(driftTime + 4.3 * skyUv.y), cos(driftTime * .73 + 5.4 * skyUv.x));
    float atmosphere = (1.0 - uPlanetVisibility) * (1.0 - uBeacon * .80);
    vec2 drift = wind * .009 * atmosphere;
    vec3 color = texture2D(uNebula, skyUv + drift + atmosphere * (flow * 0.024 - wake * 0.48)).rgb;
    float highlight = smoothstep(0.22, 0.64, max(color.r, color.g));
    float lightSide = mix(smoothstep(0.28, 0.83, vUv.x), 1.0 - smoothstep(0.30, 0.79, vUv.y), uPortrait);
    vec3 shade = mix(vec3(0.39, 0.43, 0.56), vec3(0.85, 0.90, 1.0), lightSide);
    color *= mix(vec3(0.86, 0.90, 1.0), shade, .78);
    color += highlight * vec3(0.030, 0.014, 0.003) * mix(1.0, lightSide, home);

    // Only the drifting sheets use the ripple and vehicle wake. The authored
    // cached sky, planet and relay keep their existing projection.
    vec2 depthShift = (skyUv - vUv) * metric * (1.0 + (1.0 - home) * 0.26);
    float t = uTime;
    NebulaSample nebula = livingNebula(uNoise, vUv, skyUv, wake, uAspect, uTime, uGasDetail,
      uEye, normalize(uBasis * sightline), uSingularity, uEnergyRipple, uVehicleWake);
    float nearFog = nebula.nearFog;
    float farFog = nebula.farFog;
    float density = nebula.density;
    float right = smoothstep(0.16, 0.83, vUv.x);
    float floor = 1.0 - smoothstep(0.12, 0.57, vUv.y);
    float atlas = smoothstep(0.05, 0.27, vUv.x) * (1.0 - smoothstep(0.49, 0.68, vUv.x)) * floor;
    float pockets = .16 + right * .61 + floor * .32;
    float edge = smoothstep(0.022, 0.079, radius);
    float crossing = uTransit + uHandoff * .6;
    color *= 1.0 - density * pockets * .035;
    // Shape the key light around the exhibit. Leave the reading lane in graphite.
    vec2 key = (vUv - vec2(mix(.76,.53,uPortrait),mix(.5,.27,uPortrait))) * metric;
    float pool = 1.0 - smoothstep(.08,.68,length(key));
    color *= 1.0 - (.41 - .33 * pool);
    color += pool * pool * mix(vec3(.028,.067,.093),vec3(.126,.063,.029),smoothstep(-.2,.32,key.y));
    color += nebula.light * (.12 + pockets * (.36 + crossing * .14));
    color += vec3(.10,.145,.208) * pulse * (.22 + edge * .31) * mix(.48,1.0,nearFog);
    float gallery = uWorld.x;
    if (gallery > 0.0) {
      // Project-colored atmospheric light, not architectural lighting.
      vec2 pocket = (skyUv - vec2(mix(0.71, 0.5, uPortrait), 0.48)) * metric;
      pocket += vec2(uAir.x * 0.026, uAir.y * 0.018) + depthShift * 0.35;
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
    if (uPlanetVisibility > .0) {
      vec3 toward = planet - uEye;
      vec3 ray = normalize(uBasis * sightline);
      vec3 offset = ray * dot(toward, ray) - toward;
      float impact = length(offset);
      float limb = abs(impact - planetRadius);
      float airglow = 1.0 - smoothstep(.06, 1.1, limb);
      float sunward = pow(max(0.0, dot(offset / max(.001, impact), vec3(-.59, .77, -.24))), 3.7);
      float sunrise = (exp(-limb * 4.8) * .38 + exp(-limb * 1.9) * .14) * sunward;
      color += vec3(1.0, .61, .26) * sunrise * uPlanetVisibility;
      color += vec3(.030,.18,.22) * airglow * pulse * uPlanetVisibility;
    }
    if (uWorld.z > .0) {
      float filament = abs((vUv.y - .25) + (vUv.x - .5) * (uSceneResponse.y - 1.0) * .23 +
        (nearFog - .5) * .12);
      float thread = 1.0 - smoothstep(.004, .065, filament);
      color += vec3(.10,.26,.41) * thread * atlas * uWorld.z * (.18 + uSceneResponse.z * .46);
    }
    vec3 underlyingSky = color;
    vec2 orbit = orbitOffset(vUv);
    float orbitDistance2 = dot(orbit, orbit);
    // The outer tail falls below the grain floor. Skip the expensive belt
    // evaluation beyond it while preserving the same silhouette at every tier.
    if (uSingularity.w > 0.045 && orbitDistance2 < 29.16) {
      vec3 optical = orbitRadiance(color, orbit, t);
      float aperture = 1.0 - smoothstep(21.16, 28.09, orbitDistance2);
      float copyMask = smoothstep(.38,.64,vUv.y);
      float readingLane = mix(smoothstep(.40,.64,vUv.x), 1.0 - .94 * copyMask, uPortrait);
      float footer = smoothstep(.10, .29, vUv.y);
      readingLane *= 1.0 - uWorld.w * .68 * (1.0 - footer);
      color = mix(color, optical, aperture * readingLane * smoothstep(.045, .14, uSingularity.w));
    }
    if (uBeacon > 0.0) {
      vec3 ray = uBasis * sightline;
      vec2 mouth = reactorPlane(ray, 1.0);
      float opening = 1.0 - smoothstep(5.95, 6.24, length(mouth));
      // The foreground steel occludes the disk while a faint warm spill reaches the opening.
      vec3 bridgeLight = max(vec3(0.0), color - underlyingSky) * vec3(.14, .10, .08);
      vec3 reactor = refineReactor(mix(color, underlyingSky + bridgeLight * .62, opening), mouth, reactorPlane(ray, -1.8),
        t, uSceneResponse.z, uReactorTransfer);
      float steelEdge = 1.0 - smoothstep(.025,.19,abs(length(mouth) - 8.50));
      reactor += bridgeLight * steelEdge * 1.54;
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
`;var Xt=`
  attribute vec3 aStar;
  uniform float uPixelRatio;
  uniform float uSpeed;
  uniform float uTime;
  uniform vec2 uOrbitPlane;
  uniform vec3 uPointer;
  uniform vec3 uWake;
  varying vec4 vStar;
  varying vec2 vDirection;
  ${Je}
  ${Nt}
  ${$e}
  void main() {
    float phase = dot(position, vec3(0.071, 0.15, 0.094));
    float nearDust = min(1.0, aStar.z * aStar.z);
    bool streamGrain = aStar.z > 1.1;
    // The far field barely drifts while closer dust follows a separate, faster current.
    float seedPhase = fract(float(gl_VertexID) * .618034);
    float clock = uTime * (.62 + seedPhase * .66);
    vec3 drift = vec3(sin(clock * .32 + phase), cos(clock * .27 - phase),
                      sin(clock * .19 + phase));
    vec3 local = position - uEye + drift * mix(.48, 3.1, nearDust);
    vec3 look = local * uBasis;
    vec2 slope = viewSlope();
    look.xy -= vec2(-uTilt.x, uTilt.y) * (0.6 + nearDust * 5.2);
    look = turnView(look, -uTilt);
    vec2 projected = look.xy / (max(0.12, look.z) * slope);
    vec2 metric = vec2(uAspect, 1.0);
    vec2 delta = (projected * .5 + .5 - uSingularity.xy) * metric;
    float pull = uSingularity.z / max(.04, length(delta));
    float sweep = nearDust * min(1.0, pull * pull) * sin(clock * .45 + phase);
    projected += vec2(-delta.y, delta.x) * sweep / metric;
    vec2 fromPointer = (projected * 0.5 + 0.5 - uPointer.xy) * metric;
    float push = 1.0 - smoothstep(0.015, mix(0.14, 0.26, uWake.z), length(fromPointer));
    push *= push * uPointer.z * nearDust * uWake.z;
    projected += (fromPointer * 1.22 + uWake.xy * 0.25) * push / metric;
    vec2 orbit = orbitOffset(projected * 0.5 + 0.5);
    float orbitRadius = length(orbit);
    float lens = 0.0;
    if (!streamGrain && uSingularity.w > .045 && orbitRadius > .61 && orbitRadius < 5.4) {
      float lensWeight = uSingularity.w * (1.0 - nearDust);
      float imageRadius = orbitRadius + lensDisplacement(max(1.003,orbitRadius)) * lensWeight;
      lens = lensDisplacement(max(1.003,imageRadius)) * lensWeight;
    }
    float shadow = (1.0 - smoothstep(1.012, 1.09, orbitRadius + lens)) * smoothstep(.045, .28, uSingularity.w);
    projected += orbit * (lens / max(0.25, orbitRadius)) * 2.0 * uSingularity.z / metric;
    float streamLight = 1.0;
    float streamStreak = 0.0;
    vec2 streamTangent = vec2(1.0, 0.0);
    if (streamGrain) {
      // Each clump spawns at the outside of a stream and fades as it falls in.
      // Independent lifetimes keep the population continuous at respawn.
      float seed = fract(position.x * 1.713 + position.y * 0.494);
      float spread = fract(position.z * 0.411);
      float lane = mod(float(gl_VertexID), 7.0);
      float period = mix(5.0, 21.0, spread);
      float life = uTime / period + seed;
      float age = fract(life);
      float generation = floor(life);
      float outer = 2.8 + lane * .37 + spread * .8;
      float inner = 1.20 + lane * .17;
      float orbitScale = mix(outer, inner, pow(age, 1.25));
      float launch = fract(sin(seed * 97.3 + mod(generation, 4093.0) * 17.7) * 43758.5453);
      // A narrow launch fan feeds each arm. Advection twists the inner
      // material more tightly while loose grains drift between the arms.
      float arm = mod(lane, 3.0) * 2.094395 + uTime * .15;
      float arc = mix(.12, 3.14, spread * spread);
      float angle = arm + (launch - .5) * arc + 5.1 * log(outer / orbitScale);
      vec2 tangent = vec2(cos(angle), sin(angle));
      float eddy = sin(angle * 4.0 + orbitScale * 2.0 - uTime * .15) * .15;
      vec2 flare = vec2(1.16, uOrbitPlane.y + .09 + spread * spread * .23);
      vec2 ribbon = tangent * (orbitScale + eddy) * flare;
      ribbon.y -= .23 + spread * .17;
      float c = cos(uOrbitPlane.x), s = sin(uOrbitPlane.x);
      mat2 orient = mat2(c, s, -s, c);
      ribbon = orient * ribbon;
      streamTangent = orient * (vec2(-tangent.y, tangent.x) * flare);
      // A few cohesive debris trains move through the diffuse infall. Each
      // train samples preceding positions along the same decaying orbit.
      float train = mod(float(gl_VertexID), 13.);
      float ember = 0.;
      if (train < 3.) {
        float trainPeriod = 9. + 3.7 * train;
        float lag = spread * spread;
        float fall = fract(uTime / trainPeriod + train * .313 - lag * .085);
        float radius = 4.8 - 3.48 * fall * fall;
        float bearing = 2.09 * train + 5.6 * log(4.8 / radius) + .16 * uTime;
        vec2 course = vec2(cos(bearing), sin(bearing));
        vec2 plane = vec2(1., .48 + .108 * train);
        float width = (.018 + lag * .23) * (launch - .5);
        ribbon = orient * (course * plane * (radius + width) + vec2(0., width - .18));
        streamTangent = orient * (vec2(-course.y, course.x) * plane - course * plane / 5.6);
        ember = (1. - lag) * smoothstep(.0,.17,fall) * (1. - smoothstep(.79,1.,fall));
      }
      vec2 uv = uSingularity.xy + ribbon * uSingularity.z / metric;
      float knots = smoothstep(.15, .97, sin(angle * 3.0 + orbitScale * 2.3) * .5 + .5);
      float envelope = smoothstep(0.0, .14, age) * (1.0 - smoothstep(.72, 1.0, age));
      float ignition = smoothstep(.56, .92, aStar.y) * exp(-61.0 * (age - .71) * (age - .71));
      streamStreak = (.10 + ignition * .74) * smoothstep(.20, .91, age);
      streamLight = uSingularity.w * (.36 + .94 * knots + ignition * 4.2) * envelope *
        smoothstep(mix(.45,.30,uPortrait), mix(.65,.52,uPortrait), uv.x) *
        smoothstep(1.06, 1.22, length(ribbon)) * (.67 - .33 * tangent.y);
      if (train < 3.) {
        streamStreak = .84 * ember;
        streamLight = uSingularity.w * ember * (.15 + aStar.y * .9) *
          smoothstep(1.025, 1.24, length(ribbon)) * smoothstep(.32,.61,uv.x);
      }
      projected = uv * 2.0 - 1.0 + 0.01 * spread * vec2(-uTilt.x, uTilt.y) / metric;
      shadow = 0.0;
    }
    // The final projected position includes wake, lens and orbit displacement.
    float finalImpact = length(orbitOffset(projected * .5 + .5));
    shadow = max(shadow, (1. - smoothstep(.995, 1.04, finalImpact)) * smoothstep(.05,.35,uSingularity.w));
    float radial = length(projected);
    float entry = smoothstep(1.7, 6.3, look.z);
    float edge = 1.0 - smoothstep(.96, 1.51, radial);
    float band = uTransit;
    float distanceFade = (1.0 - .38 * smoothstep(75.0, 193.0, look.z)) *
      (1.0 - .85 * nearDust * smoothstep(31., 94., look.z));
    vec3 toPlanet = planet - uEye;
    vec3 ray = normalize(local);
    float along = dot(toPlanet, ray);
    float cover = dot(toPlanet, toPlanet) - along * along;
    float occ = along > 0.0 && along < length(local) && cover < planetRadius * planetRadius
                ? uPlanetVisibility : 0.0;
    float streak = abs(uSpeed) * (0.17 + band * 0.75) * aStar.z
                 * (1.0 - smoothstep(12.0, 57.0, look.z)) * smoothstep(0.17, 0.82, radial);
    vec2 axis = projected * vec2(uAspect, -1.0) + vec2(0.0001, 0.0);
    vDirection = normalize(streamGrain ? streamTangent * vec2(1.0, -1.0) : axis);
    float variable = sin(clock * 1.37 + phase) * .19 + sin(clock * .63 - phase) * .14;
    float transient = smoothstep(.91, .99, aStar.y) * pow(max(0.,cos(clock * .34 + phase)), 32.);
    float breath = 1.08 + variable + transient * 1.7 + push * .29;
    float lane = mix(.60, 1., smoothstep(.14, .72, projected.x * .5 + .5));
    vStar = vec4(aStar.x * (streamGrain ? streamLight * (1. - shadow) : entry * distanceFade * (1.0 - max(occ, shadow))) * edge * breath * lane,
                 aStar.y, aStar.z, streamGrain ? streamStreak : streak);
    float size = 1.55 + transient * 9.0 + nearDust * 2.2 + aStar.y * 4.1 + aStar.z * 6.7 / max(look.z, 3.0);
    gl_PointSize = uPixelRatio * (streamGrain ? 1.25 + 3.5 * aStar.y + 5.0 * streamStreak : size + streak * 11.0 + 6.0 * nearDust * (1.0 - smoothstep(2.0, 13.0, look.z)));
    gl_Position = vec4(projected, streamGrain || look.z > 0.0 ? 0.9997 : 2.0, 1.0);
  }
`;var Qt=`
  varying vec4 vStar;
  varying vec2 vDirection;
  void main() {
    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    float along = dot(p, vDirection);
    float across = dot(p, vec2(-vDirection.y, vDirection.x)) * (1.0 + 4.0 * vStar.w);
    float radius = length(vec2(along, across));
    float core = exp(-radius * radius * 7.1);
    float halo = exp(-radius * radius * 3.1) * vStar.y * 0.43;
    float luminous = smoothstep(.88, 1., vStar.y) * (1. - smoothstep(.15,.5,vStar.z));
    float rays = exp(-min(abs(p.x),abs(p.y))*22.) * exp(-radius * 2.8);
    core += rays * luminous;
    vec3 ice = mix(vec3(0.49, 0.65, 0.81), vec3(0.93, 0.96, 1.0), vStar.y);
    vec3 dust = mix(vec3(0.72, 0.31, 0.105), vec3(1.0, 0.72, 0.38), vStar.y);
    gl_FragColor = vec4(mix(ice, dust, smoothstep(0.23, 0.88, vStar.z)),
      (core + halo) * (1.0 - smoothstep(0.68, 1.0, radius)) * vStar.x);
  }
`;var ci={radius:23.5,inclination:.43,phase:3.69,speed:-.01};function hi(z){let e=new Uint8Array(65536);for(let i=0;i<e.length;i+=2)e[i]=z()*256,e[i+1]=255;let t=Jt(2419);for(let i=0;i<512;i++){let s=(i&7)*4+t()*4,r=(i>>3&7)*4+t()*4,o=(i>>6)*4+t()*4;for(let a=Math.floor(o)-4;a<=o+4;a++)for(let l=Math.floor(r)-4;l<=r+4;l++){let c=(l-r)**2+(a-o)**2;for(let p=Math.floor(s)-4;p<=s+4;p++){let d=(((a&31)*32+(l&31))*32+(p&31))*2+1;e[d]=Math.min(e[d],63.75*Math.sqrt(c+(p-s)**2))}}}return e}var $t;var pi=[47,32,-173];function Jt(z){return()=>(z=Math.imul(z,1664525)+1013904223>>>0,z/4294967296)}function de(z,e){let t=Math.max(0,1-Math.abs(z-e));return t*t*(3-2*t)}function Ze(z,e,t){return z+(e-z)*t}var Ge=class{skyPass;passCamera;target;plasmaTarget;plasmaPass;plasma;noise;opticalRays;quad;starGeometry;volume;composite;starMaterial;group;eye;basis;route;orientation;forward;right;up;worldUp;projectedView;ringTransfer;orbitalFront;moon;moonOffset;planetSpin;planetPulseAt=Number.NEGATIVE_INFINITY;staticPlanetPulse=!1;reactorTransfer={value:0};pointer;wake;air;sceneResponse;vehicleWake;exhibitTone;targetExhibitTone;aspect={value:1};portrait={value:0};journey={value:0};speed={value:0};lens={value:.54};transit={value:0};handoff={value:0};planetVisibility={value:0};beacon={value:0};gasDetail={value:1};singularity;orbitPlane;clock={value:0};surfaceTime={value:0};world;tilt;lastSkyTravel=NaN;lastSurfaceFrame=-1;lastPlasmaFrame=-1;tier;constructor(e,t,i=new e.Vector4(0,0,0,0),s=!1){this.eye={value:new e.Vector3},this.basis={value:new e.Matrix3},this.pointer={value:new e.Vector3(.5,.5,0)},this.wake={value:new e.Vector3},this.air={value:new e.Vector3},this.sceneResponse={value:new e.Vector3},this.vehicleWake={value:new e.Vector4(0,0,0,0)},this.world={value:new e.Vector4},this.tilt={value:new e.Vector2},this.singularity={value:new e.Vector4},this.orbitPlane={value:new e.Vector2},this.targetExhibitTone=new e.Color(`#a9d9f3`),this.exhibitTone={value:this.targetExhibitTone.clone()},this.forward=new e.Vector3,this.right=new e.Vector3,this.up=new e.Vector3,this.worldUp=new e.Vector3(0,1,0),this.projectedView=new e.Vector3,this.ringTransfer={value:new e.Vector4(0,0,0,0)},this.orbitalFront={value:new e.Vector4(0,0,0,0)},this.moon={value:new e.Vector4(0,0,0,.83)},this.moonOffset=new e.Vector3,this.planetSpin={value:new e.Vector2(1,0)},this.route=new e.CatmullRomCurve3([new e.Vector3(0,.35,0),new e.Vector3(-2.6,.8,-29),new e.Vector3(-2.4,.3,-47),new e.Vector3(-9.5,1.4,-70),new e.Vector3(3.2,.5,-93)]),this.orientation=new e.CatmullRomCurve3([new e.Vector3(-.25,.04,-.1),new e.Vector3(-.31,.1,.03),new e.Vector3(.3,.01,-.06),new e.Vector3(-.07,-.04,.07),new e.Vector3(.16,-.025,0)],!1,`catmullrom`,.42);let r=Jt(33029),o=32,a=hi(r);this.noise=new e.Data3DTexture(a,o,o,o),this.noise.format=e.RGFormat,this.noise.wrapS=this.noise.wrapT=this.noise.wrapR=e.RepeatWrapping,this.noise.minFilter=this.noise.magFilter=e.LinearFilter,this.noise.needsUpdate=!0,$t??=It(),this.opticalRays=new e.DataTexture($t,640,256),this.opticalRays.minFilter=this.opticalRays.magFilter=e.LinearFilter,this.opticalRays.needsUpdate=!0,this.target=new e.WebGLRenderTarget(1,1,{depthBuffer:!1}),this.quad=new e.PlaneGeometry(2,2),this.plasmaTarget=new e.WebGLRenderTarget(1,1,{depthBuffer:!1,type:s?e.HalfFloatType:e.UnsignedByteType,wrapS:e.RepeatWrapping});let l$1={value:s?1:4};this.plasma=new e.ShaderMaterial({vertexShader:Fe,fragmentShader:Ot,uniforms:{uNoise:{value:this.noise},uTime:this.clock,uPlasmaRange:l$1},depthTest:!1,depthWrite:!1,toneMapped:!1}),this.plasmaPass=new e.Scene;let c=new e.Mesh(this.quad,this.plasma);c.frustumCulled=!1,this.plasmaPass.add(c);let p={uEye:this.eye,uBasis:this.basis,uAspect:this.aspect,uJourney:this.journey,uPortrait:this.portrait,uLens:this.lens,uTransit:this.transit,uHandoff:this.handoff,uPlanetVisibility:this.planetVisibility,uWorld:this.world,uTilt:this.tilt};this.volume=new e.ShaderMaterial({vertexShader:Fe,fragmentShader:qt,uniforms:l(k({},p),{uNoise:{value:this.noise},uBeacon:this.beacon,uSurfaceTime:this.surfaceTime,uRingTransfer:this.ringTransfer,uOrbitalFront:this.orbitalFront,uMoon:this.moon,uPlanetSpin:this.planetSpin}),defines:{STEPS:36},depthTest:!1,depthWrite:!1,toneMapped:!1}),this.passCamera=new e.Camera,this.skyPass=new e.Scene;let d=new e.Mesh(this.quad,this.volume);d.frustumCulled=!1,this.skyPass.add(d),this.composite=new e.ShaderMaterial({vertexShader:Fe,fragmentShader:Yt,uniforms:l(k({uNebula:{value:this.target.texture}},p),{uBeacon:this.beacon,uAir:this.air,uSceneResponse:this.sceneResponse,uReactorTransfer:this.reactorTransfer,uEnergyRipple:{value:i},uVehicleWake:this.vehicleWake,uTime:this.clock,uNoise:{value:this.noise},uPointer:this.pointer,uWake:this.wake,uExhibitTone:this.exhibitTone,uGasDetail:this.gasDetail,uSingularity:this.singularity,uOrbitPlane:this.orbitPlane,uOrbitalRays:{value:this.opticalRays},uPlasma:{value:this.plasmaTarget.texture},uPlasmaRange:l$1}),depthTest:!1,depthWrite:!1,toneMapped:!1});let n=new e.Mesh(this.quad,this.composite);n.frustumCulled=!1,n.renderOrder=-100,this.starGeometry=new e.BufferGeometry;let h=[],v=[];for(let b=0;b<24840;b++){let S=b%17,x=S<4,f=S<6,y=x?108+r()*190:f?7+r()*155:4+r()*142,R=x?326:f?102:44;h.push((r()-.5)*R,(r()-.5)*R*.64,-y);let M=r()**4,u=x?.12:f?.49:S<9?1:1.25,k=u>1?.27+M*.72:.12+M*.74;v.push(k,M,u)}this.starGeometry.setAttribute(`position`,new e.Float32BufferAttribute(h,3)),this.starGeometry.setAttribute(`aStar`,new e.Float32BufferAttribute(v,3)),this.starMaterial=new e.ShaderMaterial({vertexShader:Xt,fragmentShader:Qt,uniforms:l(k({},p),{uPixelRatio:{value:1},uSpeed:this.speed,uTime:this.clock,uPointer:this.pointer,uWake:this.wake,uSingularity:this.singularity,uOrbitPlane:this.orbitPlane,uOrbitalRays:{value:this.opticalRays}}),transparent:!0,depthWrite:!1,toneMapped:!1});let g=new e.Points(this.starGeometry,this.starMaterial);g.frustumCulled=!1,g.renderOrder=-100,this.group=new e.Group,this.group.name=`Cinematic space`,this.group.visible=!1,this.group.add(n,g),t.add(this.group)}prepare(e,t,i,s,r,o=!1,a=0,l=0,c,p=0,d=0,n=0,h,v=0,g=!1){let{skyTravel:b}=r,S=e.domElement;if(!s){this.group.visible&&delete S.dataset.spaceQuality,this.group.visible=!1,this.speed.value=0,this.vehicleWake.value.set(0,0,0,0),this.planetPulseAt=Number.NEGATIVE_INFINITY;return}let x=t<850||o,f=x?`compact`:`full`,y=f!==this.tier;if(y&&(this.tier=f,this.volume.defines.STEPS=x?19:36,this.volume.needsUpdate=!0,this.starGeometry.setDrawRange(0,x?10800:24840)),S.dataset.spaceQuality!==f&&(S.dataset.spaceQuality=f),this.group.visible=!0,this.exhibitTone.value.lerp(this.targetExhibitTone,1-Math.exp(-a*9)),this.gasDetail.value=x?0:1,this.air.value.set(Math.sin(l*.23),Math.sin(l*.15+1.1),Math.sin(l*.31)),this.clock.value=l,this.sceneResponse.value.set(p,d,n),this.reactorTransfer.value=v*de(b,4)*(.74-.26*Math.cos(l*2.55)),(g||r.planetVisibility<.8)&&(this.planetPulseAt=Number.NEGATIVE_INFINITY),r.planetVisibility>0){let _=-1.1+Math.min(1,Math.max(0,(1.25-t/i)*1.5))*.08+.1*Math.sin(l*.3),B=Math.sin(_),q=Math.cos(_),[T,U,Y]=Ve,V=-(T*B+Y*q)/U,$=9.7/Math.hypot(B,V,q);this.ringTransfer.value.set(B*$,V*$,q*$,v*de(b,2))}else this.ringTransfer.value.w=0;if(h){let{x:F,y:_,directionX:B,directionY:q,energy:T}=h;this.vehicleWake.value.set(F,_,B*T,q*T)}else this.vehicleWake.value.set(0,0,0,0);if(c){this.tilt.value.set(c.yaw,c.pitch),this.pointer.value.set(c.x,c.y,c.presence);let F=x?.62:1;this.wake.value.set(c.velocityX*F,c.velocityY*F,Math.max(0,Math.min(1,Math.hypot(c.velocityX,c.velocityY)*2-.003))*F)}else this.tilt.value.set(0,0),this.pointer.value.z=0,this.wake.value.set(0,0,0);let R=b-this.lastSkyTravel,M=a>0&&Math.abs(R)<.2?Math.max(-1,Math.min(1,R/a/2.9)):0;this.speed.value+=(M-this.speed.value)*(1-Math.exp(-a*10));let u=x?544:r.planetVisibility>.25?1220:880,k=Math.min(x?.72:.92,u/Math.max(t,i)),G=Math.max(1,Math.round(t*k)),H=Math.max(1,Math.round(i*k)),j=this.target.width!==G||this.target.height!==H,O=Math.min(1.6,e.getPixelRatio());this.starMaterial.uniforms.uPixelRatio.value=O;let A=t/i,D=b!==this.lastSkyTravel||this.aspect.value!==A,W=r.planetVisibility>.2?x?6:10:x?3:6,I=Math.floor(l*W),N=Math.floor(l*(x?30:60)),X=x?640:1152,Q=x?240:448,m=this.plasmaTarget.width!==X,E=j||y||D||I!==this.lastSurfaceFrame;if(j&&this.target.setSize(G,H),D){this.lastSkyTravel=b;let F=Math.min(1,Math.max(0,(1.25-A)*1.5));this.portrait.value=F,this.aspect.value=A,this.journey.value=b,this.frameCamera(r,F),this.world.value.set(de(b,1),de(b,2),de(b,3),de(b,4))}let P=this.singularity.value.w>.045&&(m||N!==this.lastPlasmaFrame);if(!E&&!P)return;let w=e.getRenderTarget(),C=e.getActiveCubeFace(),L=e.getActiveMipmapLevel();try{P&&(m&&this.plasmaTarget.setSize(X,Q),e.setRenderTarget(this.plasmaTarget),e.render(this.plasmaPass,this.passCamera),this.lastPlasmaFrame=N),E&&(this.lastSurfaceFrame=NaN,this.surfaceTime.value=l,r.planetVisibility>0&&this.framePlanet(l),e.setRenderTarget(this.target),e.render(this.skyPass,this.passCamera),this.lastSurfaceFrame=I)}finally{e.setRenderTarget(w,C,L)}}pulsePlanet(e,t){this.planetPulseAt=e,this.staticPlanetPulse=!t,this.lastSurfaceFrame=-2}framePlanet(e){jt(e,ci,this.moonOffset);let t=this.moonOffset;this.moon.value.set(se[0]+t.x,se[1]+t.y,se[2]+t.z,.83),this.planetSpin.value.set(Math.cos(e*.013),Math.sin(e*.013));let i=this.ringTransfer.value,s=Math.min(1,Math.max(0,e-this.planetPulseAt)),r=(1-s)**2,o=e*.29%(Math.PI*2),a=this.staticPlanetPulse&&r>0?0:o+r*s*5.4,l=Math.cos(a),c=Math.sin(a),[p,d,n]=Ve,h=1/Math.hypot(p,d,n);this.orbitalFront.value.set(i.x*l+(d*i.z-n*i.y)*c*h,i.y*l+(n*i.x-p*i.z)*c*h,i.z*l+(p*i.y-d*i.x)*c*h,Math.min(1,i.w*.42+r*.68))}frameCamera(e,t){let i=e.skyTravel/4;this.route.getPoint(i,this.eye.value),this.orientation.getPoint(i,this.forward);let s=e.transit*(1-.33*t);this.eye.value.x+=s*1.3-e.flyby*e.pass*1.8,this.eye.value.z-=s*1.5;let r=this.forward.z+s*.045-e.flyby*.026;this.forward.x+=t*(.3+e.flyby*.04)+s*.11,this.forward.y+=t*(.12+e.flyby*.09)-s*.045,this.lens.value=.54+s*.07-e.flyby*.025,this.transit.value=e.transit,this.handoff.value=e.handoff,this.planetVisibility.value=e.planetVisibility,this.beacon.value=e.beacon,this.forward.z=-1,this.forward.normalize(),this.right.crossVectors(this.forward,this.worldUp).normalize().applyAxisAngle(this.forward,r),this.up.crossVectors(this.right,this.forward);let o=this.projectedView.set(...pi).sub(this.eye.value),a=o.length(),l=o.dot(this.forward),c=Math.max(0,Math.min(1,-this.eye.value.z/93)),p=2*this.lens.value*l,d=o.dot(this.right)/(p*Math.max(1.3,this.aspect.value)),n=o.dot(this.up)/p,h=c*c*(3-2*c),v=.75+.16*Math.tanh(4*(d-.24)),g=.638+n-.635*h,b=22.7/a,S=(1-.98*e.planetVisibility)*(1-.59*Math.sin(Math.PI*c));this.singularity.value.set(Ze(v,.73+d*.15,t),Ze(g,.36-.17*h+n*.06,t),Ze(b,.044+b*.29,t),S),this.orbitPlane.value.set(.19+c*.23,.125+c*.09),this.basis.value.set(this.right.x,this.up.x,this.forward.x,this.right.y,this.up.y,this.forward.y,this.right.z,this.up.z,this.forward.z)}reactorCenter(e,t,i){let s=this.portrait.value;this.projectSkyPoint(e,t,i,fe[0]+s*.68,fe[1]-s*6.2+.8/(1+s*.43),fe[2]+1)}planetRingAnchor(e,t,i){let s=this.ringTransfer.value;this.projectSkyPoint(e,t,i,se[0]+s.x,se[1]+s.y,se[2]+s.z)}projectSkyPoint(e,t,i,s,r,o){let a=this.projectedView.set(s,r,o).sub(this.eye.value),l=a.dot(this.right),c=a.dot(this.up),{x:p,y:d}=this.tilt.value,n=(a.dot(this.forward)-p*l+d*c)/(1+p*p+d*d),h=this.lens.value*Math.max(.01,n);e.set((1+(l+p*n)/(h*this.aspect.value))*t/2,(1-(c-d*n)/h)*i/2)}setExhibitTone(e){this.targetExhibitTone.set(e)}get opticalLight(){return this.singularity.value}dispose(){this.group.removeFromParent(),this.skyPass.clear(),this.plasmaPass.clear(),this.quad.dispose(),this.starGeometry.dispose(),this.volume.dispose(),this.plasma.dispose(),this.composite.dispose(),this.starMaterial.dispose(),this.target.dispose(),this.plasmaTarget.dispose(),this.noise.dispose(),this.opticalRays.dispose()}};var Ke=[.016,.04,.035,.04,.035];function di(z){let e=Math.min(3,Math.max(0,Math.floor(z))),t=Math.min(1,Math.max(0,z-e));return Ke[e]+(Ke[e+1]-Ke[e])*t*t*(3-2*t)}function Zt(z){return Math.max(-1,Math.min(1,z))}var De=class{x=.5;y=.5;velocityX=0;velocityY=0;presence=0;yaw=0;pitch=0;targetX=.5;targetY=.5;sampleX=0;sampleY=0;stamp;age=0;move(e,t,i,s){let r=this.stamp===void 0?0:(s-this.stamp)/1e3;if(r>0&&r<.15){let o=(e-this.targetX)*i,a=t-this.targetY,l=Math.min(1/Math.max(.008,r),2.6/Math.max(.001,Math.hypot(o,a)));this.sampleX=o*l,this.sampleY=a*l}else this.sampleX=this.sampleY=0,this.stamp===void 0&&this.presence<.05&&(this.x=e,this.y=t);this.targetX=e,this.targetY=t,this.stamp=s,this.age=0}advance(e){let t=1-Math.exp(-11*e);this.x+=(this.targetX-this.x)*t,this.y+=(this.targetY-this.y)*t;let i=this.stamp===void 0?0:Math.exp(-21*this.age),s=Math.exp(-6*e),r=i*(s-Math.exp(-21*e))*6/15;this.velocityX=this.velocityX*s+this.sampleX*r,this.velocityY=this.velocityY*s+this.sampleY*r,this.age+=e;let o=this.stamp===void 0?0:1;this.presence+=(o-this.presence)*(1-Math.exp(-5*e))}leave(){this.stamp=void 0}touch(e,t){this.leave(),this.x=this.targetX=e,this.y=this.targetY=t,this.sampleX=this.sampleY=this.velocityX=this.velocityY=0,this.presence=.78}advanceTilt(e,t,i){let s=di(e)*i*(this.stamp===void 0?0:this.presence),r=-Zt((this.x-.5)*1.72+this.velocityX*.27)*s,o=Zt((this.y-.5)*1.72+this.velocityY*.27)*s*.72,a=1-Math.exp(-9*t);this.yaw+=(r-this.yaw)*a,this.pitch+=(o-this.pitch)*a,!s&&Math.abs(this.yaw)+Math.abs(this.pitch)<1e-5&&(this.yaw=this.pitch=0)}reset(){this.leave(),this.x=this.y=this.targetX=this.targetY=.5,this.velocityX=this.velocityY=this.sampleX=this.sampleY=this.presence=0,this.yaw=this.pitch=0}};var ve=[0,8,15.8,22.8,29];var Kt=`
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
`;var ei=196;var Ie=[{shape:[1,.72,.58],tilt:-.44,rise:.12,tint:16759423,opacity:.65},{shape:[1.34,.48,.32],tilt:.08,rise:0,tint:10147052,opacity:.47},{shape:[1.42,.59,.55],tilt:.46,rise:.02,tint:12046316,opacity:.51},{shape:[1.16,.81,.24],tilt:-.36,rise:0,tint:10544629,opacity:.54},{shape:[.68,.94,.33],tilt:.04,rise:.55,tint:16361603,opacity:.6}];var Oe=class{points;palette;shapes;uniforms;count=0;orbitalTime=0;activeRoute=[-1,-1];source;constructor(e,t){this.palette=Ie.map(o=>new e.Color(o.tint)),this.shapes=Ie.map(({shape:o})=>new e.Vector3(o[0],o[1],o[2])),this.source=new e.Vector2,this.uniforms={time:{value:0},orbitalTime:{value:0},scale:{value:1},dpr:{value:1},aspect:{value:1},orbit:{value:new e.Vector2},shape:{value:new e.Vector3},pointer:{value:new e.Vector3},wake:{value:new e.Vector2},tint:{value:new e.Color},alpha:{value:0},response:{value:new e.Vector3},uEnergyRipple:{value:t},fieldMode:{value:0},vehicle:{value:new e.Vector3},vehicleVelocity:{value:new e.Vector2},heading:{value:new e.Vector2},transferSource:{value:this.source},transferA:{value:new e.Vector4},transferB:{value:new e.Vector4},transferPower:{value:new e.Vector3}};let i=new Float32Array(ei*3);for(let o=0;o<i.length;o++){let a=Math.sin((o+1)*127.139)*43758.5453;i[o]=a-Math.floor(a)}let s=new e.BufferGeometry;s.setAttribute(`position`,new e.BufferAttribute(i,3));let r=new e.ShaderMaterial({transparent:!0,depthWrite:!1,blending:e.AdditiveBlending,toneMapped:!1,uniforms:this.uniforms,vertexShader:`
        uniform float time, orbitalTime, scale, dpr, aspect, alpha, fieldMode;
        uniform vec3 shape, pointer, response, vehicle;
        uniform vec4 uEnergyRipple;
        uniform vec2 orbit, wake, heading, vehicleVelocity;
        uniform vec2 transferSource;
        uniform vec4 transferA, transferB;
        uniform vec3 transferPower;
        varying float strength, exhaust, stretch;
        varying vec2 tangent;

        ${Kt}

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
        }`});this.points=new e.Points(s,r),this.points.name=`journey-particles`,this.points.frustumCulled=!1,this.points.visible=!1}route(e,t,i,s,r,o,a,l){let c=this.uniforms,p=e%2;if(c.transferPower.value.setComponent(p,t),t<=0){this.activeRoute[p]=-1;return}let d=(p===0?c.transferA:c.transferB).value,n=l&&this.activeRoute[p]===e?1-Math.exp(-18*a):1;d.set(d.x+(i-d.x)*n,d.y+(s-d.y)*n,r,o),this.activeRoute[p]=e}frame(e,t,i,s,r,o,a,l,c,p,d,n,h,v=0){if(this.points.visible=c&&e.visible,this.uniforms.transferPower.value.z=v,(!this.points.visible||v<=0)&&(this.activeRoute.fill(-1),this.uniforms.transferPower.value.set(0,0,0)),!this.points.visible)return 0;let g=Math.min(3,Math.max(0,Math.floor(t))),b=Math.max(0,Math.min(1,t-g)),S=b*b*(3-2*b),x=Ie[g],f=Ie[g+1],R=Math.round((o<760||l<.91?76:ei)*p.density);this.count!==R&&(this.count=R,this.points.geometry.setDrawRange(0,R)),this.points.position.copy(e.position);let M=this.uniforms;return M.time.value=r,this.orbitalTime+=n*p.orbit*(p.particleMode===1?1.65:1),M.orbitalTime.value=this.orbitalTime,M.fieldMode.value=p.particleMode,M.scale.value=e.scale.x,M.aspect.value=o/Math.max(1,a),M.dpr.value=l,M.orbit.value.set(x.tilt+(f.tilt-x.tilt)*S+(i-1)*.23*Math.max(0,1-Math.abs(t-3)),x.rise+(f.rise-x.rise)*S),M.shape.value.copy(this.shapes[g]).lerp(this.shapes[g+1],S),M.tint.value.copy(this.palette[g]).lerp(this.palette[g+1],S),M.alpha.value=(x.opacity+(f.opacity-x.opacity)*S)*(.55+p.energy*.75),M.response.value.set(p.force,d,Math.max(0,t-3)),M.pointer.value.set(s.x,s.y,s.presence),M.wake.value.set(s.velocityX,s.velocityY),h?(M.vehicle.value.set(h.x,h.y,h.energy),M.vehicleVelocity.value.set(h.velocityX,h.velocityY),M.heading.value.set(h.directionX,h.directionY)):M.vehicle.value.z=0,R}dispose(){this.points.removeFromParent(),this.points.geometry.dispose(),this.points.material.dispose()}};var mi=4.25;var ti=[148/800,652/800,148/800,652/800];var ii=[91/400,91/400,295/400,295/400];var fi={"developer-os-portfolio":`#aab2ff`,"barber-booking-website":`#f2bf82`,"geox-community-portal":`#96e8be`,"becool-browser":`#8cd5ee`};var ge=class z{zone=D(me);assets=D(g);audio=D(h);performance=D(ce);stages=D(K$1);previews=D(v);monitorFlight=D(x);rally=D(D$1);rallyCar;T;animation;renderer;scene;tidal=new Re;space;shot=F(0);chapterPositions=[];chapterAnchors;exhibits;puzzle;particles;journeyField=e;projectPulse=0;cubeTap;rippleImpact;ripple;cubeInspection;inspectionLook;inspectionWeight=0;cubePulse=0;inspectionFrame;puzzleLayout;puzzleRay;reactorCenter;energyAnchor;puzzleMapPose;puzzleReactorWeight=0;puzzleFrame;caseRoom;modelSlots;requestedModels=new Set;selectedSkillBranch=0;skillPathAccent=`#b4e1f8`;camera;world;environment;profiler;raycaster;observer;host;viewportSize={width:0,height:0};labels=[];motion;finePointer;atmosphereListeners;atmosphere=new De;cameraTimeline;exhibitTween;exhibitProgress={value:1};animateExhibit=!1;shownExhibit;pulseTween;previewTweens=new Map;mediaVersion=0;skipMediaMotion=!1;disposed=!1;ready=!1;hidden=!1;exhibitOnScreen=!0;elemental;elementalRequest;elementalExit;studio;portfolioHero=!1;singleExhibit=!1;reduced=!1;framing=`desktop`;hoverTarget=-1;currentStage=`boot`;currentProject=0;currentMode=`beauty`;lastTime=0;elapsed=0;coreYOffset=0;pointer={x:0,y:0};parallax={x:0,y:0};pointerOnControl=!1;press;pulse={value:0};pose={x:0,y:2.2,z:12,tx:0,ty:0,tz:0,objectY:0,scale:1,identityTurn:-.16};projected;graphicsAttempt=0;contextUnavailable=!1;restoredOnce=!1;restorationDeadline;async initialize(e,t$1=[]){let i=++this.graphicsAttempt;this.host=e,this.labels=t$1;try{let s=await this.assets.loadRuntime();if(this.disposed||i!==this.graphicsAttempt||(this.T=s.three,this.animation=s.gsap,this.zone.runOutsideAngular(()=>{this.motion=window.matchMedia(`(prefers-reduced-motion: reduce)`),this.reduced=this.motion.matches,this.renderer=new this.T.WebGLRenderer({antialias:!0,alpha:this.portfolioHero||this.singleExhibit,powerPreference:e.clientWidth<700?`low-power`:`high-performance`}),this.renderer.debug&&(this.renderer.debug.onShaderError=(o,a)=>{if(o.isContextLost()||this.contextUnavailable)return;let l=o.getProgramInfoLog(a);queueMicrotask(()=>this.failGraphics(i,new Error(l||`WebGL shader link failed`),`shader`))}),this.renderer.setClearColor(1383459,this.portfolioHero||this.singleExhibit?0:1),this.renderer.toneMapping=this.T.ACESFilmicToneMapping,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!this.portfolioHero&&e.clientWidth>=700,this.renderer.shadowMap.type=this.T.PCFShadowMap,this.renderer.setPixelRatio(this.performance.initialize(e.clientWidth)),new URLSearchParams(window.location.search).has(`profile3d`)&&(this.profiler=new Le(this.renderer));let r=this.renderer.domElement;r.style.display=`block`,r.setAttribute(`aria-hidden`,`true`),r.setAttribute(`data-scene`,`runtime-core`),r.addEventListener(`webglcontextlost`,this.contextLost),r.addEventListener(`webglcontextrestored`,this.contextRestored),e.appendChild(r),this.assets.phase.set(`geometry`),this.build(s.RoomEnvironment,s.mergeGeometries),this.resize()}),this.assets.phase.set(`shaders`),this.puzzle?(this.world.gallery.visible=!1,await this.renderer.compileAsync(this.puzzle.root,this.camera,this.scene)):await this.renderer.compileAsync(this.scene,this.camera),this.disposed||i!==this.graphicsAttempt||this.assets.phase()===`error`))return;this.ready=!0,this.zone.runOutsideAngular(()=>{if(this.motion.addEventListener(`change`,this.motionChanged),this.hidden=document.hidden,document.addEventListener(`visibilitychange`,this.visibilityChanged),e.addEventListener(`pointermove`,this.pointerMoved),e.addEventListener(`pointerleave`,this.pointerLeft),e.addEventListener(`pointerdown`,this.pointerDown),e.addEventListener(`pointerup`,this.pointerPressed),e.addEventListener(`pointercancel`,this.pointerLeft),this.portfolioHero){this.finePointer=matchMedia(`(any-hover: hover) and (any-pointer: fine)`);let r=(this.atmosphereListeners=new AbortController).signal;window.addEventListener(t,o=>{let a=o.detail;a?.kind===`project`&&!this.reduced&&(this.projectPulse=1),(a?.kind===`discovery`||a?.kind===`cube`&&a.action===`turn`)&&(this.reduced||(this.cubePulse=1))},{signal:r}),window.addEventListener(`pointermove`,this.moveAtmosphere,{capture:!0,passive:!0,signal:r}),window.addEventListener(`pointerdown`,this.startCubeTap,{capture:!0,passive:!0,signal:r}),window.addEventListener(`pointerup`,this.finishCubeTap,{capture:!0,passive:!0,signal:r}),window.addEventListener(`pointercancel`,()=>{this.cubeTap=void 0,this.leaveAtmosphere()},{signal:r}),window.addEventListener(`keydown`,this.leaveAtmosphere,{capture:!0,signal:r}),window.addEventListener(`blur`,()=>{this.clearRipple(),this.leaveAtmosphere()},{signal:r}),document.documentElement.addEventListener(`pointerleave`,this.leaveAtmosphere,{signal:r}),this.finePointer.addEventListener(`change`,this.leaveAtmosphere,{signal:r})}this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(e),this.monitorTone(),this.mode(this.currentMode),this.updateLoop(),this.render()}),this.assets.phase.set(`ready`)}catch(s){this.failGraphics(i,s)}}failGraphics(e,t,i=`webgl_init`){this.disposed||e!==this.graphicsAttempt||this.contextUnavailable||(window.dispatchEvent(new CustomEvent(`developer-os:graphics-error`,{detail:i})),console.warn(`Developer OS graphics failed.`,t),this.ready=!1,this.assets.fail(),this.releaseGraphics())}build(e,t){let i=this.T;this.scene=new i.Scene,this.scene.fog=new i.FogExp2(1647404,.021),this.camera=new i.PerspectiveCamera(38,1,.1,65),this.raycaster=new i.Raycaster,this.projected=new i.Vector3;let s=new e,r=new i.PMREMGenerator(this.renderer);try{this.environment=r.fromScene(s,.04),this.scene.environment=this.environment.texture;let o=this.renderer?.capabilities?.getMaxAnisotropy()??1;if(this.world=new He(i,this.scene,this.stages.projects,t,Math.min(4,o)),this.modelSlots=new E(i,this.assets),this.portfolioHero){this.ripple=new i.Vector4(0,0,0,0);let a=this.renderer.extensions,l=a.has(`EXT_color_buffer_float`)||a.has(`EXT_color_buffer_half_float`);this.space=new Ge(i,this.scene,this.ripple,l),this.puzzle=new q$1(i,this.ripple),this.particles=new Oe(i,this.ripple),this.energyAnchor=new i.Vector2,this.world.core.visible=!1,this.puzzleRay=new i.Vector3,this.scene.add(this.puzzle.root,this.particles.points)}this.singleExhibit&&this.buildCaseRoom()}finally{s.dispose(),r.dispose()}}buildCaseRoom(){let e=this.T,t=[];for(let s=-5;s<=5;s++)t.push(s,-2.04,2.8,s,-2.04,-6);for(let s=-6;s<=2;s++)t.push(-5,-2.04,s,5,-2.04,s);for(let s of[-2.4,-3.65,-4.9])t.push(-3.05,-2.04,s,-3.05,2.3,s),t.push(-3.05,2.3,s,3.05,2.3,s),t.push(3.05,2.3,s,3.05,-2.04,s);let i=new e.BufferGeometry;i.setAttribute(`position`,new e.Float32BufferAttribute(t,3)),this.caseRoom=new e.LineSegments(i,new e.LineBasicMaterial({transparent:!0,opacity:.17,depthWrite:!1,toneMapped:!1})),this.caseRoom.position.x=8,this.caseRoom.name=`case-room`,this.scene.add(this.caseRoom)}requestModel(e,t){!this.modelSlots||this.requestedModels.has(e)||(this.requestedModels.add(e),this.modelSlots.request(e,t,i=>{this.renderer?.domElement.setAttribute(`data-model-`+e,i),this.render()}))}requestOperatorModel(){this.world&&this.requestModel(`os01-bust`,[this.world.operator,...this.exhibits?.operators??[]])}monitorTone(){let t=fi[this.stages.projects[this.currentProject]?.slug??``]??`#a9d9f3`;this.world?.selectMonitorTone(this.currentProject,t),this.space?.setExhibitTone(t),this.caseRoom?.material.color.set(t)}stage(e,t,i=!1){this.portfolioHero&&e===`boot`&&(e=`core`),e!==`projects`&&this.currentStage===`projects`&&this.previews.cancelPending(),this.mediaVersion++;let s=this.currentStage,r=this.currentProject;this.currentStage=e,this.currentProject=t,this.animateExhibit=this.singleExhibit&&!i,this.ready&&this.world&&(e===`projects`?(this.monitorTone(),(this.portfolioHero||this.singleExhibit)&&(this.requestModel(`gallery-monitor-shell`,this.world.plates.map(o=>o.shell)),this.requestModel(`gallery-folio`,this.world.plates.map(o=>o.folio)))):this.portfolioHero&&this.stages.chapter()===`home`&&(this.requestModel(`home-core-body`,[this.world.coreBody]),this.requestModel(`home-core-rotor`,[this.world.coreRotor])),this.zone.runOutsideAngular(()=>{this.cameraTimeline?.kill(),this.renderer.domElement.dataset.sceneStage=`transition`,this.skipMediaMotion=!1;let o=e===`projects`,a=!this.portfolioHero&&e===`core`;this.world.identityLighting(a),this.world.mascot.root.visible=a,o?this.world.gallery.visible=!0:this.world.core.visible=!this.puzzle;let l=this.framing===`mobile`,c=this.framing===`portrait-tablet`,p=this.framing===`tablet`||c,d=o&&s===e,n=this.portfolioHero,h=n&&this.viewportSize.width>=1e3,v=d&&t!==r,g=this.world.plates.length,S=(t-r+g)%g<=g/2?1:-1,x=this.reduced||i||e===`boot`||this.singleExhibit?0:this.portfolioHero?v?.27:0:d?.24:s===e?.65:1.1,f=h?mi:c?1.6:p?2.55:3.05,y=Math.max(0,t-1)*(f-1.5),R=this.singleExhibit?.55:0,M=l||n?8:8+t*f;this.stages.transitioning.set(x>0),this.cameraTimeline=this.animation.timeline({defaults:{duration:x,ease:e===`core`||d?`power3.out`:`power3.inOut`},onUpdate:()=>{this.reduced&&this.render()},onComplete:()=>{this.world&&(n&&this.world.plates.forEach((u,k)=>{u.group.visible=k===t||h&&k===(t+1)%g}),this.world.gallery.visible=o,this.world.core.visible=!o&&!this.puzzle,this.world.mascot.root.visible=a,this.world.identityContact.visible=a&&(this.currentMode===`beauty`||this.currentMode===`chrome`),this.world.contact.visible=this.world.core.visible&&(this.currentMode===`beauty`||this.currentMode===`chrome`)),this.stages.transitioning.set(!1),this.renderer&&(this.renderer.domElement.dataset.sceneStage=e,this.renderer.domElement.dataset.sceneProject=String(t)),this.render()}}),this.cameraTimeline.to(this.pose,{x:o?h?M-this.galleryOffset()+.45:this.singleExhibit?M+.32:l?8:c?6.75+t*.9:6.4+t*1.65+y-R:c?.5:0,y:e===`boot`?2.2:o?1.05:l?.8:1.15,z:this.singleExhibit?l?7.8:7.2:e===`boot`?12:l?o?10:11:p?11.8:o?h?this.galleryDistance():10+t*.15:8.8,tx:o?h?M-this.galleryOffset():this.singleExhibit?M:l?8:c?7.2+t*.9:7.35+t*1.5+y-R:c?.5:0,ty:o?h?-.28:this.singleExhibit?l?1.3:-.45:l?.5:.12:-.1,objectY:l?-1.18:p?.7:-.27,scale:l?.47:c?.43:p?.53:.62,identityTurn:e===`core`?.035:-.05},0),this.world.plates.forEach((u,k)=>{let G=h&&t===g-1&&k===0?1:k-t,H=G===0,j=h&&G===1,O=n&&v&&x>0;if(O&&!u.group.visible&&(H||j)){let D=H?S:1;u.group.position.set(8+D*(H?3.45:f+2),-.92,-3.4),u.group.rotation.y=D*-.37,u.group.scale.setScalar(H?.74:.67)}let A=n?H?1.06:.58:l?Math.min(.78,(this.host.clientWidth-56)/this.host.clientHeight*2*Math.tan(22*Math.PI/180)*10/4.5):c?H?this.singleExhibit?.64:.5:.3:p?H?.76:.46:H?.98:.62;this.cameraTimeline.to(u.group.position,{x:n?H?8:j?8+f-.43:8-S*5.8:l?8+G*.35:8+k*f,y:l&&!n?this.host.clientHeight<740?1.3:1.65:-2.17+1.95*A,z:H?0:h?-3.15:-1.85},0).to(u.group.rotation,{y:H?h?-.045:this.singleExhibit?-.12:-.035:G>0?-.29:.18},0).to(u,{focus:H?1:0},0).to(u.group.scale,{x:A,y:A,z:A},0),u.group.visible=n?H||j||O&&u.group.visible:!l&&!this.singleExhibit||H}),(this.hidden||!this.exhibitOnScreen)&&this.cameraTimeline.pause(),x||this.skipTransition(),o&&this.preparePreview(t)}))}skipTransition(){this.skipMediaMotion=!0,this.cameraTimeline?.progress(1),this.previewTweens.forEach(e=>e.progress(1)),this.exhibitTween?.progress(1),this.elemental?.finishEntrance(),this.elementalExit?.progress(1),this.stages.transitioning.set(!1),this.render()}retryPreview(){this.currentStage===`projects`&&this.preparePreview(this.currentProject)}preparePreview(e){let t=this.stages.projects[e]?.id;if(t===void 0||!this.world)return;if(this.singleExhibit&&!y(t)){this.previews.cancelPending(),this.openExhibit(e);return}let i=++this.mediaVersion;this.previews.load(this.T,t,this.framing===`mobile`).then(s=>{if(!s||this.disposed||!this.ready||i!==this.mediaVersion||!this.world)return;let r=y(t);if(!r)return;let o=this.world.plates[e];if(this.singleExhibit){o.image.material.map!==s&&this.world.setScreenshot(e,s,r.width/r.height),o.image.material.opacity=1,this.openExhibit(e);return}if(this.portfolioHero){this.previewTweens.get(e)?.kill(),o.image.material.map!==s&&this.world.setScreenshot(e,s,r.width/r.height),o.image.material.opacity=1,o.reveal.value=1,this.render();return}o.image.material.map!==s&&(this.previewTweens.get(e)?.kill(),o.image.material.opacity=0,this.world.setScreenshot(e,s,r.width/r.height),this.zone.runOutsideAngular(()=>{let a=this.animation.to(o.image.material,{opacity:1,duration:this.reduced||this.skipMediaMotion?0:.16,ease:`power2.out`,onUpdate:()=>{this.reduced&&this.render()},onComplete:()=>this.render()});(this.hidden||!this.exhibitOnScreen)&&a.pause(),this.previewTweens.set(e,a)})),this.render()}).catch(()=>{this.disposed||this.render()}).then(()=>this.prepareNeighborPreview(e,i))}async prepareNeighborPreview(e,t){let i=this.world;if(!i||!this.portfolioHero||this.viewportSize.width<1e3||this.currentStage!==`projects`||t!==this.mediaVersion)return;let s=(e+1)%i.plates.length,r=this.stages.projects[s].id,o=y(r),a=i.plates[s];if(!(!o||a.image.material.map))try{let l=await this.previews.load(this.T,r,!1);if(!l||!this.ready||this.world!==i||this.currentStage!==`projects`||t!==this.mediaVersion)return;i.setScreenshot(s,l,o.width/o.height),a.image.material.opacity=1,this.render()}catch{}}openExhibit(e){if(this.shownExhibit===e){this.render();return}this.shownExhibit=e,this.exhibitTween?.kill(),this.exhibitProgress.value=this.animateExhibit&&!this.reduced?0:1,this.renderer.domElement.dataset.exhibitOpening=String(this.exhibitProgress.value<1),this.render(),this.exhibitProgress.value!==1&&this.zone.runOutsideAngular(()=>{this.exhibitTween=this.animation.to(this.exhibitProgress,{value:1,duration:.38,ease:`power3.out`,onUpdate:this.render,onComplete:()=>{this.renderer.domElement.dataset.exhibitOpening=`false`}}),(this.hidden||!this.exhibitOnScreen)&&this.exhibitTween.pause()})}mode(e){this.currentMode=e,this.world?.setMode(e),this.world&&this.currentStage===`projects`&&(this.world.contact.visible=!1),this.world&&(this.world.identityContact.visible=!this.portfolioHero&&this.currentStage===`core`&&(e===`beauty`||e===`chrome`)),this.render()}energize(){!this.ready||this.disposed||(this.audio.tone(`select`),this.pulseCore())}pulseCore(){this.pulseTween?.kill(),!this.reduced&&this.zone.runOutsideAngular(()=>{this.pulse.value=.14,this.pulseTween=this.animation.to(this.pulse,{value:0,duration:1.2,ease:`power3.out`})})}resize(){if(!this.host||!this.renderer||!this.camera)return;if(this.studio){let{host:s,camera:r}=this.studio,o=Math.max(1,s.clientWidth),a=Math.max(1,s.clientHeight);this.renderer.setSize(o,a),r.aspect=o/a,r.updateProjectionMatrix(),this.render();return}let e=Math.max(this.host.clientWidth,1),t=Math.max(this.host.clientHeight,1);if(e===this.viewportSize.width&&t===this.viewportSize.height)return;this.viewportSize={width:e,height:t},this.atmosphere.reset();let i=this.framing;this.framing=e<700?`mobile`:e<1100?e/t<.85?`portrait-tablet`:`tablet`:`desktop`,this.coreYOffset=e<700?Math.min(1.8,Math.max(0,(740-t)/75)):0,this.renderer.setPixelRatio(this.performance.constrain(e)),this.renderer.shadowMap.enabled=!this.portfolioHero&&e>=700&&this.performance.pixelRatio>.75,this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.fov=e<700?44:38,this.camera.updateProjectionMatrix(),this.ready&&((i!==this.framing||this.currentStage===`projects`)&&this.stage(this.currentStage,this.currentProject),this.render())}setChapterPositions(e,t,i,s=F(0)){this.chapterPositions=e,this.chapterAnchors=t,this.puzzleLayout=i,this.shot=s,this.ready&&!this.reduced&&this.stages.chapter()===`home`&&e[1]>.24&&e[1]<.92&&this.previews.state(this.stages.projects[this.currentProject].id)===`idle`&&this.preparePreview(this.currentProject),this.reduced&&this.render()}selectSkillBranch(e){e!==this.selectedSkillBranch&&!this.reduced&&(this.cubePulse=.9),this.selectedSkillBranch=e,this.exhibits?.selectBranch(e,this.skillPathAccent),this.renderer&&(this.renderer.domElement.dataset.skillBranch=String(e)),this.render()}galleryDistance(){return Math.max(7.65,12.25/this.camera.aspect)}galleryOffset(){return this.galleryDistance()*this.camera.aspect*.105}frameJourney(){let e=this.world,t=this.camera,i=this.viewportSize.width>=1e3,s=this.viewportSize.width<=850&&this.viewportSize.width<this.viewportSize.height,r=q.indexOf(this.stages.chapter());if((this.exhibits||this.puzzle)&&this.chapterAnchors?.length===4){this.frameExhibits(r);return}let o=this.chapterPositions[1],a=this.chapterPositions[2],l=!this.reduced&&Number.isFinite(o)&&Number.isFinite(a),c=this.T.MathUtils.smoothstep,p=l?1-c(o,.09,.73):+(r>=1),d=l?a<=.07:r>=2,n=i?p:0,h=this.T.MathUtils.lerp,v=8-this.galleryOffset();t.position.set(h(-.18,v+.2,n),h(.58,.72,n),h(s?9.6:8.6,this.galleryDistance(),n)+Math.sin(Math.PI*n)*.65),t.lookAt(h(0,v,n),h(.02,-.37,n),0);let g=s?.52:t.aspect*1.38;e.core.position.set(g-.94*p,(s?-1.15:.12)+p*1.65,-p*2.6),e.core.scale.setScalar((s?.5:.88)*(1-.31*p)),e.core.rotation.y+=-.38-.22*p,e.rotor.rotation.z=-.65,e.core.visible=!this.puzzle&&p<.99,e.gallery.visible=n>.001&&!d,e.contact.visible=e.core.visible&&(this.currentMode===`beauty`||this.currentMode===`chrome`),e.contact.position.set(e.core.position.x,e.core.position.y-2.08*e.core.scale.x,e.core.position.z),e.contact.scale.copy(e.core.scale)}frameExhibits(e){let t=this.camera,i=this.world,s=this.chapterAnchors,{width:r,height:o}=this.viewportSize,a=r<820&&r<o,l=this.T.MathUtils.lerp,c=this.T.MathUtils.smoothstep,p=!this.reduced&&!!this.puzzleLayout,d=p?this.shot.approach:0,n=p?this.shot.transit*(a?.55:1):0,h=p,v=h?this.shot.exhibits:0;for(let w=1;!h&&w<ve.length;w++){if(w===1&&p){v+=d;continue}if(this.reduced||a){v+=+(e>=w);continue}if(w===4&&this.puzzleLayout?.maxScroll!==void 0){let{scroll:F,maxScroll:_,sections:B,header:q}=this.puzzleLayout,T=Math.min(B[4]-q,_),U=B[3]-q,Y=Math.min(o*.38,Math.max(1,T-U)*.42);v+=c(F,T-Y,T);continue}let C=this.chapterPositions[w],L=w>1&&this.puzzleLayout?Math.max(.09,this.puzzleLayout.header/o):.09;v+=1-c(C,L,w===1?.73:.64)}let g=Math.floor(v),b=Math.min(g+1,ve.length-1),S=v-g,x=Math.tan(this.T.MathUtils.degToRad(t.fov/2)),f=w=>{if(w===0)return{x:0,y:.02,distance:a?9.6:8.6};let C=s[w-1],L=[0,4.95,3.6,4.7,2.65][w],F=[0,a?3.2:3.45,4,a?8:6.55,3.3][w],_=w===1&&!a?.94:w===4?.62:.81,B=Math.max(L/Math.max(1,C.width*.9),F/Math.max(1,C.height*_)),q=Math.max(5,B*o/(2*x)),T=(C.left+C.width/2-r/2)/o*2*x*q;return{x:ve[w]-T,y:w===1?-.47:0,distance:q}},y=f(this.puzzle?Math.min(g,1):g),R=g===b||this.puzzle&&g>=1?y:f(b),M=l(y.x,R.x,S),u=l(y.y,R.y,S),k=p&&g>0?4*S*(1-S)*(a?.1:.26):0,G=g===2?-k:k,H=c(v,1.54,2),j=c(v,3,3.68),O=p?H*(a?.12:.34)-j*(a?.08:.26):0,A=l(y.distance,R.distance,S)+n*(a?.2:.42)+O;t.position.set(M+l(-.18,.21,Math.min(1,v))-n*.16+G,u+.56+n*.075+k*.24,A),t.lookAt(M-n*.06-G*.2,u-n*.04,0),n&&t.rotateZ(n*-.007);let D=Math.min(v,1),W=(a?-1.15:.12)+D*1.65;i.core.position.set((a?.52:t.aspect*1.38)-D*.94,W,-D*2.6),i.core.scale.setScalar((a?.5:.88)*(1-.31*D)),i.core.rotation.y+=-.38-.22*D,i.rotor.rotation.z=-.65,i.core.visible=!this.puzzle&&v<.99,i.contact.visible=i.core.visible&&(this.currentMode===`beauty`||this.currentMode===`chrome`),i.contact.position.set(i.core.position.x,W-2.08*i.core.scale.x,i.core.position.z),i.contact.scale.copy(i.core.scale);let I=(w,C)=>(.5-(w.top+w.height*.47)/o)*2*x*C,N=w=>{let C=s[w-1];return C.bottom>12&&C.top<o&&Math.abs(v-w)<1},X=p&&d>0&&d<1,Q=p?this.shot.galleryExit:0;i.gallery.visible=r>=1e3&&Q<1&&(X||N(1));let m=X&&!a?4*d*(1-d)*.07:0;i.gallery.position.x=Q*(a?3.6:6.3),i.gallery.position.y=I(s[0],A)+m*A*x*2-Q*1.1,i.gallery.position.z=X?-2.9*(1-d):-Q*4.8,this.puzzle&&this.puzzleLayout&&(i.mascot.root.visible=!1,this.framePuzzle(e,v,p)),this.exhibits?.objects.forEach((w,C)=>{let L=C+2;w.visible=N(L),w.visible&&(w.position.y=I(s[C+1],A),C===1&&(w.position.y-=s[C+1].height/o*x*A*.035),C===0&&(w.rotation.y=(L-v)*-.36),C===1&&w.rotation.set(0,-.18+(L-v)*.24,0),C===2&&(w.rotation.z=(L-v)*-.36))});let E=this.exhibits;e===2&&E?.aboutDisplay.parent.visible&&(this.requestOperatorModel(),this.requestModel(`about-display`,[E.aboutDisplay])),e===3&&E?.skillsBackplate.parent.visible&&(this.requestOperatorModel(),this.requestModel(`skills-backplate`,[E.skillsBackplate])),e===4&&E?.beacon.parent.visible&&this.requestModel(`contact-beacon`,[E.beacon]);let P=this.renderer.domElement.dataset;P.sceneChapter!==q[e]&&(P.sceneChapter=q[e])}framePuzzle(e,t,i){let s=this.puzzleLayout,r=this.camera,{width:o,height:a}=this.viewportSize,l=this.puzzle,c=e===0&&this.rally.mobile(),{assembly:p,solve:d,aboutReveal:n}=j(s,e,this.reduced),h=this.puzzleFrame;if(h?.layout===s&&h.active===e&&h.reduced===this.reduced&&h.width===o&&h.height===a&&h.position===t&&h.compactDrive===c&&h.assembly===p&&h.solve===d&&h.aboutReveal===n&&h.shot===this.shot)return;this.puzzleFrame={layout:s,active:e,reduced:this.reduced,width:o,height:a,position:t,compactDrive:c,assembly:p,solve:d,aboutReveal:n,shot:this.shot};let[v,g,b,S]=this.chapterAnchors,x=o<820,f=this.T.MathUtils.lerp,y=(V,$,ee,re,Z=.9)=>({x:V.left+V.width/2,y:V.top+V.height/2+ee,size:Math.min(V.width*$,V.height*Z,re)}),R=o<1e3?48:this.T.MathUtils.clamp(v.width*.14,52,118),M=[y(s.hero,x?.9:.97,x?0:-9,o<700?260:510),{x:v.left+v.width*(o<1e3?.84:.16),y:v.bottom-R*(o<1e3?.45:.42),size:R},y(g,x?.26:.29,x?0:o<1e3?36:65,x?125:188),y(b,.24,0,x?70:123,.38),y(S,x?.45:.55,0,x?128:228,x?.79:.86)];M[2].x=g.left+g.width*(x?.29:.6),M[3].y=b.top+b.height*.485;let u=this.T.MathUtils.smoothstep,k=Math.floor(t),G=Math.min(k+1,4),H=t-k,j$1=M[k],O=M[G],A=f(j$1.x,O.x,H),D=f(j$1.y,O.y,H),W=f(j$1.size,O.size,H);c&&(A=o*.76,D=s.header+126,W=Math.min(112,o*.27));let I=i?4*H*(1-H):0,N=k===0?I:0,X=o<1e3,Q=s.header+W*.54;if(I>0){let V=k===3&&X?a-W*.63:s.header+(a-s.header)*(k===2?.64:.53);D=f(D,V,I*(k===3?X?.94:.63:X?.68:.5)),A+=I*Math.min(o,a)*(k>=2?.035:-.018),W*=1-I*(X?.07:.12)}if(t>0){let V=u(t,0,.45);A=f(A,this.T.MathUtils.clamp(A,W*.54,o-W*.54),V),D=f(D,this.T.MathUtils.clamp(D,Q,a-W*.54),V)}l.root.visible=W>=2,l.pose(p,d);let m=(1-u(t,0,.52))*(1-u(N,0,.42)),E=u(t,1.72,2)*(1-u(t,2,2.28))*(1-u(n,0,.44))*.28,P=1-u(Math.abs(d-Math.round(d)),0,.07);l.setChapter(t,(m+E)*P);let w=[-.63,-.46,-.4-.36*n,-.57,-.54],C=[.38,.38,.32+.1*n,.46,.34],L=[0,0,.045,0,-.095];l.root.rotation.set(f(C[k],C[G],H),f(w[k],w[G],H)-N*.67,f(L[k],L[G],H)+N*.17),r.updateMatrixWorld();let F=this.puzzleRay.set(A/o*2-1,1-D/a*2,.5).unproject(r).sub(r.position),_=r.position.z+N*2.1;l.root.position.copy(r.position).addScaledVector(F,-_/F.z);let B=i?this.shot.constellation*u(t,2.74,3)*(1-u(t,3.02,3.4)):+(t===3);this.puzzleReactorWeight=i?this.shot.beacon*u(t,X?3.66:3.23,X?3.99:3.92):0,this.puzzleMapPose=l.root.visible&&(B>0||this.puzzleReactorWeight>0)?{x:A,y:D,weight:B,base:l.root.position.clone()}:void 0;let q=2*_*Math.tan(this.T.MathUtils.degToRad(r.fov/2))/a;l.root.scale.setScalar(W*q/f(4.87,4.5,p));let T=this.renderer.domElement.dataset;l.root.visible&&!T.puzzleReady&&(T.puzzleReady=`true`);let U=p.toFixed(5),Y=d.toFixed(5);T.puzzleAssembly!==U&&(T.puzzleAssembly=U),T.puzzleTurns!==Y&&(T.puzzleTurns=Y),this.refreshRallyArena()}refreshRallyArena(){if(!this.portfolioHero||!this.camera||this.studio||this.cubeInspection||this.contextUnavailable){this.rally.setArena();return}let{width:e,height:t}=this.viewportSize,i=e<700||t<500,s=Math.min(i?32:39,e/9,t/10),r=U(s,i),o=r+65,a=t-r-(i?64:32);if(a<=o||e<=2*r){this.rally.setArena();return}this.rally.setArena({left:r,right:e-r,top:o,bottom:a,scale:s},i)}setRallyMode(e){e&&this.refreshRallyArena(),this.updateLoop(),this.render()}frameRally(e){let t=this.rally.drive;if(!t){this.rallyCar&&(this.rallyCar.root.visible=!1);return}this.rallyCar||(this.rallyCar=new Gt$1(this.T,this.host.ownerDocument,this.assets),this.scene.add(this.rallyCar.root)),this.rally.step(e),this.rallyCar.root.visible=!0;let{width:i,height:s}=this.viewportSize;this.rallyCar.place(t,this.camera,i,s,this.elapsed,e,this.reduced)}render=e=>{if(this.disposed||this.hidden||!this.ready||!this.renderer||!this.scene||!this.camera||!this.world)return;let t=e===void 0||!this.lastTime?0:(e-this.lastTime)/1e3,i=Math.min(t,.06);if(e!==void 0&&(this.lastTime=e),this.elapsed+=i,this.studio){let{host:y,scene:R,camera:M,yaw:u,pitch:k,zoom:G}=this.studio,H=this.world.mascot.root,j={width:Math.max(1,y.clientWidth),height:Math.max(1,y.clientHeight)};this.profiler?.begin(t),this.elemental?this.elemental.draw(this.renderer,j,0,!0,this.scene.environment,this.studio):(H.rotation.set(k,u,0),M.position.set(0,.16,Math.max(7,5.5/M.aspect)/G),M.lookAt(0,.02,0),this.renderer.render(R,M)),this.profiler?.end();return}if(this.elemental&&this.currentStage===`core`){this.profiler?.begin(t),this.elemental.draw(this.renderer,this.viewportSize,i,this.reduced,this.scene.environment),this.profiler?.end();return}let s=1-Math.exp(-4*i);this.parallax.x+=(this.pointer.x-this.parallax.x)*s,this.parallax.y+=(this.pointer.y-this.parallax.y)*s;let r=this.portfolioHero&&this.currentStage!==`boot`;if(!r&&!(this.singleExhibit&&this.currentStage===`projects`)){let y=this.reduced?0:.12;this.camera.position.set(this.pose.x+this.parallax.x*y,this.pose.y-this.parallax.y*y,this.pose.z),this.camera.lookAt(this.pose.tx,this.pose.ty,this.pose.tz)}let o=this.framing===`mobile`,a=o?-.8:this.framing===`portrait-tablet`?1.65:this.framing===`tablet`?1.9:2.85,l=this.pose.objectY-this.coreYOffset;this.world.core.position.set(a,l,0),this.world.core.scale.setScalar(this.pose.scale),this.world.contact.position.x=a,this.world.contact.position.y=l-2.14*this.pose.scale,this.world.contact.scale.setScalar(this.pose.scale),this.world.rotor.rotation.y=-.22+(this.reduced?0:Math.sin(this.elapsed*.18)*.09),this.world.core.rotation.y=(this.reduced?.035:Math.sin(this.elapsed*.14)*.055)+this.pulse.value;let c=this.framing===`portrait-tablet`,p=this.viewportSize.height<740,d=o?p?.4:.53:c?.52:this.framing===`tablet`?.62:.7,n=this.world.mascot.root,h=o||this.framing===`desktop`?l-2.14*this.pose.scale+1.59*d:c?-1:-.85;if(n.position.set(o?1:c?1.5:this.framing===`tablet`?.65:.78,h,o?0:.5),n.scale.setScalar(d),n.rotation.y=this.pose.identityTurn+(this.reduced?0:Math.sin(this.elapsed*.16)*.012+this.parallax.x*.02),this.world.identityContact.position.set(n.position.x,n.position.y-1.59*d,n.position.z),this.world.identityContact.scale.setScalar(d),this.portfolioHero&&this.currentStage===`core`){let y=this.stages.chapter()===`home`;if(this.world.contact.visible=!this.puzzle&&!y&&(this.currentMode===`beauty`||this.currentMode===`chrome`),y){let{width:R,height:M}=this.viewportSize,u=R<=850&&R<M;this.world.core.position.set(u?0:this.camera.aspect*1.4,u?1.38:0,0),this.world.core.scale.setScalar(u?.44:.7)}}if(r&&this.frameJourney(),this.singleExhibit&&this.currentStage===`projects`){let y=this.world.plates[this.currentProject],R=1-this.exhibitProgress.value,M=Math.tan(this.T.MathUtils.degToRad(this.camera.fov/2)),u=Math.max(4.15,5.65/this.camera.aspect)/(2*M);this.camera.position.set(8.03,.38,u),this.camera.lookAt(8,-.22,0),y.group.position.set(8+R*.32,R*-.12,R*-.9),y.group.rotation.set(-R*.1,-.105-R*.37,R*-.025),y.group.scale.setScalar(1)}this.world.floor.position.y=this.currentStage===`core`?Math.min(this.world.contact.position.y,this.world.identityContact.position.y)-.025:-2.17,this.world.floor.visible=!this.portfolioHero&&!this.singleExhibit,this.world.plates.forEach((y,R)=>{y.hover+=((this.hoverTarget===R?1:0)-y.hover)*(this.reduced?1:s),y.light.intensity=y.focus*.92+y.hover*.28,this.portfolioHero||(y.image.position.x=this.reduced?0:this.parallax.x*y.hover*.025,y.image.position.z=.08+y.hover*.018)});let v=this.rally.active(),g=!this.reduced;if(this.atmosphere.advance(i),this.portfolioHero&&this.puzzleLayout&&g){let y=this.currentStage===`projects`&&this.hoverTarget>=0,R=this.finePointer?.matches?v||this.pointerOnControl||this.press?.3:y?.55:1:0;this.atmosphere.advanceTilt(this.shot.skyTravel,i,R);let{yaw:M,pitch:u}=this.atmosphere;if(M||u){let k=1.4+.45*this.T.MathUtils.smoothstep(this.shot.skyTravel,.45,1);this.camera.translateX(-M*k),this.camera.translateY(u*k),this.camera.rotateY(M),this.camera.rotateX(u),this.camera.updateMatrixWorld()}}this.portfolioHero&&(this.rally.drive||this.rallyCar)&&this.frameRally(i);let b=this.rallyCar?.root.visible?this.rallyCar.wake:void 0;this.projectPulse=Math.max(0,this.projectPulse-i*1.65),this.cubePulse=this.reduced?0:Math.max(0,this.cubePulse-i*1.35);let S=this.journeyField,x=g&&this.puzzleLayout&&this.chapterAnchors&&this.puzzle?.root.visible&&!this.cubeInspection&&this.inspectionWeight===0?Math.min(1,(.32+S.energy*.32)*(.68+S.flow*.32)+(v?0:(this.ripple?.w??0)*.68)):0;this.profiler?.begin(t),this.space?.prepare(this.renderer,this.viewportSize.width,this.viewportSize.height,g,this.shot,this.performance.pixelRatio<1,i,this.elapsed,this.atmosphere,this.projectPulse,this.selectedSkillBranch,this.cubePulse,b,x,v||!!this.cubeInspection||this.inspectionWeight>0),this.portfolioHero&&this.world.cinematicLighting(g?this.space?.opticalLight:void 0),this.tidal.frame(this.shot.travel,this.portfolioHero&&g&&!v&&!this.cubeInspection&&!this.inspectionWeight?this.space?.opticalLight:void 0);let f=!1;if(this.puzzle){let y=this.puzzleMapPose;if(y&&this.puzzle.root.visible&&this.puzzleRay){let{width:H,height:j}=this.viewportSize;this.camera.updateMatrixWorld();let O=this.puzzleReactorWeight,{x:A,y:D,weight:W}=y;if(O>0&&this.space){this.reactorCenter??=new this.T.Vector2,this.space.reactorCenter(this.reactorCenter,H,j);let N=this.reactorCenter;A=this.T.MathUtils.lerp(A,N.x,O),D=this.T.MathUtils.lerp(D,N.y,O),W=Math.max(W,O)}let I=this.puzzleRay.set(A/H*2-1,1-D/j*2,.5).unproject(this.camera).sub(this.camera.position);Math.abs(I.z)>1e-5?(I.multiplyScalar((y.base.z-this.camera.position.z)/I.z).add(this.camera.position),this.puzzle.root.position.lerpVectors(y.base,I,W)):this.puzzle.root.position.copy(y.base)}let R=this.renderer.domElement,M=this.viewportSize.width>=850;f=this.frameCubeInspection(i),this.frameRipple(f||v);let u=this.T.MathUtils.smoothstep(this.shot.skyTravel,3.55,4);this.puzzle.pulse(Math.max(this.cubePulse,x*u*(.12-.05*Math.cos(this.elapsed*2.55)))),this.puzzle.tuneJourneySurface(this.journeyField),this.puzzle.lightFromSky(g&&!f&&!v?this.space?.opticalLight:void 0),this.puzzle.animate(i,M,this.reduced,this.atmosphere,this.camera,R.width,R.height,this.journeyField.flow),x>0&&!f&&this.frameEnergyTransfer(this.puzzle.root,i,x);let k=this.particles?.frame(this.puzzle.root,this.shot.skyTravel,this.selectedSkillBranch,this.atmosphere,this.elapsed,this.viewportSize.width,this.viewportSize.height,this.renderer.getPixelRatio(),g&&!f,this.journeyField,Math.max(this.projectPulse,this.cubePulse),i,b,f?0:x)??0,G=String(k);R.dataset.journeyParticles!==G&&(R.dataset.journeyParticles=G)}if(this.renderer.render(this.scene,this.camera),f&&this.inspectionFrame&&this.puzzle){let{position:y,rotation:R,scale:M}=this.inspectionFrame;this.puzzle.root.position.copy(y),this.puzzle.root.quaternion.copy(R),this.puzzle.root.scale.setScalar(M)}this.profiler?.end(),this.projectLabels(),t>0&&this.performance.sample(t)&&(this.renderer.setPixelRatio(this.performance.pixelRatio),this.renderer.shadowMap.enabled=!this.portfolioHero&&this.viewportSize.width>=700&&this.performance.pixelRatio>.75)};frameEnergyTransfer(e,t,i){let s=this.particles,r=this.camera,o=this.energyAnchor,a=this.projected,{width:l,height:c}=this.viewportSize,p=l/c;r.updateMatrixWorld(),e.getWorldPosition(a).project(r),s.source.set((a.x+1)*.5*p,(a.y+1)*.5);let d=this.shot.skyTravel,n=Math.min(3,Math.floor(d)),h=this.T.MathUtils.smoothstep(d,n,n+1);for(let v=n;v<=n+1;v++){let g=v===n?1-h:h,b=0,S=0;if(g>0){if(v===0){let f=Math.min(.33,p*.39),y=this.elapsed*.48,R=Math.cos(y),M=Math.sin(y);o.set((s.source.x+R*f)*c,(1-s.source.y-M*f*.8)*c),b=-M*f*.7,S=R*f*.53}else if(v===1){let f=this.world.plates[this.currentProject];if(l<1e3){let y=this.chapterAnchors[0],R=(this.currentProject+.5)/this.world.plates.length;o.set(y.left+y.width*R,y.bottom-32),S=-.045}else f&&this.world.gallery.visible?(f.group.localToWorld(a.set(-1.35,-1.17*f.surface.scale.y,.18)).project(r),o.set((a.x+1)*l/2,(1-a.y)*c/2),S=-.064,f.light.intensity+=g*i*f.focus*(.66-.29*Math.cos(this.elapsed*2.55))):g=0}else if(v===2)this.space.planetRingAnchor(o,l,c),g*=this.shot.planetVisibility,b=Math.min(.12,p*.18),S=-.085;else if(v===3){let f=this.chapterAnchors[2],y=this.selectedSkillBranch;o.set(f.left+f.width*(ti[y]??ti[0]),f.top+f.height*(ii[y]??ii[0])),g*=this.shot.constellation,S=y<2?-.055:.055}else this.space.reactorCenter(o,l,c),o.y+=Math.min(l,c)*.078,g*=this.shot.beacon,b=-Math.min(.34,p*.48),S=-.095;let x=Math.min(o.x/l,1-o.x/l,o.y/c,1-o.y/c);g*=this.T.MathUtils.smoothstep(x,-.04,.07)}s.route(v,g,o.x/c,1-o.y/c,b,S,t,v===1||v===3)}}inspectCube(e){e&&this.cubeInspection&&e.pieces!==this.cubeInspection.pieces&&!this.reduced&&(this.cubePulse=Math.max(this.cubePulse,.37));let t=!!e!=!!this.cubeInspection;this.cubeInspection=e,t&&this.portfolioHero&&this.refreshRallyArena(),e&&(this.inspectionLook=e),this.reduced&&this.render()}pulsePlanet(e){!this.ready||this.reduced||this.hidden||this.studio||this.cubeInspection||this.inspectionWeight>0||this.rally.active()||this.stages.chapter()!==`about`||this.shot.planetVisibility<.8||(this.space?.pulsePlanet(this.elapsed,e),this.render())}setJourneyField(e$1){if(!e$1||e$1===this.journeyField)return;let t=e$1.burst>0&&e$1.burst!==this.journeyField.burst;if(this.journeyField=e$1,this.renderer&&(this.renderer.domElement.dataset.journeyField=String(e$1.force)),e$1===e&&(this.cubePulse=0),t&&!this.reduced&&this.puzzle?.root.visible&&this.projected&&this.camera){let i=this.projected.copy(this.puzzle.root.position).project(this.camera);this.atmosphere.touch((i.x+1)/2,(i.y+1)/2),this.cubePulse=1}this.reduced&&this.render()}frameCubeInspection(e){let t=this.puzzle,i=this.puzzleFrame,s=this.camera;if(!i||!t.root.visible)return!1;let r=this.cubeInspection;if(!r&&this.inspectionWeight===0)return!1;let o=this.T,a=+!!r;this.inspectionWeight=this.reduced?a:o.MathUtils.damp(this.inspectionWeight,a,r?10:15,e),!r&&this.inspectionWeight<.002&&(this.inspectionWeight=0),t.pose(r?1:i.assembly,i.solve,r?.pieces);let l=this.inspectionWeight;if(!l)return this.inspectionLook=void 0,!1;let c=t.root,{width:p,height:d}=this.viewportSize,n=this.inspectionFrame??={position:new o.Vector3,rotation:new o.Quaternion,scale:1,target:new o.Vector3,orientation:new o.Quaternion,angles:new o.Euler};n.position.copy(c.position),n.rotation.copy(c.quaternion),n.scale=c.scale.x,s.updateMatrixWorld();let h=s.position.distanceTo(c.position);n.target.set(0,p<761?.29:.27,.5).unproject(s).sub(s.position).normalize().multiplyScalar(h).add(s.position),c.position.lerp(n.target,l);let v=Math.min(p*.84,d*.52),g=2*h*Math.tan(o.MathUtils.degToRad(s.fov/2))*v/(d*4.5)*(this.inspectionLook?.zoom??1);return c.scale.setScalar(o.MathUtils.lerp(n.scale,g,l)),n.angles.set(this.inspectionLook?.pitch??.36,this.inspectionLook?.yaw??-.53,0),c.quaternion.slerp(n.orientation.setFromEuler(n.angles),l),!0}projectLabels(){if(!this.labels.length||!this.camera||!this.projected)return;let{width:e,height:t}=this.viewportSize;this.world?.plates.forEach((i,s)=>{let r=this.labels[s];if(!r)return;this.projected.copy(i.label),i.group.localToWorld(this.projected),this.projected.project(this.camera);let o=(this.projected.x+1)*e/2,a=(1-this.projected.y)*t/2,l=this.currentStage===`projects`&&s===this.currentProject&&i.group.visible&&this.projected.z<1&&o>(this.framing===`mobile`?90:e*.47)&&o<e-90&&a>160&&a<t-100;r.style.visibility=l?`visible`:`hidden`,r.style.transform=`translate3d(${o.toFixed(1)}px,${a.toFixed(1)}px,0) translate(-50%,-50%)`})}hitTest(e){if(this.singleExhibit||this.elemental||!this.host||!this.camera||!this.world||!this.raycaster)return-1;let t=this.portfolioHero?void 0:this.host.getBoundingClientRect(),i=(e.clientX-(t?.left??0))/(t?.width??this.viewportSize.width)*2-1,s=(e.clientY-(t?.top??0))/(t?.height??this.viewportSize.height)*2-1;if(this.raycaster.setFromCamera(new this.T.Vector2(i,-s),this.camera),this.currentStage===`projects`&&this.world.gallery.visible){let r=this.world.plates.filter(a=>a.group.visible).flatMap(a=>a.hitTargets),o=this.raycaster.intersectObjects(r,!1)[0];return o?o.object.userData.projectIndex:-1}return!this.puzzle&&this.currentStage===`core`&&this.stages.chapter()===`home`&&this.raycaster.intersectObjects([this.world.coreBody.procedural,this.world.coreRotor.procedural],!0).length?-2:-1}pointerMoved=e=>{if(!this.host)return;if(this.press&&Math.hypot(e.clientX-this.press.x,e.clientY-this.press.y)>8&&(this.press=void 0),!this.portfolioHero&&e.pointerType===`mouse`&&!this.reduced){let i=this.host.getBoundingClientRect();this.pointer.x=(e.clientX-i.left)/i.width*2-1,this.pointer.y=(e.clientY-i.top)/i.height*2-1}let t=this.hitTest(e);t!==-1&&t!==this.hoverTarget&&this.audio.tone(`hover`),this.hoverTarget=t,this.host.style.cursor=t!==-1?`pointer`:``,this.reduced&&this.render()};moveAtmosphere=e=>{let t=this.cubeTap;t&&t.id===e.pointerId&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>8&&(this.cubeTap=void 0);let{width:i,height:s}=this.viewportSize;if(!this.ready||this.hidden||this.reduced||this.studio||!this.finePointer?.matches||e.pointerType!==`mouse`||!i||!s||e.clientX<0||e.clientX>i||e.clientY<0||e.clientY>s||e.target instanceof Element&&e.target.closest(`dialog, [role="dialog"], [popover], app-ping`)){this.leaveAtmosphere();return}this.pointerOnControl=e.target instanceof Element&&!!e.target.closest(`a, button, input, summary, [role="button"]`),this.atmosphere.move(e.clientX/i,1-e.clientY/s,i/s,e.timeStamp)};leaveAtmosphere=()=>{this.atmosphere.leave()};startCubeTap=e=>{this.cubeTap=void 0,e.isPrimary&&e.button===0&&!this.rippleImpact&&this.cubeHit(e)&&(this.cubeTap={id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp,scroll:window.scrollY})};finishCubeTap=e=>{let t=this.cubeTap;if(!t||t.id!==e.pointerId||(this.cubeTap=void 0,e.timeStamp-t.time>380||Math.abs(window.scrollY-t.scroll)>2||Math.hypot(e.clientX-t.x,e.clientY-t.y)>8||this.rippleImpact))return;let i=this.cubeHit(e);i&&(this.rippleImpact={local:i,time:this.elapsed,scroll:t.scroll},n({kind:`cube`,action:`tap`}))};cubeHit(e){let{width:t,height:i}=this.viewportSize,s=this.puzzle;if(!(!this.ready||!s?.root.visible||!this.camera||!this.raycaster||this.reduced||this.hidden||this.studio||this.cubeInspection||this.inspectionWeight>0||this.rally.active()||!t||!i||e.target instanceof Element&&e.target.closest(`a,button,input,select,textarea,summary,label,dialog,[role="dialog"],[popover],app-ping,[role="button"]`))&&!(this.currentStage===`projects`&&this.hitTest(e)>=0))return this.raycaster.setFromCamera(new this.T.Vector2(e.clientX/t*2-1,1-e.clientY/i*2),this.camera),s.hit(this.raycaster)}frameRipple(e){let t=this.rippleImpact;if(!t)return;let i=(this.elapsed-t.time)/.72;if(e||this.reduced||!this.puzzle?.root.visible||i>=1||Math.abs(window.scrollY-t.scroll)>2){this.clearRipple();return}this.camera.updateMatrixWorld();let s=this.puzzle.root.localToWorld(this.projected.copy(t.local)).project(this.camera),r=.008+.32*i*(2-i),o=Math.min(1,i*24)*(1-i)**2;this.ripple.set((s.x+1)/2,(s.y+1)/2,r,o)}clearRipple(){this.cubeTap=void 0,this.rippleImpact=void 0,this.ripple?.set(0,0,0,0)}pointerLeft=()=>{this.pointer.x=this.pointer.y=0,this.hoverTarget=-1,this.press=void 0,this.host&&(this.host.style.cursor=``),this.reduced&&this.render()};pointerDown=e=>{if(e.button!==0||e.isPrimary===!1)return;let t=this.hitTest(e);t!==-1&&(this.press={x:e.clientX,y:e.clientY,id:e.pointerId,time:e.timeStamp,target:t})};pointerPressed=e=>{let t=this.press;if(this.press=void 0,!t||t.id!==e.pointerId||e.timeStamp-t.time>750||Math.hypot(e.clientX-t.x,e.clientY-t.y)>8)return;let i=this.hitTest(e);i===t.target&&(i>=0?(this.audio.tone(`select`),this.zone.run(()=>{i===this.currentProject&&this.portfolioHero&&this.currentStage===`projects`?this.monitorFlight.openCase(this.stages.projects[i],this.stages.projectNavigationState()):this.stages.activateProject(i)})):i===-2&&this.energize())};visibilityChanged=()=>{this.hidden=document.hidden,this.hidden&&(this.clearRipple(),this.atmosphere.reset()),this.audio.visibility(this.hidden),this.updateLoop(),!this.hidden&&(this.reduced||this.singleExhibit||this.studio)&&this.render()};motionChanged=e=>{this.reduced=e.matches,this.reduced&&(this.clearRipple(),this.atmosphere.reset(),this.skipTransition(),this.pulseTween?.progress(1)),this.updateLoop(),this.render()};contextLost=e=>{if(this.tidal.dispose(),!this.contextUnavailable){if(this.contextUnavailable=!0,ae(this.renderer,this.scene),this.graphicsAttempt++,this.ready=!1,this.assets.fail(),!this.portfolioHero||this.restoredOnce||!this.renderer){this.portfolioHero||e.preventDefault(),this.releaseGraphics();return}e.preventDefault(),this.renderer.domElement.style.visibility=`hidden`,this.updateLoop(),this.profiler?.dispose(),this.profiler=void 0,this.rally.setArena(),this.restorationDeadline=window.setTimeout(()=>this.releaseGraphics(),8e3)}};contextRestored=()=>{this.disposed||!this.contextUnavailable||this.restoredOnce||!this.host||(this.restoredOnce=!0,this.releaseGraphics(),this.contextUnavailable=!1,this.initialize(this.host,this.labels))};setExhibitOnScreen(e){e===this.exhibitOnScreen||this.disposed||(this.exhibitOnScreen=e,this.updateLoop())}updateLoop(){this.lastTime=0,this.performance.reset();let e=!this.ready||this.hidden||!this.exhibitOnScreen||!!this.studio;e?(this.atmosphere.reset(),this.cameraTimeline?.pause(),this.pulseTween?.pause(),this.previewTweens.forEach(i=>i.pause()),this.exhibitTween?.pause()):(this.cameraTimeline?.resume(),this.pulseTween?.resume(),this.previewTweens.forEach(i=>i.resume()),this.exhibitTween?.resume());let t=this.portfolioHero&&this.rally.active();this.renderer?.setAnimationLoop(e||this.reduced&&!t||this.singleExhibit?null:this.render)}useSingleExhibit(){this.singleExhibit=!0}usePortfolioHero(){this.portfolioHero=!0}openStudio(e){if(!this.ready||!this.world||!this.scene||!this.renderer)return!1;this.portfolioHero&&this.rally.setArena(),this.closeElemental(),this.requestOperatorModel();let t=this.T,i=new t.Scene;i.background=new t.Color(`#10161e`),i.environment=this.scene.environment;let s=new t.DirectionalLight(`#fff2e9`,3);s.position.set(-2,3,5);let r=new t.DirectionalLight(`#85d7ff`,2.6);r.position.set(2,1,-3);let o=this.world.mascot.root;return o.position.set(0,0,0),o.scale.setScalar(1),o.visible=!0,i.add(o,s,r,new t.HemisphereLight(`#e0efff`,`#42577b`,2)),this.studio={host:e,scene:i,camera:new t.PerspectiveCamera(34,1,.1,30),yaw:-.12,pitch:0,zoom:1},e.appendChild(this.renderer.domElement),this.renderer.domElement.dataset.studio=`active`,this.observer?.observe(e),this.updateLoop(),this.resize(),!0}poseStudio(e,t,i){this.studio&&(Object.assign(this.studio,{yaw:e,pitch:t,zoom:i}),this.render())}closeStudio(){if(!this.studio||!this.world||!this.scene||!this.renderer)return;this.observer?.unobserve(this.studio.host),this.studio=void 0,this.puzzleFrame=void 0,this.puzzleMapPose=void 0,this.scene.add(this.world.mascot.root),this.world.mascot.root.visible=!1,this.host?.appendChild(this.renderer.domElement),delete this.renderer.domElement.dataset.studio,this.closeElemental();let{width:e,height:t}=this.viewportSize;this.renderer.setSize(e,t),this.updateLoop(),this.render()}async openElemental(e,t=!1){if(!this.ready||this.disposed)return!1;this.elementalRequest?.abort();let i=new AbortController;this.elementalRequest=i;try{let s=this.elemental;if(s){if(!this.reduced&&!t&&await this.withdrawElemental(s,i.signal),i.signal.aborted)return!1;this.releaseElemental(),this.pulseCore()}let r=await e.load(i.signal);return i.signal.aborted||this.disposed||!this.ready?(r.dispose(),!1):(t&&r.finishEntrance(),this.elemental=r,this.renderer.domElement.dataset.elementalStage=`ready`,this.render(),!0)}catch{return!1}finally{this.elementalRequest===i&&(this.elementalRequest=void 0)}}withdrawElemental(e,t){return this.zone.runOutsideAngular(()=>new Promise(i=>{let s={value:0},r=()=>{t.removeEventListener(`abort`,o),this.elementalExit=void 0,i()},o=()=>{this.elementalExit?.kill(),e.withdraw(0),r()};this.elementalExit=this.animation.to(s,{value:1,duration:.34,ease:`power2.inOut`,onUpdate:()=>e.withdraw(s.value),onComplete:r}),t.addEventListener(`abort`,o,{once:!0})}))}controlElemental(e){this.elemental&&(e===`reset`?this.elemental.reset():e===`effects`?this.elemental.toggleEffects():this.elemental.rotate(e===`left`?-1:1),this.reduced&&this.render())}closeElemental(){this.elementalRequest?.abort(),this.elementalRequest=void 0,this.releaseElemental()}releaseElemental(){this.elemental?.dispose(),this.elemental=void 0,this.renderer&&delete this.renderer.domElement.dataset.elementalStage,this.reduced&&this.render()}releaseGraphics(){this.graphicsAttempt++,this.restorationDeadline!==void 0&&(window.clearTimeout(this.restorationDeadline),this.restorationDeadline=void 0),this.observer?.disconnect(),this.observer=void 0,this.motion?.removeEventListener(`change`,this.motionChanged),typeof document<`u`&&document.removeEventListener(`visibilitychange`,this.visibilityChanged),this.host?.removeEventListener(`pointermove`,this.pointerMoved),this.host?.removeEventListener(`pointerleave`,this.pointerLeft),this.host?.removeEventListener(`pointerdown`,this.pointerDown),this.host?.removeEventListener(`pointerup`,this.pointerPressed),this.host?.removeEventListener(`pointercancel`,this.pointerLeft),this.clearRipple(),this.atmosphereListeners?.abort(),this.atmosphereListeners=void 0,this.atmosphere.reset(),this.closeStudio(),this.closeElemental(),this.mediaVersion++,this.previews.clear(),this.previewTweens.forEach(i=>i.kill()),this.previewTweens.clear(),this.profiler?.dispose(),this.profiler=void 0,this.renderer?.setAnimationLoop(null),ae(this.renderer,this.scene),this.cameraTimeline?.kill(),this.pulseTween?.kill(),this.exhibitTween?.kill(),this.modelSlots?.dispose(),this.modelSlots=void 0,this.requestedModels.clear(),this.stages.transitioning.set(!1);let e=new Set,t=new Set;this.portfolioHero&&this.rally.setArena(),this.rallyCar?.dispose(),this.rallyCar=void 0,this.tidal.dispose(),this.space?.dispose(),this.space=void 0,this.puzzle?.dispose(),this.particles?.dispose(),this.scene?.traverse(i=>{let s=i;s.geometry&&e.add(s.geometry),s.material&&(Array.isArray(s.material)?s.material:[s.material]).forEach(r=>t.add(r))}),e.forEach(i=>i.dispose()),t.forEach(i=>i.dispose()),this.particles=void 0,this.puzzle=void 0,this.puzzleFrame=void 0,this.puzzleMapPose=void 0,this.world?.dispose(),this.environment?.dispose(),this.renderer?.domElement.removeEventListener(`webglcontextlost`,this.contextLost),this.renderer?.domElement.removeEventListener(`webglcontextrestored`,this.contextRestored),this.renderer?.dispose(),this.renderer?.forceContextLoss(),this.renderer?.domElement.remove(),this.scene?.clear(),this.labels.forEach(i=>{i.style.visibility=`hidden`}),this.renderer=void 0,this.scene=void 0,this.world=void 0,this.exhibits=void 0,this.environment=void 0,this.viewportSize={width:0,height:0}}ngOnDestroy(){this.disposed=!0,this.ready=!1,this.releaseGraphics()}static ɵfac=function(t){return new(t||z)};static ɵprov=Z({token:z,factory:z.ɵfac})};var vi=[`mount`];var gi=[`projectLabel`];var yi=(z,e)=>e.slug;function bi(z,e){if(z&1){let t=Jv();Ua(0,`button`,5,1),jf(`click`,function(){let s=yl(t).$index,r=tI(2);return vl(r.select(s))}),Ua(2,`span`,6),DI(3),Ga(),Ua(4,`strong`),DI(5),Ga(),Ua(6,`small`),DI(7),Ua(8,`span`,7),DI(9,`↗`),Ga()()()}if(z&2){let t=e.$implicit,i=e.$index,s=tI(2);$f(`archive-label--image`,s.previews.state(t.id)===`ready`),Lf(`title`,s.language.t(`experience.project.open`)),xf(`aria-pressed`,s.stages.projectIndex()===i)(`aria-description`,t.name+` · `+s.previewDescription(t.id)),Mm(3),Wf(`0`,i+1,` / `,t.cover),Mm(2),Gf(t.name),Mm(2),Wa(``,s.language.t(`project.details`),` `)}}function xi(z,e){if(z&1&&(Ua(0,`div`,3),qv(1,bi,10,9,`button`,4,yi),Ga()),z&2){let t=tI();xf(`aria-label`,t.language.t(`experience.project`)),Mm(),zv(t.stages.projects)}}var si=class z{exhibitIndex=mR(null);exhibitInstant=mR(!1);portfolioHero=mR(!1);archiveLabels=mR(!0);skillBranch=mR(0);cubeInspection=mR();journeyField=mR();mount=yR.required(`mount`);labels=vR(`projectLabel`);scene=D(ge);assets=D(g);rally=D(D$1);stages=D(K$1);language=D(ap);previews=D(v);constructor(){let e=D(le);sm(()=>{let t=this.mount().nativeElement;if(this.exhibitIndex()!==null&&this.scene.useSingleExhibit(),this.portfolioHero()&&this.scene.usePortfolioHero(),this.scene.initialize(t,this.labels().map(i=>i.nativeElement)),this.exhibitIndex()!==null&&typeof IntersectionObserver<`u`){let i=new IntersectionObserver(([s])=>this.scene.setExhibitOnScreen(s.intersectionRatio>=.5),{threshold:.5});i.observe(t),e.onDestroy(()=>i.disconnect())}}),uo(()=>{this.assets.phase()===`ready`&&this.scene.mode(this.exhibitIndex()===null?this.stages.renderMode():`beauty`)}),uo(()=>{this.assets.phase()===`ready`&&this.portfolioHero()&&this.scene.selectSkillBranch(this.skillBranch())}),uo(()=>{this.portfolioHero()&&this.scene.inspectCube(this.cubeInspection())}),uo(()=>{let t=this.journeyField();this.portfolioHero()&&t&&this.scene.setJourneyField(t)}),uo(()=>{if(this.portfolioHero()&&this.assets.phase()===`ready`){let t=this.rally.active();Jf(()=>this.scene.setRallyMode(t))}}),uo(()=>{if(this.assets.phase()===`ready`){let t=this.exhibitIndex(),i=t===null?this.stages.stage():`projects`,s=t??this.stages.projectIndex(),r=this.exhibitInstant();Jf(()=>{this.scene.stage(i,s,t===null?this.stages.consumeResumeMotion():r)})}})}setChapterPositions(e,t,i,s){this.scene.setChapterPositions(e,t,i,s)}openStudio(e){return this.scene.openStudio(e)}poseStudio(e,t,i){this.scene.poseStudio(e,t,i)}closeStudio(){this.scene.closeStudio()}openElemental(e,t=!1){return this.scene.openElemental(e,t)}closeElemental(){this.scene.closeElemental()}controlElemental(e){this.scene.controlElemental(e)}energize(){this.scene.energize()}pulsePlanet(e){this.scene.pulsePlanet(e)}skipTransition(){this.scene.skipTransition()}select(e){this.stages.activateProject(e)}retryPreview(){this.scene.retryPreview()}previewDescription(e){let t=y(e);return t?t.alt[this.language.activeLanguage()]:this.language.t(`experience.preview.missing`)}static ɵfac=function(t){return new(t||z)};static ɵcmp=nv({type:z,selectors:[[`app-webgl-viewport`]],viewQuery:function(t,i){t&1&&Hf(i.mount,vi,5)(i.labels,gi,5),t&2&&oI(2)},inputs:{exhibitIndex:[1,`exhibitIndex`],exhibitInstant:[1,`exhibitInstant`],portfolioHero:[1,`portfolioHero`],archiveLabels:[1,`archiveLabels`],skillBranch:[1,`skillBranch`],cubeInspection:[1,`cubeInspection`],journeyField:[1,`journeyField`]},features:[_I([ge,ce])],decls:3,vars:1,consts:[[`mount`,``],[`projectLabel`,``],[1,`webgl-mount`],[`role`,`group`,1,`archive-labels`],[`type`,`button`,1,`archive-label`,3,`archive-label--image`,`title`],[`type`,`button`,1,`archive-label`,3,`click`,`title`],[1,`archive-file`],[`aria-hidden`,`true`]],template:function(t,i){t&1&&(Rf(0,`div`,2,0),Bv(2,xi,3,1,`div`,3)),t&2&&(Mm(2),Uv(i.exhibitIndex()===null&&i.archiveLabels()?2:-1))},styles:[`[_nghost-%COMP%]{position:fixed;inset:0;display:block;overflow:hidden;z-index:0}.webgl-mount[_ngcontent-%COMP%]{position:absolute;inset:0;display:block;overflow:hidden}.archive-labels[_ngcontent-%COMP%]{position:absolute;inset:0;pointer-events:none}.archive-label[_ngcontent-%COMP%]{position:absolute;top:0;left:0;visibility:hidden;width:244px;min-height:44px;padding:6px 12px;background:#0b1018f5;border:1px solid rgba(255,255,255,.1294117647);border-radius:4px;text-align:left;color:#edf2f5;cursor:pointer;pointer-events:auto;line-height:1.4}.archive-label[_ngcontent-%COMP%]:hover, .archive-label[_ngcontent-%COMP%]:focus-visible{background:#111d27;outline:2px solid var(--%NS%scene-accent, var(--%NS%accent));outline-offset:3px}.archive-file[_ngcontent-%COMP%]{display:block;font:10px/1.6 Consolas,monospace;color:var(--%NS%scene-accent, var(--%NS%accent))}.archive-label[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:none;font-size:13px;font-weight:500}.archive-label--image[_ngcontent-%COMP%]{min-height:44px}.archive-label--image[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:none}.archive-label[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{display:block;font-size:10px;color:#e1e7eb;margin-top:3px}.archive-label[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{float:right;color:var(--%NS%scene-accent, var(--%NS%accent));font-size:14px}@media(max-width:699px){.archive-labels[_ngcontent-%COMP%]{display:none}}`]})};export{si as t};