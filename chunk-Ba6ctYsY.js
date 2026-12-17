import{D as C,j as Ci}from"./chunk-Bsp-KO1n.js";import{i as _$1,n as N}from"./chunk-BNPJmYzC.js";var M=new C;function g(v,e,a,s,o,t){let n=2*Math.PI*o/4,i=Math.max(t-2*o,0),l=Math.PI/4;M.copy(e),M[s]=0,M.normalize();let r=.5*n/(n+i),h=1-M.angleTo(v)/l;return Math.sign(M[a])===1?h*r:i/(n+i)+r+r*(1-h)}var b=class v extends Ci{constructor(e=1,a=1,s=1,o=2,t=.1){let n=o*2+1;if(t=Math.min(e/2,a/2,s/2,t),super(1,1,1,n,n,n),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:a,depth:s,segments:o,radius:t},n===1)return;let i=this.toNonIndexed();this.index=null,this.attributes.position=i.attributes.position,this.attributes.normal=i.attributes.normal,this.attributes.uv=i.attributes.uv;let l=new C,r=new C,h=new C(e,a,s).divideScalar(2).subScalar(t),f=this.attributes.position.array,p=this.attributes.normal.array,m=this.attributes.uv.array,y=f.length/6,c=new C,x=.5/n;for(let d=0,u=0;d<f.length;d+=3,u+=2)switch(l.fromArray(f,d),r.copy(l),r.x-=Math.sign(r.x)*x,r.y-=Math.sign(r.y)*x,r.z-=Math.sign(r.z)*x,r.normalize(),f[d+0]=h.x*Math.sign(l.x)+r.x*t,f[d+1]=h.y*Math.sign(l.y)+r.y*t,f[d+2]=h.z*Math.sign(l.z)+r.z*t,p[d+0]=r.x,p[d+1]=r.y,p[d+2]=r.z,Math.floor(d/y)){case 0:c.set(1,0,0),m[u+0]=g(c,r,`z`,`y`,t,s),m[u+1]=1-g(c,r,`y`,`z`,t,a);break;case 1:c.set(-1,0,0),m[u+0]=1-g(c,r,`z`,`y`,t,s),m[u+1]=1-g(c,r,`y`,`z`,t,a);break;case 2:c.set(0,1,0),m[u+0]=1-g(c,r,`x`,`z`,t,e),m[u+1]=g(c,r,`z`,`x`,t,s);break;case 3:c.set(0,-1,0),m[u+0]=1-g(c,r,`x`,`z`,t,e),m[u+1]=1-g(c,r,`z`,`x`,t,s);break;case 4:c.set(0,0,1),m[u+0]=1-g(c,r,`x`,`y`,t,e),m[u+1]=1-g(c,r,`y`,`x`,t,a);break;case 5:c.set(0,0,-1),m[u+0]=g(c,r,`x`,`y`,t,e),m[u+1]=1-g(c,r,`y`,`x`,t,a)}}static fromJSON(e){return new v(e.width,e.height,e.depth,e.segments,e.radius)}};function _(v,e,a=new v.Vector4(0,0,0,0)){let s={uStellarTime:{value:0},uStellarQuality:{value:0},uFrontierPulse:{value:0},uJourneyFlux:{value:0},uStellarChapter:{value:0},uStellarPointer:{value:new v.Vector3},uStellarSky:{value:new v.Vector3},uEnergyRipple:{value:a},uStellarViewport:{value:new v.Vector2(1,1)},uStellarStyle:{value:new v.Vector3}},o=new v.MeshStandardMaterial({color:16777215,roughness:.29,metalness:.29,fog:!1});return o.onBeforeCompile=t=>{Object.assign(t.uniforms,s),t.vertexShader=t.vertexShader.replace(`#include <common>`,`
        #include <common>
        attribute vec2 aStellar;
        attribute vec3 aMagneticOffset;
        varying vec2 vStellarPanel;
        varying vec2 vStellarCell;
        varying float vStellarFront;
        varying float vStellarLift;
      `).replace(`#include <begin_vertex>`,`
        #include <begin_vertex>
        transformed += aMagneticOffset;
        vStellarPanel = position.xy / ${e.toFixed(3)};
        vStellarCell = aStellar;
        vStellarFront = max(normal.z, 0.0);
        vStellarLift = min(1.0, abs(aMagneticOffset.z) * 13.0);
      `),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`
        #include <common>
        uniform float uStellarTime;
        uniform float uStellarQuality;
        uniform float uFrontierPulse;
        uniform float uJourneyFlux;
        uniform float uStellarChapter;
        uniform vec3 uStellarPointer;
        uniform vec3 uStellarSky;
        uniform vec4 uEnergyRipple;
        uniform vec2 uStellarViewport;
        uniform vec3 uStellarStyle;
        varying vec2 vStellarPanel;
        varying vec2 vStellarCell;
        varying float vStellarFront;
        varying float vStellarLift;

        float stellarHash(vec2 p) {
          vec3 q = fract(vec3(p.xyx) * 0.1031);
          q += dot(q, q.yzx + 33.33);
          return fract((q.x + q.y) * q.z);
        }

        float stellarNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(stellarHash(i), stellarHash(i + vec2(1, 0)), f.x),
            mix(stellarHash(i + vec2(0, 1)), stellarHash(i + 1.0), f.x),
            f.y
          );
        }
      `).replace(`#include <color_fragment>`,`
        #include <color_fragment>

        vec2 panel = vStellarPanel;
        float phase = vStellarCell.x;
        float charge = vStellarCell.y;

        float face = smoothstep(0.24, 0.94, vStellarFront);
        float edge = max(abs(panel.x), abs(panel.y));
        float inlay = 1.0 - smoothstep(0.422, 0.475, edge);
        float trace =
          smoothstep(0.445, 0.461, edge) *
          (1.0 - smoothstep(0.471, 0.486, edge));

        float homeEnergy = 1.0 - smoothstep(0.0, 0.52, uStellarChapter);
        vec2 cursor = gl_FragCoord.xy / uStellarViewport - uStellarPointer.xy;
        cursor.x *= uStellarViewport.x / uStellarViewport.y;
        float cursorGlow = uStellarPointer.z *
          (1.0 - smoothstep(0.012, 0.15, length(cursor)));

        // A dark dielectric surface transmits the underlying face color.
        vec3 color = diffuseColor.rgb;

        float time = uStellarTime * 0.72 + phase * 18.0;

        vec2 flow = vec2(
          panel.x + panel.y * (phase - 0.5),
          panel.y - panel.x * 0.36
        );

        // A small local swirl follows the cursor without changing sticker colors
        // or adding another noise sample to the desktop shader.
        flow += vec2(-cursor.y, cursor.x) * (homeEnergy * cursorGlow * 0.38);
        if (uStellarStyle.x + uStellarStyle.y > 0.0) {
          float mode = uStellarStyle.x;
          float warp = uStellarStyle.y + mode * 0.16;
          flow += vec2(sin(flow.y * (8.0 + mode * 3.0) + time * .27),
            cos(flow.x * 11.0 - time * .32)) * warp * .15;
          flow *= 1.0 + mode * .25;
        }

        float drift = stellarNoise(
          flow * 3.7 +
          vec2(phase * 12.4, -time * 0.15)
        );

        float grain = drift;

        if (uStellarQuality > 0.5 && charge > 0.54) {
          grain = stellarNoise(
            flow * 11.8 +
            vec2(2.1 * drift + time * 0.13, -drift * 3.1)
          );
        }

        float density = smoothstep(
          0.25,
          0.84,
          drift * 0.68 + grain * 0.32
        );

        float faceExposure = 0.14 + 0.18 * density;
        if (abs(uStellarStyle.z - 3.0) < .1) faceExposure *= .59;

        vec3 graphite = vec3(.018, .023, .030);
        diffuseColor.rgb = mix(graphite, graphite * .62 + color * faceExposure, face * inlay);
      `).replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>

        roughnessFactor *=
          mix(0.57, 1.34, charge) +
          0.34 * (1.0 - inlay) +
          density * 0.22;
      `).replace(`#include <lights_fragment_end>`,`
        #include <lights_fragment_end>
        // Keep a grazing softbox reflection from clipping the underlying pigment.
        reflectedLight.directSpecular /= 1.0 + 2.4 * reflectedLight.directSpecular;
        reflectedLight.indirectSpecular /= 1.0 + 2.4 * reflectedLight.indirectSpecular;
      `).replace(`#include <emissivemap_fragment>`,`
        #include <emissivemap_fragment>

        float filament = drift * 0.70 + grain * 0.30;

        float veinDistance = abs(
          filament - (0.56 + 0.09 * (phase - 0.5))
        );

        float aa = clamp(fwidth(filament), 0.006, 0.052);

        float plume =
          smoothstep(0.34, 0.79, grain) *
          (0.36 + 0.64 * density);

        float vein =
          (1.0 - smoothstep(0.006, 0.037 + aa, veinDistance)) *
          plume;

        float halo =
          (1.0 - smoothstep(0.019, 0.14, veinDistance)) *
          plume;

        float flare = smoothstep(
          0.62,
          0.94,
          filament
        ) * density;

        float wake = cursorGlow + vStellarLift * 0.38;

        vec3 hot = mix(
          color,
          vec3(1.0, 0.74, 0.45),
          0.48 + vein * 0.19
        );
        if (uStellarStyle.x > .5) {
          vec3 tint = mix(vec3(.72,.54,1.0), vec3(.43,1.0,.89), step(1.5,uStellarStyle.x));
          hot = mix(hot, tint, .53);
        }
        float viewEdge = 1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0);
        if (uStellarStyle.z > 3.5) {
          // Thin-film highlight on the inlay, using the existing material pass.
          vec3 film = .62 + .38 * cos(6.28318 * (viewEdge * .82 + vec3(.08,.38,.68)));
          hot += film * (0.21 + viewEdge * .28);
        }

        float plasma =
          (0.12 + density * 0.38 + halo * 0.40) *
          charge +
          (vein * 0.70 + flare * 1.02 + wake * (0.56 + homeEnergy * 0.18)) *
          charge * charge;

        float wave = uFrontierPulse * (0.5 + 0.5 * sin(edge * 17.0 - (1.0 - uFrontierPulse) * 11.0));
        plasma += wave * (0.04 + 0.12 * halo);
        // Tighter inlay contrast makes the filament read beneath the reflective surface.
        plasma += uJourneyFlux * (vein * .21 + halo * .06 + cursorGlow * .24) * charge;
        if (uEnergyRipple.w > 0.0) {
          vec2 impact = gl_FragCoord.xy / uStellarViewport - uEnergyRipple.xy;
          impact.x *= uStellarViewport.x / uStellarViewport.y;
          float distance = length(impact);
          float front = 1.0 - smoothstep(.006, .035, abs(distance - uEnergyRipple.z));
          float contact = (1.0 - smoothstep(.015, .085, distance)) *
            (1.0 - smoothstep(.035, .18, uEnergyRipple.z));
          plasma += (.24 * front + .42 * contact) * uEnergyRipple.w * (.57 + .43 * density);
        }

        // Use the same opaque pass for a grazing reflection over the plasma.
        float glass = viewEdge * viewEdge * viewEdge;
        vec3 strip = reflect(-normalize(vViewPosition), normal);
        float softbox = 1.0 - smoothstep(.015, .10, abs(strip.y + .26 * strip.x - .46));
        vec3 reflection = vec3(.26, .38, .48) * glass + vec3(.38,.31,.25) * softbox * (.22 + viewEdge);
        vec2 incident = uStellarSky.xy - gl_FragCoord.xy / uStellarViewport;
        incident.x *= uStellarViewport.x / uStellarViewport.y;
        float skyRim = pow(max(0.0, dot(normal, normalize(vec3(incident, .11)))), 3.0) * viewEdge;
        float opposingRim = pow(max(0.0, dot(normal, normalize(vec3(-incident, .06)))), 3.0) * viewEdge;
        float glint = pow(max(0., dot(strip, normalize(vec3(incident, .28)))), 19.);
        float convection = .91 + .09 * sin(uStellarTime * 1.75 + strip.y * 5.);
        reflection += (vec3(.71,.294,.061) * (skyRim + glint * .58) * convection
          + vec3(.072,.19,.39) * opposingRim) * uStellarSky.z;
        totalEmissiveRadiance += reflection * (inlay * .21 + trace * .54) * face;
        totalEmissiveRadiance +=
          face * .91 * (
            inlay * (
              color * (plasma * .77 + 0.075) * (1.0 - .30 * glass) +
              hot * vein * charge * charge *
              (0.16 + density * 0.43)
            ) +
            trace * color * (
              0.025 +
              density * charge * 0.072 +
              wake * 0.26
            )
          );
      `)},{material:o,uniforms:s}}var R=class{offsets;velocity;projected;view;panelView;clip;center;axis;moving=!1;projectionDirty=!0;constructor(e,a){this.offsets=new e.InstancedBufferAttribute(new Float32Array(a*3),3),this.offsets.setUsage(e.DynamicDrawUsage),this.velocity=new Float64Array(a*3),this.projected=new Float64Array(a*7),this.view=new e.Matrix4,this.panelView=new e.Matrix4,this.clip=new e.Matrix4,this.center=new e.Vector3,this.axis=new e.Vector3}invalidate(){this.projectionDirty=!0}reset(){this.moving&&(this.offsets.array.fill(0),this.velocity.fill(0),this.offsets.needsUpdate=!0,this.moving=!1)}advance(e,a,s,o,t,n,i,l){if(e<=0||!this.moving&&l<8e-5)return;l>=8e-5&&this.projectionDirty&&this.project(a,s,o,t);let r=Math.exp(-25*e),h=n*t,f=this.offsets.array,p=!1,m=!1;for(let y=0;y<o.length;y++){let c=y*7,x=this.projected[c]-h,d=this.projected[c+1]-i,u=Math.hypot(x,d),H=Math.max(0,1-u/.185),j=l*H*H*this.projected[c+6],Q=1/Math.max(u,.035);for(let w=0;w<3;w++){let A=w*2+c+2,V=w===2?j*.088:(x*this.projected[A]+d*this.projected[A+1])*Q*j*.052,S=y*3+w,C=f[S]-V,k=this.velocity[S]+25*C,D=V+(C+k*e)*r,U=(this.velocity[S]-25*k*e)*r,F=Math.abs(V)<8e-5&&Math.abs(D)<8e-5&&Math.abs(U)<.002,W=f[S];f[S]=F?0:D,this.velocity[S]=F?0:U,p||=!F,m||=f[S]!==W}}this.moving=p,m&&(this.offsets.needsUpdate=!0)}project(e,a,s,o){a.updateWorldMatrix(!0,!1),this.view.multiplyMatrices(e.matrixWorldInverse,a.matrixWorld);for(let t=0;t<s.length;t++){let n=t*7,i=this.panelView.multiplyMatrices(this.view,s[t]).elements,l=-(i[8]*i[12]+i[9]*i[13]+i[10]*i[14])/(Math.hypot(i[8],i[9],i[10])*Math.hypot(i[12],i[13],i[14]));if(this.projected[n+6]=Math.min(1,Math.max(0,(l-.08)/.28)),this.projected[n+6]!==0){this.clip.multiplyMatrices(e.projectionMatrix,this.panelView),this.center.set(0,0,0).applyMatrix4(this.clip),this.projected[n]=(this.center.x+1)*.5*o,this.projected[n+1]=(this.center.y+1)*.5;for(let r=0;r<2;r++){this.axis.set(r===0?1:0,r===1?1:0,0).applyMatrix4(this.clip);let h=(this.axis.x-this.center.x)*o,f=this.axis.y-this.center.y,p=Math.max(1e-5,Math.hypot(h,f));this.projected[n+2+r*2]=h/p,this.projected[n+3+r*2]=f/p}}}this.projectionDirty=!1}};var z=.962;var T=.856;var G=.056;var O=z/2+.009;var B=[{roughness:.29,metalness:.29,flux:1},{roughness:.17,metalness:.18,flux:1},{roughness:.42,metalness:.76,flux:.62},{roughness:.21,metalness:.29,flux:.49},{roughness:.25,metalness:.65,flux:.84}];var J=[[0,1,3328994],[0,-1,9001447],[1,1,16758335],[1,-1,15821357],[2,1,16338720],[2,-1,14102338]];var q=class{root;bodies;faces;stellar;magnetism;tileMounts=[];panelPoses=[];position;rotation;pivot;matrix;axes;basis;transforms;scale;previousAssembly=-1;previousSolve=-1;field=0;plasmaTime=0;constructor(e,a){this.root=new e.Group,this.root.name=`journey-puzzle`,this.root.visible=!1,this.position=new e.Vector3,this.rotation=new e.Quaternion,this.pivot=new e.Quaternion,this.matrix=new e.Matrix4,this.axes=[new e.Vector3(1,0,0),new e.Vector3(0,1,0),new e.Vector3(0,0,1)],this.basis=this.axes.map(()=>new e.Vector3),this.scale=new e.Vector3(1,1,1);let{pieces:s}=N(0);this.transforms=s.map(()=>new e.Matrix4),this.bodies=new e.InstancedMesh(new b(z,z,z,1,.044),new e.MeshStandardMaterial({color:2238514,roughness:.38,metalness:.68,fog:!1}),s.length),this.bodies.boundingSphere=new e.Sphere(new e.Vector3,4);let o=new b(T,T,G,1,.021),{material:t,uniforms:n}=_(e,T,a);this.stellar=n,this.faces=new e.InstancedMesh(o,t,54),this.magnetism=new R(e,this.faces.count);let i=[],l=new e.Vector3,r=this.axes[2];s.forEach(({home:h},f)=>{for(let[p,m,y]of J){if(h[p]!==m)continue;l.copy(this.axes[p]).multiplyScalar(m),this.rotation.setFromUnitVectors(r,l);let c=new e.Matrix4().compose(l.multiplyScalar(O),this.rotation,this.scale);this.faces.setColorAt(this.tileMounts.length,new e.Color(y));let x=(f*29+p*17+m*7+101)%97/97,u=h[(p+1)%3]===0&&h[(p+2)%3]===0?1:x>.67?.88:x>.32?.58:.28;i.push(x,u),this.tileMounts.push({piece:f,matrix:c}),this.panelPoses.push(new e.Matrix4)}}),o.setAttribute(`aStellar`,new e.InstancedBufferAttribute(new Float32Array(i),2)),o.setAttribute(`aMagneticOffset`,this.magnetism.offsets),this.bodies.instanceMatrix.setUsage(e.DynamicDrawUsage),this.faces.instanceMatrix.setUsage(e.DynamicDrawUsage),this.bodies.frustumCulled=this.faces.frustumCulled=!1,this.root.add(this.bodies,this.faces),this.pose(1,0)}setChapter(e,a){this.stellar.uStellarChapter.value=e,this.field=a,this.magnetism.invalidate()}pulse(e){this.stellar.uFrontierPulse.value=e}lightFromSky(e){this.stellar.uStellarSky.value.set(e?.x??0,e?.y??0,e?.w??0)}tuneJourneySurface(e){let a=B[e.finish]??B[0];this.stellar.uJourneyFlux.value=.34*(.48+e.energy)*a.flux,this.stellar.uStellarStyle.value.set(e.pattern,e.warp,e.finish);let s=this.faces.material;s.roughness=Math.max(.06,Math.min(.9,a.roughness+e.roughness)),s.metalness=Math.max(0,Math.min(1,a.metalness+e.metalness))}animate(e,a,s,o,t,n,i,l=1){s||(this.plasmaTime+=e*l),this.stellar.uStellarTime.value=s?0:this.plasmaTime;let r=s?0:Math.min(1,Math.hypot(o.velocityX,o.velocityY))*o.presence;this.stellar.uStellarQuality.value=a?1:0;let h=Math.max(0,Math.min(1,this.stellar.uStellarChapter.value/.52)),f=1-h*h*(3-2*h),p=s?0:o.presence*(f*(a?.16:0)+this.stellar.uJourneyFlux.value*.27),m=Math.min(1,r+p)*(a?1:.48)*(.2+this.field*.8);if(this.stellar.uStellarPointer.value.set(o.x,o.y,m),this.stellar.uStellarViewport.value.set(Math.max(1,n),Math.max(1,i)),s||!this.root.visible){this.magnetism.reset();return}let y=Math.max(0,(Math.sqrt(r)-.11)/.89),c=a?y*this.field:0;f>0&&c>=8e-5&&e>0&&(t.updateMatrixWorld(),this.magnetism.invalidate()),this.magnetism.advance(e,t,this.root,this.panelPoses,n/Math.max(1,i),o.x,o.y,c)}inspectionPieces;pose(e,a,s){if(e===this.previousAssembly&&a===this.previousSolve&&s===this.inspectionPieces)return;this.previousAssembly=e,this.previousSolve=a,this.inspectionPieces=s;let{pieces:o,turn:t,angle:n}=s?{pieces:s,turn:void 0,angle:0}:N(a);t&&n&&this.pivot.setFromAxisAngle(this.axes[t.axis],n);let i=_$1(1.18,1,e);o.forEach(({cell:l,basis:r},h)=>{let[f,p,m]=l;this.basis.forEach((c,x)=>c.fromArray(r[x])),this.rotation.setFromRotationMatrix(this.matrix.makeBasis(this.basis[0],this.basis[1],this.basis[2])),this.position.set(f*i,p*i,m*i),t&&n&&l[t.axis]===t.layer&&(this.position.applyQuaternion(this.pivot),this.rotation.premultiply(this.pivot));let y=this.transforms[h].compose(this.position,this.rotation,this.scale);this.bodies.setMatrixAt(h,y)}),this.tileMounts.forEach(({piece:l,matrix:r},h)=>{let f=this.panelPoses[h].multiplyMatrices(this.transforms[l],r);this.faces.setMatrixAt(h,f)}),this.magnetism.invalidate(),this.bodies.instanceMatrix.needsUpdate=!0,this.faces.instanceMatrix.needsUpdate=!0}screenBounds(e,a,s){let o=1/0,t=-1/0,n=1/0,i=-1/0,l=O+G/2;this.root.updateWorldMatrix(!0,!1);for(let r of this.transforms)for(let h of[-l,l])for(let f of[-l,l])for(let p of[-l,l]){let m=this.position.set(h,f,p).applyMatrix4(r).applyMatrix4(this.root.matrixWorld).project(e),y=(m.x+1)*a/2,c=(1-m.y)*s/2;o=Math.min(o,y),t=Math.max(t,y),n=Math.min(n,c),i=Math.max(i,c)}return{left:o,right:t,top:n,bottom:i}}hit(e){this.root.updateWorldMatrix(!0,!0);let a=e.intersectObject(this.bodies,!1)[0];return a&&this.root.worldToLocal(a.point)}dispose(){this.root.removeFromParent();for(let e of[this.bodies,this.faces])e.dispose(),e.geometry.dispose(),e.material.dispose()}};function ae(v,e,a){let s=v?.properties;if(!s)return;let o,t=n=>{if(o||!s.has(n))return;let l=s.get(n).uniforms?.dfgLUT?.value;l?.isTexture&&l.name===`DFG_LUT`&&s.has(l)&&(o=l)};if(e?.traverse(n=>{if(o)return;let i=n.material;Array.isArray(i)?i.forEach(t):i&&t(i)}),!o&&a)for(let n of a)t(n);o?.dispose()}export{q as n,ae as t};