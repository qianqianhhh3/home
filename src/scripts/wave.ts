// A procedural point-and-line field, in the same monochrome visual language.
const canvas = document.querySelector<HTMLCanvasElement>('#about-wave');
const ctx = canvas?.getContext('2d');
if (canvas && ctx) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let w=0,h=0,dpr=1,visible=true,raf=0,last=0;
  const draw=(t:number)=>{
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
    const phase=reduced.matches?0:t*.00036;
    const rows=32,cols=62;
    for(let row=0;row<rows;row++){
      ctx.strokeStyle='rgba(255,255,255,'+(0.22+row/rows*.6)+')';ctx.lineWidth=1.05;
      ctx.beginPath();
      for(let col=0;col<cols;col++){
        const u=col/(cols-1),v=row/(rows-1);
        const envelope=Math.sin(u*Math.PI)*.47+.13;
        const wave=Math.sin(u*9+v*3+phase)+.38*Math.cos(u*15-v*5-phase);
        const y=h*(.23+v*.52)+wave*h*.21*envelope;
        const x=u*w;
        ctx.moveTo(x,y);ctx.lineTo(x+Math.min(w/cols*.49,3.7),y);
      }
      ctx.stroke();
    }
  };
  const size=()=>{const r=canvas.getBoundingClientRect();w=Math.round(r.width);h=Math.round(r.height);dpr=Math.min(devicePixelRatio||1,2);canvas.width=w*dpr;canvas.height=h*dpr;draw(performance.now())};
  const tick=(t:number)=>{raf=0;if(!visible||document.hidden||reduced.matches)return;if(t-last>41){draw(t);last=t}schedule()};
  const schedule=()=>{if(!raf&&visible&&!document.hidden&&!reduced.matches)raf=requestAnimationFrame(tick)};
  const stop=()=>{if(raf)cancelAnimationFrame(raf);raf=0;draw(performance.now())};
  if('ResizeObserver'in window)new ResizeObserver(size).observe(canvas);else addEventListener('resize',size,{passive:true});
  if('IntersectionObserver'in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;visible?schedule():stop()}).observe(canvas);
  document.addEventListener('visibilitychange',()=>document.hidden?stop():schedule());
  reduced.addEventListener('change',()=>reduced.matches?stop():schedule());
  size();schedule();
}
