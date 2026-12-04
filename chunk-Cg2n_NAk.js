import{$n as St,Ca as ho,Gs as xa,Io as po,Jt as Mh,Ko as qt,Ln as Re,Ls as wa,Na as ja,Tt as Ja,Xs as xl,a as $e,bs as ue,fi as as,i as $d,ms as tn,ot as Gh,qn as Se,t as $S,yo as nt,yt as Ih,z as Di}from"./chunk-Bsp-KO1n.js";import{t as L}from"./chunk-DV9C7V_v.js";import"./chunk-BNPJmYzC.js";import{n as se,t as q}from"./chunk-BCin-o-_.js";var I=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }
`;var _=`
  varying vec2 vUv;
  uniform float clock, intensity, pattern, warp, frequency, palette, aspect;
  uniform vec2 pointer;
  float hash(vec2 p) { return fract(sin(dot(p,vec2(91.7,217.3)))*43758.5453); }
  float noise(vec2 p) {
    vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
      mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  void main() {
    vec2 q=(vUv-.5)*vec2(aspect,1.);
    q.y+=aspect<1.?.065:.015;
    float radius=min(.405,aspect*.438);
    vec2 disc=q/radius;
    float r2=dot(disc,disc);
    float depth=sqrt(max(0.,1.-r2));
    vec3 n=vec3(disc,depth);
    vec2 field=disc*pattern*.6+vec2(depth*.9,-depth*.65);
    float w=noise(field*.83+vec2(clock*.19,0.));
    field+=warp*vec2(w,noise(field*.7-clock*.13));
    float flow=noise(field*1.63)-noise(field*.64+clock*.1)*.68;
    float phase=(flow+depth*.48-clock*.052)*frequency;
    float thread=pow(1.-abs(sin(phase)),5.)*(.42+w*.58);
    float edge=1.-smoothstep(.965,1.006,r2);
    float rim=pow(1.-depth,3.5)*edge;
    float key=clamp(dot(n,normalize(vec3(-.55,.7,.6))),0.,1.);
    float pointerGlow=exp(-dot(q-pointer,q-pointer)*48.);
    vec3 cold=mix(vec3(.56,.14,.09),vec3(.33,.16,.68),step(.5,palette));
    cold=mix(cold,vec3(.10,.52,.60),step(1.5,palette));
    vec3 hot=mix(vec3(1.,.53,.24),vec3(.72,.8,1.),step(.5,palette));
    hot=mix(hot,vec3(.63,1.,.89),step(1.5,palette));
    vec3 glow=edge*(cold*(.13+key*.2+w*.19)+hot*thread*(.35+key*.45+pointerGlow*.65)*intensity);
    glow+=rim*(cold*.9+hot*.24);
    float corona=exp(-abs(sqrt(r2)-1.)*30.)*(.29+.71*w);
    vec3 background=vec3(.028,.039,.061)+cold*exp(-r2*.87)*.17;
    gl_FragColor=vec4(background+glow+cold*corona*.48,1.);
  }
`;var B=`
  uniform float clock, orbit, turbulence, gravity, force, dpr, aspect;
  uniform vec2 pointer;
  out float brightness;
  float rnd(float p){return fract(sin(p*83.721+31.17)*43758.5453);}
  void main() {
    float id=float(gl_VertexID)+1.;
    float radius=.09+pow(rnd(id),.64)*1.01;
    float a=rnd(id+17.)*6.28318+clock*orbit*(.85-radius*.51);
    float tier=rnd(id+31.);
    float depth=sin(a)*radius;
    vec2 p=vec2(radius*cos(a),depth*(.39+tier*.2)+(tier-.5)*.34);
    p=vec2(p.x*.93-p.y*.37,p.y*.93+p.x*.37);
    p+=turbulence*.14*vec2(sin(clock*.81+id*.11),cos(clock*.36+id*.21));
    p.y-=gravity*.33*(.2+.8*tier);
    vec2 drag=pointer-p;
    float reach=exp(-dot(drag,drag)*3.2);
    p+=drag*force*.99*reach;
    gl_Position=vec4(p.x/max(1.,aspect),p.y,0.,1.);
    brightness=clamp(.18+.50*rnd(id+88.)+.1*depth+.37*reach,.14,1.);
    gl_PointSize=(1.+brightness*3.)*dpr;
  }
`;var W=`
  in float brightness;
  out vec4 color;
  void main() {
    float rr=length(gl_PointCoord-.5);
    float core=1.-smoothstep(.04,.46,rr);
    color=vec4(mix(vec3(.27,.66,.93),vec3(1.,.74,.46),pow(brightness,2.)),brightness*core);
  }
`;var D=18e3;var U={acrylic:{color:9751256,transmission:.88,thickness:.73,ior:1.46,clearcoat:.7},titanium:{color:11911114,metalness:.95,anisotropy:.75,clearcoat:.22},obsidian:{color:1513250,metalness:.28,clearcoat:.94,clearcoatRoughness:.12},holographic:{color:8222110,metalness:.78,iridescence:1,iridescenceIOR:1.62,iridescenceThicknessRange:[135,310]}};var O=class{constructor(e,t,i){this.host=e;this.assets=t;this.onLost=i;this.renderer=new $d({antialias:!0,powerPreference:`low-power`}),this.renderer.outputColorSpace=$e,this.renderer.toneMapping=4;let s=this.renderer.domElement;s.dataset.labGraphics=`ready`,s.setAttribute(`aria-hidden`,`true`),Object.assign(s.style,{position:`absolute`,inset:`0`,width:`100%`,height:`100%`,display:`block`}),this.screen.position.z=1,this.camera.position.set(0,0,8.8),this.plasma=new Se(new as(2,2),new tn({vertexShader:I,fragmentShader:_,depthTest:!1,uniforms:{clock:{value:0},intensity:{value:1},pattern:{value:3},warp:{value:1},frequency:{value:12},palette:{value:0},pointer:{value:this.pointer},aspect:{value:1}},toneMapped:!1}));let n=new qt;n.setAttribute(`position`,new ue(new Float32Array(D*3),3)),this.particles=new wa(n,new tn({glslVersion:Gh,vertexShader:B,fragmentShader:W,depthWrite:!1,transparent:!0,blending:2,uniforms:{clock:{value:0},orbit:{value:1},turbulence:{value:.3},gravity:{value:0},force:{value:1},dpr:{value:1},pointer:{value:this.pointer},aspect:{value:1}}})),this.particles.frustumCulled=!1;for(let[l,r]of Object.entries(U))this.materials.set(l,new ja(r));this.material=new Se(new Ja(1.31,.37,112,20,2,3),this.materials.get(`titanium`)),this.material.rotation.set(.33,.62,-.38);let c=new po(16769728,5);c.position.set(4,5,5);let o=new po(8242939,4);o.position.set(-4,2,-5),this.world.add(this.plasma,this.particles,this.material,this.cube.root,c,o,new ho(13229567,3156026,1.65)),this.world.background=new St(1055011),this.world.environmentRotation.set(0,.67,0);let{signal:a}=this.life;s.addEventListener(`webglcontextlost`,l=>{l.preventDefault(),this.lost=!0,se(this.renderer,this.world,this.materials.values()),this.onLost(!0),this.syncLoop()},{signal:a}),s.addEventListener(`webglcontextrestored`,()=>{this.lost=!1,this.environment?.dispose(),this.environment=void 0,this.lastResources=void 0;try{this.settings&&this.update(this.settings),this.onLost(!1)}catch{this.lost=!0,this.syncLoop(),this.onLost(!0)}},{signal:a}),document.addEventListener(`visibilitychange`,()=>this.syncLoop(),{signal:a}),this.motion.addEventListener(`change`,()=>{this.syncLoop(),this.draw()},{signal:a}),this.host.append(s),this.resize=new ResizeObserver(()=>this.layout()),this.resize.observe(e),this.visibility=new IntersectionObserver(([l])=>{this.stageVisible=l.isIntersecting,this.syncLoop(),this.stageVisible&&!this.playing&&this.draw()}),this.visibility.observe(e),this.layout()}host;assets;onLost;lastResources;renderer;world=new xa;camera=new Re(38,1,.1,50);screen=new Di(-1,1,1,-1,.1,10);cube=new q($S);particles;plasma;material;materials=new Map;environment;rallyAsset;rallyLoading=!1;rallyPreview;pointer=new nt(-3,-3);life=new AbortController;resize;visibility;motion=matchMedia(`(prefers-reduced-motion: reduce)`);settings;lost=!1;stageVisible=!0;playing=!1;lastTime=0;elapsed={shader:0,particles:0,rally:0};width=1;height=1;dpr=1;lastCube;averageFrame=16;samples=0;quality=1;update(e){this.settings?.experiment!==e.experiment&&(this.lastTime=0),this.settings=e;let t=e.experiment===`shader`,i=e.experiment===`particles`,s=e.experiment===`material`,n=e.experiment===`rally`,c=e.experiment===`cube`,o=c||s&&e.surface===`plasma`;if(this.plasma.visible=t,this.particles.visible=i,this.material.visible=s&&!o,this.cube.root.visible=o,this.rallyAsset?this.rallyAsset.root.visible=n:n&&this.loadRally(),n?this.publishRallyPreview():delete this.host.dataset.preview,this.material.visible){if(!this.environment&&!this.lost){let v=new xl(this.renderer),f=new L;try{this.environment=v.fromScene(f,.06)}finally{f.dispose(),v.dispose()}}this.material.material=this.materials.get(e.surface);let r=this.material.material;r.roughness=e.roughness,r.metalness=e.surface===`acrylic`?0:e.metalness,r.clearcoat=e.surface===`obsidian`?e.response:r.clearcoat,e.surface===`acrylic`&&(r.transmission=e.response),e.surface===`holographic`&&(r.iridescence=e.response),e.surface===`titanium`&&(r.anisotropy=e.response)}if(this.world.environment=this.material.visible?this.environment?.texture??null:null,o){let r=c?e.cube:e.materialPose;this.cube.pose(1,5,c?e.cube.pieces:void 0),this.cube.setChapter(0,0),this.cube.pulse(s?e.response*.7:0),this.cube.root.rotation.set(r.pitch,r.yaw,0),this.fitCube(r),this.lastCube=r}this.material.visible&&this.material.rotation.set(e.materialPose.pitch,e.materialPose.yaw,-.38);let a=this.plasma.material.uniforms;a.intensity.value=e.intensity,a.pattern.value=e.scale,a.frequency.value=e.frequency,a.warp.value=e.warp,a.palette.value=e.palette;let l=this.particles.material.uniforms;l.orbit.value=e.orbit,l.turbulence.value=e.turbulence,l.gravity.value=e.gravity,l.force.value=e.force,this.configureDensity(),this.syncLoop(),this.draw()}async loadRally(){if(!this.rallyLoading){this.rallyLoading=!0;try{let{RallyCar:e}=await import(`./chunk-v7x3Hr08.js`);if(this.life.signal.aborted)return;let t=new e($S,document,this.assets);if(this.rallyAsset=t,t.preparePreview(),t.root.rotation.set(.17,-.88,.015),t.root.visible=this.settings?.experiment===`rally`,this.world.add(t.root),this.fitRally(),t.root.visible&&(this.syncLoop(),this.draw()),await t.ready,this.life.signal.aborted)return;this.rallyPreview=`ready`,this.settings?.experiment===`rally`&&(this.publishRallyPreview(),this.draw())}catch{this.life.signal.aborted||(this.rallyPreview=`unavailable`,this.settings?.experiment===`rally`&&this.publishRallyPreview())}finally{this.rallyLoading=!1}}}publishRallyPreview(){this.rallyPreview&&this.host.dataset.preview!==this.rallyPreview&&(this.host.dataset.preview=this.rallyPreview)}fitRally(){let e=this.rallyAsset?.root;if(!e)return;let t=this.camera.aspect;e.position.set(t>=1.3?1:0,-1.06,0),e.scale.setScalar(Math.min(2.7,t*2.52))}fitCube(e){this.cube.root.position.y=this.camera.aspect<1?-.47:-.19,this.cube.root.scale.setScalar(e.zoom*Math.min(1.15,this.camera.aspect*.88+.11))}position(e,t){let i=this.width/this.height;this.settings?.experiment===`particles`?this.pointer.set(e*Math.max(1,i),t):this.pointer.set(e*i*.5,t*.5),this.playing||this.draw()}clearPointer(){this.pointer.set(-3,-3),this.playing||this.draw()}layout(){this.width=Math.max(1,this.host.clientWidth),this.height=Math.max(1,this.host.clientHeight),this.dpr=Math.min(devicePixelRatio||1,1.5,1150/Math.max(this.width,this.height)),this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(this.width,this.height,!1);let e=this.width/this.height;this.camera.aspect=e,this.camera.updateProjectionMatrix(),this.plasma.material.uniforms.aspect.value=e,this.particles.material.uniforms.aspect.value=e,this.particles.material.uniforms.dpr.value=this.dpr,this.lastCube&&this.fitCube(this.lastCube),this.fitRally(),this.configureDensity(),this.draw()}configureDensity(){let e=Math.floor((this.width<720?7500:D)*this.quality);this.particles.geometry.setDrawRange(0,Math.min(e,this.settings?.density??4800))}syncLoop(){let e=this.settings,t=!this.lost&&!document.hidden&&this.stageVisible&&!this.motion.matches&&!!e&&(e.experiment===`particles`||e.experiment===`shader`&&e.speed>0||e.experiment===`rally`&&!!this.rallyAsset);t!==this.playing&&(this.playing=t,this.lastTime=0,this.renderer.setAnimationLoop(t?this.step:null))}step=e=>{let t=this.settings;if(!t||t.experiment===`rally`&&this.lastTime&&e-this.lastTime<1e3/30)return;let i=this.lastTime?Math.min(.05,(e-this.lastTime)/1e3):0;if(this.lastTime=e,i&&this.particles.visible&&(this.averageFrame+=.04*(i*1e3-this.averageFrame),++this.samples===90)){this.samples=0;let s=this.averageFrame>24?-.18:this.averageFrame<15?.08:0;this.quality=Math.max(.4,Math.min(1,this.quality+s)),this.configureDensity()}t.experiment===`shader`?this.elapsed.shader+=i*t.speed:t.experiment===`particles`?this.elapsed.particles+=i:t.experiment===`rally`&&(this.elapsed.rally+=i),this.draw()};draw(){if(this.lost||document.hidden||!this.stageVisible||!this.settings)return;let e=this.plasma.visible||this.particles.visible;this.settings.experiment===`rally`&&this.rallyAsset?.hover(this.motion.matches?0:this.elapsed.rally),this.plasma.material.uniforms.clock.value=this.elapsed.shader,this.particles.material.uniforms.clock.value=this.elapsed.particles,this.renderer.render(this.world,e?this.screen:this.camera);let t=this.renderer.info,i=this.renderer.domElement,{geometries:s,textures:n}=t.memory,c=t.render.calls,o=this.lastResources;if((o?.geometries!==s||o.textures!==n||o.draws!==c)&&(this.lastResources={geometries:s,textures:n,draws:c},i.dataset.resources=JSON.stringify(this.lastResources)),this.particles.visible){let a=String(this.particles.geometry.drawRange.count);i.dataset.particles!==a&&(i.dataset.particles=a)}else i.dataset.particles&&delete i.dataset.particles}dispose(){this.life.abort(),delete this.host.dataset.preview,this.resize.disconnect(),this.visibility.disconnect(),this.renderer.setAnimationLoop(null),se(this.renderer,this.world,this.materials.values()),this.cube.dispose(),this.plasma.geometry.dispose(),this.plasma.material.dispose(),this.particles.geometry.dispose(),this.particles.material.dispose(),this.material.geometry.dispose(),this.materials.forEach(e=>e.dispose()),this.rallyAsset?.dispose(),this.environment?.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove()}};export{O as LabRenderer};