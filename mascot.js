// DJX assistant mascot: animates the girl-*.webp poses (images/ folder)
(()=>{
'use strict';
const POSES=Object.fromEntries(['n','clasp','left','right','tumble','back','cheer','look','up2','stand','hi'].map(k=>[k,'images/girl-'+k+'.webp']));
const HANDS={none:[-999,-999,0,0,-999,-999,0,0],n:[440,1630,468,1545,1315,1610,1255,1555],hi:[-999,-999,0,0,1350,1074,1300,1172],
 back:[-999,-999,0,0,1465,885,1416,966],up2:[369,1110,429,1194,1356,1110,1290,1194],cheer:[270,834,336,915,1452,834,1392,915]};
const OFF={hi:[9,-8],up2:[0,-5],cheer:[-9,-5]};
const REST={hello:'clasp',shy:'clasp',love:'clasp',wave:'hi',happy:'up2',wow:'cheer',fly:'cheer'};
// step: [pose, ms, from, to]; transform: [x, y, rotate, scaleX, scaleY]
const Z=[0,0,0,1,1],T=(x=0,y=0,r=0,sx=1,sy=sx)=>[x,y,r,sx,sy];
const S=(p,d,a=Z,b=a)=>[p,d,a,b];
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).flat();
const turn=d=>['n','right','look','back','left'].map(p=>S(p,d));
const jump=(p,h=70)=>[S('n',150,Z,T(0,14,0,1.07,.9)),S(p,300,T(0,14,0,1.07,.9),T(0,-h,0,.96,1.05)),S(p,260,T(0,-h,0,.96,1.05),Z),S(p,140,T(0,8,0,1.06,.93),Z)];
// d: +1 rolls clockwise, -1 the other way
const roll=(d,x0=0,x1=0)=>{const at=(f,y,r)=>T(x0+(x1-x0)*f,y,r,.8);return[
 S('cheer',220,at(0,-10,0),at(.14,-60,70*d)),S('tumble',200,at(.14,-60,d>0?-60:60),at(.36,-80,0)),
 S('stand',220,at(.36,-80,-30*d),at(.64,-80,30*d)),S('tumble',200,at(.64,-80,0).map((v,i)=>i===3?-v:v),at(.86,-60,60*d).map((v,i)=>i===3?-v:v)),
 S('cheer',220,at(.86,-60,-70*d),at(1,-10,0))];};
const TRICKS={
 tata:[S('hi',1700),S('right',220),S('back',1600,Z,T(60,-60,0,.62)),S('left',260,T(60,-60,0,.62)),S('n',700,T(60,-60,0,.62),Z),S('hi',1200)],
 both:[S('up2',2600)],
 handsup:[...jump('cheer'),...jump('cheer'),S('cheer',900)],
 spin:[...many(3,()=>turn(120)),...jump('cheer',40)],
 flip:[S('n',220,Z,T(0,20,0,1.08,.88)),...roll(1),S('cheer',180,T(0,8,0,1.07,.92),Z),S('cheer',800)],
 backflip:[S('n',220,Z,T(0,20,0,1.08,.88)),...roll(-1),S('cheer',180,T(0,8,0,1.07,.92),Z),S('up2',800)],
 cartwheel:[S('up2',300,Z,T(-50,0,0,.85)),...roll(1,-50,50),...roll(-1,50,-50),S('cheer',500,T(-50,0,0,.85),Z)],
 headstand:[S('n',200,Z,T(0,20,0,1.08,.88)),S('tumble',220,T(0,-50,0,.85),T(0,-20,30,.9)),...many(3,()=>[S('stand',300,T(0,0,-6),T(0,-8,6)),S('stand',300,T(0,-8,6),T(0,0,-6))]),S('tumble',220),...jump('cheer',30)],
 roll3:[...roll(1,0,70),...roll(1,70,-70),...roll(1,-70,0),...jump('cheer',40)],
 turnback:[S('right',180),S('back',2200),S('look',900),S('right',180),S('cheer',800)],
 lookback:[S('right',200),S('look',2200),S('right',200)],
 walk:[...many(8,i=>[S('left',180,T(-i*13,0),T(-i*13-7,-10)),S('left',180,T(-i*13-7,-10),T(-i*13-13,0))]),S('n',600,T(-104,0)),
  ...many(8,i=>[S('right',180,T(-104+i*13,0),T(-97+i*13,-10)),S('right',180,T(-97+i*13,-10),T(-91+i*13,0))]),S('hi',800)],
 moon:[S('right',1600,T(80,0),T(-80,0)),...turn(110),S('left',1600,T(-80,0),T(80,0)),S('cheer',600)],
 peek:[S('n',500,Z,T(-330,0,-20)),S('n',600,T(-330,0,-20)),S('hi',600,T(-330,0,-10),T(-110,0,14)),S('hi',700,T(-110,0,14)),S('look',600,T(-110,0),Z),...jump('cheer')],
 bounce:[...many(4,i=>jump(i%2?'up2':'cheer',70))],
 magic:[...turn(80),S('n',300,Z,T(0,-30,360,.02)),S('n',500,T(0,0,0,.001)),S('cheer',450,T(0,0,0,.02),T(0,0,0,1.12)),S('cheer',700,T(0,0,0,1.12),Z)],
 dance:[...many(2,()=>[S('up2',400,T(-30,0,-7),T(30,0,7)),S('cheer',400,T(30,0,7),T(-30,0,-7)),S('hi',400,T(-30,0,-7),T(20,-20,5)),...turn(100),...jump('cheer',45)])],
 bye:[S('clasp',900),S('hi',1800),S('right',200),S('look',700),S('back',1800,Z,T(0,-90,0,.45)),S('back',300,T(0,-90,0,.001)),S('n',600,T(0,0,0,.001)),S('hi',800,T(0,40,0,.6),Z)],
 party:[...jump('cheer'),...turn(110),...roll(1),...jump('up2'),S('cheer',900)],
 hero:[...turn(90),S('clasp',500,Z,T(0,25,0,1.08,.85)),S('cheer',400,T(0,25,0,1.08,.85),T(0,-55,0,1.04)),S('cheer',1100,T(0,-55,0,1.04)),S('up2',500,T(0,-55,0,1.04),Z)]};

window.DJXGirl=(host,onFail)=>{
  const box=document.createElement('span'),body=document.createElement('span'),img=document.createElement('img'),cv=document.createElement('canvas');
  box.className='girl-rig';body.className='girl-body';img.alt='';img.draggable=false;cv.width=405;cv.height=540;cv.setAttribute('aria-hidden','true');
  body.append(img,cv);box.append(body);host.append(box);
  let mode='idle',seq=null,ex=0,ey=0;
  img.onerror=()=>{if(onFail)onFail()};img.src=POSES.n;
  const g=cv.getContext('webgl',{premultipliedAlpha:true});
  cv.addEventListener('webglcontextlost',()=>{cv.remove();img.style.visibility=''});
  const V='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
  const F=`precision highp float;varying vec2 v;uniform sampler2D t;uniform float face,eyes,head,dy,bl,br,mo,hl,hr,pink;uniform vec2 gaze,off,c1,p1,c2,p2;
  const vec2 S=vec2(1728.,2304.);
  vec2 rot(vec2 q,vec2 c,float a){float s=sin(a),k=cos(a);vec2 d=q-c;return vec2(k*d.x+s*d.y,-s*d.x+k*d.y)+c;}
  vec4 tx(vec2 q){return texture2D(t,q/S);}
  void main(){vec2 p=v*S;float w=(1.-smoothstep(960.,1150.,p.y))*face;
   vec2 q=rot(p,vec2(864.,1040.),head*w);q.y-=dy*w;
   q=rot(q,p1,hl*(1.-smoothstep(115.,205.,distance(p,c1))));
   q=rot(q,p2,hr*(1.-smoothstep(115.,205.,distance(p,c2))));
   vec2 e=q-off,sm=e;
   sm-=gaze*(1.-smoothstep(42.,74.,distance(e,vec2(716.,742.))))*face;
   sm-=gaze*(1.-smoothstep(42.,74.,distance(e,vec2(1026.,742.))))*face;
   vec4 c=tx(sm+off);
   for(int i=0;i<2;i++){float ex=i==0?702.:1018.,b=(i==0?bl:br)*eyes;
    float u=(e.x-ex)/88.,edge=672.+b*(112.-26.*u*u),in_=1.-smoothstep(.86,1.04,length(vec2(u,(e.y-740.)/74.)));
    vec3 skin=tx(vec2(e.x,838.+(e.y-740.)*.2)+off).rgb*(1.-.1*smoothstep(-40.,0.,e.y-edge));
    c.rgb=mix(c.rgb,skin,in_*(1.-smoothstep(-4.,4.,e.y-edge))*smoothstep(0.,.05,b));
    float lash=(1.-smoothstep(4.,11.,abs(e.y-edge)))*(1.-smoothstep(.8,1.,abs(u)))*smoothstep(.3,.7,b);
    c.rgb=mix(c.rgb,vec3(.24,.12,.08),lash);}
   float d=length(vec2((e.x-861.)/58.,(e.y-918.-6.*mo)/(34.*mo+.01)));
   c.rgb=mix(c.rgb,mix(vec3(.36,.09,.11),vec3(.82,.42,.43),smoothstep(0.,18.,e.y-934.)),(1.-smoothstep(.8,1.05,d))*smoothstep(0.,.15,mo)*face);
   float ch=max(1.-smoothstep(20.,80.,distance(e,vec2(650.,855.))),1.-smoothstep(20.,80.,distance(e,vec2(1075.,855.))));
   c.rgb=mix(c.rgb,vec3(1.,.36,.48),ch*pink*.45*face);
   gl_FragColor=vec4(c.rgb*c.a,c.a);}`;
  const U={};let ok=false;
  if(g){const pr=g.createProgram();for(const[type,code]of[[g.VERTEX_SHADER,V],[g.FRAGMENT_SHADER,F]]){const sh=g.createShader(type);g.shaderSource(sh,code);g.compileShader(sh);g.attachShader(pr,sh);}
    g.linkProgram(pr);ok=g.getProgramParameter(pr,g.LINK_STATUS);
    if(ok){g.useProgram(pr);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);
      const a=g.getAttribLocation(pr,'p');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
      for(const k of['face','eyes','head','dy','bl','br','mo','hl','hr','pink','gaze','off','c1','p1','c2','p2'])U[k]=g.getUniformLocation(pr,k);}}
  const tex={},pics={};
  const load=k=>{const im=new Image();im.onload=()=>{pics[k]=im;if(!ok)return;const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);
    for(const[n,x]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,n,x);
    try{g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);tex[k]=t;}catch(e){ok=false;img.style.visibility='';}};im.src=POSES[k];};
  load('n');load('hi');setTimeout(()=>Object.keys(POSES).filter(k=>k!=='n'&&k!=='hi').forEach(load),1200);
  const P={head:0,dy:0,bl:0,br:0,mo:0,hl:0,hr:0,pink:0,gx:0,gy:0},calm=matchMedia('(prefers-reduced-motion: reduce)');
  let shown='n',popAt=-1e9;
  const frame=ms=>{requestAnimationFrame(frame);if(!host.offsetParent&&getComputedStyle(host).position!=='fixed'||host.hidden)return;const t=calm.matches?0:ms/1000,m=mode,sin=Math.sin;
   let pose=REST[m]||'n',a=[0,0,0,1,1];
   const q=seq;if(q){if(q.t0==null)q.t0=ms;let left=ms-q.t0,st=null;for(const x of q.steps){if(left<x[1]){st=x;break;}left-=x[1];}
    if(st){const u=left/st[1],k=u*u*(3-2*u);pose=st[0];a=st[2].map((v,i)=>v+(st[3][i]-v)*k);
     if(calm.matches)a=[0,0,0,1,1];}else seq=null;}
   if(pics[pose]&&(!ok||tex[pose])&&pose!==shown){shown=pose;popAt=ms;if(!ok)img.src=pics[pose].src;}
   const age=ms-popAt,pop=!q&&!calm.matches&&age<220?sin(age/220*Math.PI)*.035:0;
   const z=host.offsetWidth/460;box.style.transform=`translate(${a[0]*z}px,${a[1]*z}px) rotate(${a[2]}deg) scale(${a[3]*(1+pop)},${a[4]*(1-pop)})`;
   if(!ok||!tex[shown])return;img.style.visibility='hidden';
   const front=['n','hi','up2','cheer'].includes(shown),face=shown==='n'?1:0;
   const shut=['love','dance','sleep','party'].includes(m),blink=!calm.matches&&t%4.6<.18?1:0;
   const T={head:sin(t*.9)*.03+ex*.012,dy:0,bl:shut?1:blink,br:shut||m==='wink'?1:blink,mo:0,hl:sin(t*1.7)*.04,hr:-sin(t*1.5)*.04,pink:m==='love'?1:0,gx:ex*5,gy:ey*4};
   if(m==='talk'){T.mo=Math.abs(sin(t*11))*.8+.05;T.dy=sin(t*5)*6;T.hr=sin(t*4)*.2;}
   if(m==='think'){T.head=.085;T.gy=-14;T.gx=10;}
   if(m==='listen'){T.head=-.08+sin(t*3)*.015;T.dy=sin(t*4)*7;}
   if(m==='sleep'){T.head=.09+sin(t)*.01;T.dy=16+sin(t)*7;}
   if(m==='hello')T.dy=28;
   for(const k in P)P[k]+=(T[k]-P[k])*(k==='bl'||k==='br'?.5:.22);
   let h=HANDS[shown]||HANDS.none,hl=P.hl,hr=P.hr;
   if(shown==='hi'){hl=0;hr=sin(t*13)*.38;}
   if(shown==='back'){hl=0;hr=sin(t*11)*.38;}
   if(shown==='cheer'){hl=sin(t*12)*.3;hr=-hl;}
   if(shown==='up2'){if(m==='happy'){hl=sin(t*18)*.28;}else hl=sin(t*11)*.32;hr=-hl;}
   g.bindTexture(g.TEXTURE_2D,tex[shown]);
   g.uniform1f(U.face,face);g.uniform1f(U.eyes,front?1:0);
   const fv={head:P.head,dy:P.dy,bl:P.bl,br:m==='wink'&&!face?blink:P.br,mo:P.mo,pink:P.pink,hl,hr};for(const k in fv)g.uniform1f(U[k],fv[k]);
   const o=OFF[shown]||[0,0];g.uniform2f(U.off,o[0],o[1]);g.uniform2f(U.gaze,P.gx,P.gy);
   g.uniform2f(U.c1,h[0],h[1]);g.uniform2f(U.p1,h[2],h[3]);g.uniform2f(U.c2,h[4],h[5]);g.uniform2f(U.p2,h[6],h[7]);
   g.drawArrays(g.TRIANGLE_STRIP,0,4);};
  requestAnimationFrame(frame);
  return{
    names:Object.keys(TRICKS),
    mode:m=>{mode=m;seq=null;host.dataset.girl=m},
    gaze:(x,y)=>{ex=x;ey=y},
    // returns the trick's length in ms
    play:name=>{mode=name;host.dataset.girl=name;seq={steps:TRICKS[name],t0:null};return seq.steps.reduce((a,x)=>a+x[1],0)}
  };
};
})();
