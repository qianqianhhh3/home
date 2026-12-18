import { traceSource } from '../data/scope-traces';
function initScope() {
  const canvas = document.querySelector<HTMLCanvasElement>('#scope');
  const field = canvas?.closest<HTMLElement>('.signal-field');
  const replay = field?.closest('.signal-art')?.querySelector<HTMLButtonElement>('.trace-replay');
  const ctx = canvas?.getContext('2d');
  const backing = document.createElement('canvas');
  const back = backing.getContext('2d');
  if (!canvas || !field || !ctx || !back || !replay) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const coarse = matchMedia('(pointer: coarse)');
  let w=0,h=0,dpr=1,geometry:Float32Array[]=[];
  let cached:Path2D|null=null;
  let raf=0,lastDraw=0,visible=true,started=0,intro=true;
  const duration=1500;
  const source=traceSource;
  function makePath(count=geometry.length) {
    const path=new Path2D();
    for (let i=0;i<count;i++) {
      const line=geometry[i];
      if (!line || line.length<2) continue;
      const x=line[0],y=line[1];
      path.moveTo(x,y);
      if(line.length===2){path.lineTo(x+.3,y);continue}
      for(let j=2;j<line.length;j+=2){
        const px=line[j],py=line[j+1];
        path.lineTo(px,py);
      }
    }
    return path;
  }
  function phosphor(context:CanvasRenderingContext2D,path:Path2D, bright=1) {
    context.globalAlpha=bright;context.lineCap='round';context.lineJoin='round';
    // White phosphor with restrained gray bloom; preserve the original ASCII geometry.
    context.strokeStyle='rgba(255,255,255,.075)';context.lineWidth=5.0;context.stroke(path);
    context.strokeStyle='rgba(255,255,255,.23)';context.lineWidth=2.4;context.stroke(path);
    context.strokeStyle='rgba(248,248,248,.94)';context.lineWidth=w>=700?1.4:1.16;context.stroke(path);
    context.globalAlpha=1;
  }
  function clear(){ctx!.setTransform(dpr,0,0,dpr,0,0);ctx!.clearRect(0,0,w,h)}
  function base(alpha=1) {
    ctx!.globalAlpha=alpha;ctx!.drawImage(backing,0,0,backing.width,backing.height,0,0,w,h);ctx!.globalAlpha=1;
  }
  function drawStatic(){if(!w||!h)return;clear();base()}
  function resize() {
    const rect=field!.getBoundingClientRect();
    const nw=Math.round(rect.width),nh=Math.round(rect.height),nd=Math.min(devicePixelRatio||1,2);
    if(nw<2||nh<2)return;
    if(nw===w&&nh===h&&dpr===nd)return;
    w=nw;h=nh;dpr=nd;
    canvas!.width=backing.width=Math.round(w*dpr);
    canvas!.height=backing.height=Math.round(h*dpr);
    const scale=Math.min(w*.98/source.width,h*.98/source.height);
    const left=(w-source.width*scale)/2,top=(h-source.height*scale)*(innerWidth<=700?.28:.5);
    geometry=source.paths.map(line=>Float32Array.from(line,(point,i)=>point*scale+(i%2?top:left)));
    cached=makePath();
    back!.setTransform(dpr,0,0,dpr,0,0);
    back!.clearRect(0,0,w,h);
    phosphor(back!,cached);
    drawStatic();
    field!.dataset.ready='true';
    replay!.hidden=reduced.matches;
  }
  function draw(now:number){
    if(!cached||!w||!h)return;
    clear();
    if(intro){
      const t=Math.min(1,(now-started)/duration);
      base(.17);
      const n=Math.max(1,Math.ceil(geometry.length*t));
      phosphor(ctx!,makePath(n));
      if(t>=1){intro=false;drawStatic()}
      return;
    }
    base();
    // Cheap, slowly moving persistence band, drawn from cached geometry.
    const sweep=((now%6200)/6200)*(h+50)-25;
    ctx!.save();ctx!.beginPath();ctx!.rect(0,sweep-13,w,26);ctx!.clip();
    ctx!.strokeStyle='rgba(255,255,255,.28)';ctx!.lineWidth=1.7;ctx!.stroke(cached);ctx!.restore();
  }
  function tick(now:number){
    raf=0;
    if(reduced.matches||!visible||document.hidden)return;
    if(now-lastDraw>=(coarse.matches?1000/24:1000/30)){lastDraw=now;draw(now)}
    schedule();
  }
  function schedule(){if(!raf&&!reduced.matches&&visible&&!document.hidden)raf=requestAnimationFrame(tick)}
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;intro=false;drawStatic()}
  function replayTrace(){if(reduced.matches)return;intro=true;started=performance.now();schedule()}
  replay.addEventListener('click',replayTrace);
  if('ResizeObserver' in window)new ResizeObserver(resize).observe(field);
  else addEventListener('resize',resize,{passive:true});
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;visible?schedule():stop()}).observe(field);
  document.addEventListener('visibilitychange',()=>document.hidden?stop():schedule());
  reduced.addEventListener('change',()=>{replay!.hidden=reduced.matches;reduced.matches?stop():schedule()});
  resize();
  if(reduced.matches){intro=false;drawStatic()}else replayTrace();
}
initScope();
