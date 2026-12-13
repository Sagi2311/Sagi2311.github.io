import{D as C,j as Ci}from"./chunk-Bsp-KO1n.js";import{i as _$1,n as N}from"./chunk-BNPJmYzC.js";var w=new C;function g(x,e,s,o,r,t){let n=2*Math.PI*r/4,i=Math.max(t-2*r,0),l=Math.PI/4;w.copy(e),w[o]=0,w.normalize();let a=.5*n/(n+i),h=1-w.angleTo(x)/l;return Math.sign(w[s])===1?h*a:i/(n+i)+a+a*(1-h)}var S=class x extends Ci{constructor(e=1,s=1,o=1,r=2,t=.1){let n=r*2+1;if(t=Math.min(e/2,s/2,o/2,t),super(1,1,1,n,n,n),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:s,depth:o,segments:r,radius:t},n===1)return;let i=this.toNonIndexed();this.index=null,this.attributes.position=i.attributes.position,this.attributes.normal=i.attributes.normal,this.attributes.uv=i.attributes.uv;let l=new C,a=new C,h=new C(e,s,o).divideScalar(2).subScalar(t),f=this.attributes.position.array,p=this.attributes.normal.array,m=this.attributes.uv.array,y=f.length/6,c=new C,d=.5/n;for(let v=0,u=0;v<f.length;v+=3,u+=2)switch(l.fromArray(f,v),a.copy(l),a.x-=Math.sign(a.x)*d,a.y-=Math.sign(a.y)*d,a.z-=Math.sign(a.z)*d,a.normalize(),f[v+0]=h.x*Math.sign(l.x)+a.x*t,f[v+1]=h.y*Math.sign(l.y)+a.y*t,f[v+2]=h.z*Math.sign(l.z)+a.z*t,p[v+0]=a.x,p[v+1]=a.y,p[v+2]=a.z,Math.floor(v/y)){case 0:c.set(1,0,0),m[u+0]=g(c,a,`z`,`y`,t,o),m[u+1]=1-g(c,a,`y`,`z`,t,s);break;case 1:c.set(-1,0,0),m[u+0]=1-g(c,a,`z`,`y`,t,o),m[u+1]=1-g(c,a,`y`,`z`,t,s);break;case 2:c.set(0,1,0),m[u+0]=1-g(c,a,`x`,`z`,t,e),m[u+1]=g(c,a,`z`,`x`,t,o);break;case 3:c.set(0,-1,0),m[u+0]=1-g(c,a,`x`,`z`,t,e),m[u+1]=1-g(c,a,`z`,`x`,t,o);break;case 4:c.set(0,0,1),m[u+0]=1-g(c,a,`x`,`y`,t,e),m[u+1]=1-g(c,a,`y`,`x`,t,s);break;case 5:c.set(0,0,-1),m[u+0]=g(c,a,`x`,`y`,t,e),m[u+1]=1-g(c,a,`y`,`x`,t,s)}}static fromJSON(e){return new x(e.width,e.height,e.depth,e.segments,e.radius)}};function G(x,e,s=new x.Vector4(0,0,0,0)){let o={uStellarTime:{value:0},uStellarQuality:{value:0},uFrontierPulse:{value:0},uJourneyFlux:{value:0},uStellarChapter:{value:0},uStellarPointer:{value:new x.Vector3},uEnergyRipple:{value:s},uStellarViewport:{value:new x.Vector2(1,1)},uStellarStyle:{value:new x.Vector3}},r=new x.MeshStandardMaterial({color:16777215,roughness:.29,metalness:.29,fog:!1});return r.onBeforeCompile=t=>{Object.assign(t.uniforms,o),t.vertexShader=t.vertexShader.replace(`#include <common>`,`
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

        float close = smoothstep(3.15, 4.0, uStellarChapter);
        float homeEnergy = 1.0 - smoothstep(0.0, 0.52, uStellarChapter);
        // Compensate for the smaller orbital exhibits before Contact.
        float orbital = smoothstep(0.52, 1.0, uStellarChapter) *
          (1.0 - smoothstep(3.02, 3.76, uStellarChapter));
        vec2 cursor = gl_FragCoord.xy / uStellarViewport - uStellarPointer.xy;
        cursor.x *= uStellarViewport.x / uStellarViewport.y;
        float cursorGlow = uStellarPointer.z *
          (1.0 - smoothstep(0.012, 0.15, length(cursor)));

        // A dark dielectric surface transmits the underlying face color.
        vec3 color = diffuseColor.rgb;
        float finalCharge = mix(charge, 0.63 + 0.07 * charge, close);
        float lit = mix(0.91, 0.83, close) + orbital * 0.10;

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
        faceExposure += orbital * (0.024 + density * 0.024);
        if (abs(uStellarStyle.z - 3.0) < .1) faceExposure *= .59;

        vec3 graphite = vec3(.018, .023, .030);
        diffuseColor.rgb = mix(graphite, graphite * .62 + color * faceExposure, face * inlay);
      `).replace(`#include <roughnessmap_fragment>`,`
        #include <roughnessmap_fragment>

        roughnessFactor *=
          mix(0.57, 1.34, charge) +
          0.34 * (1.0 - inlay) +
          density * (0.22 - orbital * 0.09);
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
          finalCharge +
          (vein * (0.70 + orbital * 0.12) + flare * 1.02 + wake * (0.56 + homeEnergy * 0.18)) *
          finalCharge * finalCharge;

        float wave = uFrontierPulse * (0.5 + 0.5 * sin(edge * 17.0 - (1.0 - uFrontierPulse) * 11.0));
        plasma += wave * (0.04 + 0.12 * halo);
        // Tighter inlay contrast makes the filament read beneath the reflective surface.
        plasma += uJourneyFlux * (vein * .21 + halo * .06 + cursorGlow * .24) * finalCharge;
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
        totalEmissiveRadiance += reflection * (inlay * .21 + trace * .54) * face;
        totalEmissiveRadiance +=
          face * lit * mix(1.0, 0.84, close) * (
            inlay * (
              color * (plasma * .77 + 0.075 + close * 0.075) * (1.0 - .30 * glass) +
              hot * vein * finalCharge * finalCharge *
              (0.16 + density * 0.43)
            ) +
            trace * color * (
              0.025 +
              density * finalCharge * 0.072 +
              wake * 0.26
            )
          );
      `)},{material:r,uniforms:o}}var R=class{offsets;velocity;projected;view;panelView;clip;center;axis;moving=!1;projectionDirty=!0;constructor(e,s){this.offsets=new e.InstancedBufferAttribute(new Float32Array(s*3),3),this.offsets.setUsage(e.DynamicDrawUsage),this.velocity=new Float64Array(s*3),this.projected=new Float64Array(s*7),this.view=new e.Matrix4,this.panelView=new e.Matrix4,this.clip=new e.Matrix4,this.center=new e.Vector3,this.axis=new e.Vector3}invalidate(){this.projectionDirty=!0}reset(){this.moving&&(this.offsets.array.fill(0),this.velocity.fill(0),this.offsets.needsUpdate=!0,this.moving=!1)}advance(e,s,o,r,t,n,i,l){if(e<=0||!this.moving&&l<8e-5)return;l>=8e-5&&this.projectionDirty&&this.project(s,o,r,t);let a=Math.exp(-25*e),h=n*t,f=this.offsets.array,p=!1,m=!1;for(let y=0;y<r.length;y++){let c=y*7,d=this.projected[c]-h,v=this.projected[c+1]-i,u=Math.hypot(d,v),z=Math.max(0,1-u/.185),j=l*z*z*this.projected[c+6],Q=1/Math.max(u,.035);for(let E=0;E<3;E++){let A=E*2+c+2,C=E===2?j*.088:(d*this.projected[A]+v*this.projected[A+1])*Q*j*.052,M=y*3+E,F=f[M]-C,D=this.velocity[M]+25*F,U=C+(F+D*e)*a,I=(this.velocity[M]-25*D*e)*a,V=Math.abs(C)<8e-5&&Math.abs(U)<8e-5&&Math.abs(I)<.002,W=f[M];f[M]=V?0:U,this.velocity[M]=V?0:I,p||=!V,m||=f[M]!==W}}this.moving=p,m&&(this.offsets.needsUpdate=!0)}project(e,s,o,r){s.updateWorldMatrix(!0,!1),this.view.multiplyMatrices(e.matrixWorldInverse,s.matrixWorld);for(let t=0;t<o.length;t++){let n=t*7,i=this.panelView.multiplyMatrices(this.view,o[t]).elements,l=-(i[8]*i[12]+i[9]*i[13]+i[10]*i[14])/(Math.hypot(i[8],i[9],i[10])*Math.hypot(i[12],i[13],i[14]));if(this.projected[n+6]=Math.min(1,Math.max(0,(l-.08)/.28)),this.projected[n+6]!==0){this.clip.multiplyMatrices(e.projectionMatrix,this.panelView),this.center.set(0,0,0).applyMatrix4(this.clip),this.projected[n]=(this.center.x+1)*.5*r,this.projected[n+1]=(this.center.y+1)*.5;for(let a=0;a<2;a++){this.axis.set(a===0?1:0,a===1?1:0,0).applyMatrix4(this.clip);let h=(this.axis.x-this.center.x)*r,f=this.axis.y-this.center.y,p=Math.max(1e-5,Math.hypot(h,f));this.projected[n+2+a*2]=h/p,this.projected[n+3+a*2]=f/p}}}this.projectionDirty=!1}};var H=.962;var T=.856;var O=.056;var _=H/2+.009;var B=[{roughness:.29,metalness:.29,flux:1},{roughness:.17,metalness:.18,flux:1},{roughness:.42,metalness:.76,flux:.62},{roughness:.21,metalness:.29,flux:.49},{roughness:.25,metalness:.65,flux:.84}];var J=[[0,1,3328994],[0,-1,9001447],[1,1,16758335],[1,-1,15821357],[2,1,16338720],[2,-1,14102338]];var q=class{root;bodies;faces;stellar;magnetism;tileMounts=[];panelPoses=[];position;rotation;pivot;matrix;axes;basis;transforms;scale;previousAssembly=-1;previousSolve=-1;field=0;plasmaTime=0;constructor(e,s){this.root=new e.Group,this.root.name=`journey-puzzle`,this.root.visible=!1,this.position=new e.Vector3,this.rotation=new e.Quaternion,this.pivot=new e.Quaternion,this.matrix=new e.Matrix4,this.axes=[new e.Vector3(1,0,0),new e.Vector3(0,1,0),new e.Vector3(0,0,1)],this.basis=this.axes.map(()=>new e.Vector3),this.scale=new e.Vector3(1,1,1);let{pieces:o}=N(0);this.transforms=o.map(()=>new e.Matrix4),this.bodies=new e.InstancedMesh(new S(H,H,H,1,.044),new e.MeshStandardMaterial({color:2238514,roughness:.38,metalness:.68,fog:!1}),o.length),this.bodies.boundingSphere=new e.Sphere(new e.Vector3,4);let r=new S(T,T,O,1,.021),{material:t,uniforms:n}=G(e,T,s);this.stellar=n,this.faces=new e.InstancedMesh(r,t,54),this.magnetism=new R(e,this.faces.count);let i=[],l=new e.Vector3,a=this.axes[2];o.forEach(({home:h},f)=>{for(let[p,m,y]of J){if(h[p]!==m)continue;l.copy(this.axes[p]).multiplyScalar(m),this.rotation.setFromUnitVectors(a,l);let c=new e.Matrix4().compose(l.multiplyScalar(_),this.rotation,this.scale);this.faces.setColorAt(this.tileMounts.length,new e.Color(y));let d=(f*29+p*17+m*7+101)%97/97,u=h[(p+1)%3]===0&&h[(p+2)%3]===0?1:d>.67?.88:d>.32?.58:.28;i.push(d,u),this.tileMounts.push({piece:f,matrix:c}),this.panelPoses.push(new e.Matrix4)}}),r.setAttribute(`aStellar`,new e.InstancedBufferAttribute(new Float32Array(i),2)),r.setAttribute(`aMagneticOffset`,this.magnetism.offsets),this.bodies.instanceMatrix.setUsage(e.DynamicDrawUsage),this.faces.instanceMatrix.setUsage(e.DynamicDrawUsage),this.bodies.frustumCulled=this.faces.frustumCulled=!1,this.root.add(this.bodies,this.faces),this.pose(1,0)}setChapter(e,s){this.stellar.uStellarChapter.value=e,this.field=s,this.magnetism.invalidate()}pulse(e){this.stellar.uFrontierPulse.value=e}tuneJourneySurface(e,s){let o=Math.max(0,Math.min(4,e)),r=B[s.finish]??B[0];this.stellar.uJourneyFlux.value=(.34+o*.12)*(.48+s.energy)*r.flux,this.stellar.uStellarStyle.value.set(s.pattern,s.warp,s.finish);let t=this.faces.material;t.roughness=Math.max(.06,Math.min(.9,r.roughness-Math.min(o,3)*.016+s.roughness)),t.metalness=Math.max(0,Math.min(1,r.metalness+s.metalness))}animate(e,s,o,r,t,n,i,l=1){o||(this.plasmaTime+=e*l*(s?1:.55)),this.stellar.uStellarTime.value=o?0:this.plasmaTime;let a=o?0:Math.min(1,Math.hypot(r.velocityX,r.velocityY))*r.presence;this.stellar.uStellarQuality.value=s?1:0;let h=Math.max(0,Math.min(1,this.stellar.uStellarChapter.value/.52)),f=1-h*h*(3-2*h),p=o?0:r.presence*(f*(s?.16:0)+this.stellar.uJourneyFlux.value*.27),m=Math.min(1,a+p)*(s?1:.48)*(.2+this.field*.8);if(this.stellar.uStellarPointer.value.set(r.x,r.y,m),this.stellar.uStellarViewport.value.set(Math.max(1,n),Math.max(1,i)),o||!this.root.visible){this.magnetism.reset();return}let y=Math.max(0,(Math.sqrt(a)-.11)/.89),c=s?y*this.field:0;f>0&&c>=8e-5&&e>0&&(t.updateMatrixWorld(),this.magnetism.invalidate()),this.magnetism.advance(e,t,this.root,this.panelPoses,n/Math.max(1,i),r.x,r.y,c)}inspectionPieces;pose(e,s,o){if(e===this.previousAssembly&&s===this.previousSolve&&o===this.inspectionPieces)return;this.previousAssembly=e,this.previousSolve=s,this.inspectionPieces=o;let{pieces:r,turn:t,angle:n}=o?{pieces:o,turn:void 0,angle:0}:N(s);t&&n&&this.pivot.setFromAxisAngle(this.axes[t.axis],n);let i=_$1(1.18,1,e);r.forEach(({cell:l,basis:a},h)=>{let[f,p,m]=l;this.basis.forEach((c,d)=>c.fromArray(a[d])),this.rotation.setFromRotationMatrix(this.matrix.makeBasis(this.basis[0],this.basis[1],this.basis[2])),this.position.set(f*i,p*i,m*i),t&&n&&l[t.axis]===t.layer&&(this.position.applyQuaternion(this.pivot),this.rotation.premultiply(this.pivot));let y=this.transforms[h].compose(this.position,this.rotation,this.scale);this.bodies.setMatrixAt(h,y)}),this.tileMounts.forEach(({piece:l,matrix:a},h)=>{let f=this.panelPoses[h].multiplyMatrices(this.transforms[l],a);this.faces.setMatrixAt(h,f)}),this.magnetism.invalidate(),this.bodies.instanceMatrix.needsUpdate=!0,this.faces.instanceMatrix.needsUpdate=!0}screenBounds(e,s,o){let r=1/0,t=-1/0,n=1/0,i=-1/0,l=_+O/2;this.root.updateWorldMatrix(!0,!1);for(let a of this.transforms)for(let h of[-l,l])for(let f of[-l,l])for(let p of[-l,l]){let m=this.position.set(h,f,p).applyMatrix4(a).applyMatrix4(this.root.matrixWorld).project(e),y=(m.x+1)*s/2,c=(1-m.y)*o/2;r=Math.min(r,y),t=Math.max(t,y),n=Math.min(n,c),i=Math.max(i,c)}return{left:r,right:t,top:n,bottom:i}}hit(e){this.root.updateWorldMatrix(!0,!0);let s=e.intersectObject(this.bodies,!1)[0];return s&&this.root.worldToLocal(s.point)}dispose(){this.root.removeFromParent();for(let e of[this.bodies,this.faces])e.dispose(),e.geometry.dispose(),e.material.dispose()}};function se(x,e,s){let o=x?.properties;if(!o)return;let r,t=n=>{if(r||!o.has(n))return;let l=o.get(n).uniforms?.dfgLUT?.value;l?.isTexture&&l.name===`DFG_LUT`&&o.has(l)&&(r=l)};if(e?.traverse(n=>{if(r)return;let i=n.material;Array.isArray(i)?i.forEach(t):i&&t(i)}),!r&&s)for(let n of s)t(n);r?.dispose()}export{se as n,q as t};