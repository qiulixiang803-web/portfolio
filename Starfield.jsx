import React,{useEffect,useRef} from 'react';

export default function Starfield({clock,playing=true}){
  const canvas=useRef(null), elapsed=useRef(0);
  useEffect(()=>{
    const el=canvas.current, ctx=el.getContext('2d');
    if(!ctx)return;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0,last=0,visible=true,width,height,stars=[];
    function draw(now){
      frame=0;
      if(!visible||document.hidden)return;
      const animate=playing&&!reduce.matches;
      const dt=last?Math.min(.05,(now-last)/1000):0;
      last=now;
      if(animate)elapsed.current+=dt;
      const t=elapsed.current,angle=reduce.matches?0:(clock?clock.current:t*.025);
      ctx.clearRect(0,0,width,height);
      ctx.save();ctx.translate(width/2,height/2);ctx.rotate(angle);
      const opening=animate && clock && el.parentElement.dataset.loading==='true';
      ctx.fillStyle='#fbfcff';
      ctx.strokeStyle='#c8dbff';
      ctx.lineCap='round';
      for(const s of stars){
        const brightness=s.light*(.91+.09*Math.sin(t*s.speed+s.phase));
        if(opening && s.leading){
          ctx.globalAlpha=brightness*.54;
          ctx.lineWidth=s.size;
          ctx.beginPath();
          ctx.arc(0,0,s.distance,s.direction-.075,s.direction);
          ctx.stroke();
        }
        if(s.leading){
          ctx.globalAlpha=brightness*.23;
          ctx.beginPath();ctx.arc(s.x,s.y,s.size*2.5,0,Math.PI*2);ctx.fill();
        }
        ctx.globalAlpha=brightness;
        ctx.beginPath();ctx.arc(s.x,s.y,s.size,0,Math.PI*2);ctx.fill();
      }
      ctx.restore();
      if(animate)frame=requestAnimationFrame(draw);
    }
    function refresh(){
      cancelAnimationFrame(frame);last=0;draw(performance.now());
    }
    function resize(){
      width=el.clientWidth;height=el.clientHeight;
      const dpr=Math.min(window.devicePixelRatio||1,1.5);
      el.width=Math.round(width*dpr);el.height=Math.round(height*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      const radius=Math.hypot(width,height)/2,cell=Math.max(18,height/34);
      stars=[];
      const fract=n=>n-Math.floor(n);
      const cells=Math.ceil(radius/cell);
      for(let x=-cells;x<=cells;x++)for(let y=-cells;y<=cells;y++){
        const r=fract(Math.sin(x*127.1+y*311.7)*43758.5453);
        if(r<.93)continue;
        const sx=(x+fract(r*17.3)*.7)*cell,sy=(y+fract(r*91.7)*.7)*cell;
        const leading=r>.989;
        stars.push({x:sx,y:sy,leading,distance:Math.hypot(sx,sy),direction:Math.atan2(sy,sx),
          light:.71+.29*(r-.93)/.07,size:leading?2:1+fract(r*71)*.65,
          speed:.7+r*1.8,phase:r*40});
      }
      refresh();
    }
    const size=new ResizeObserver(resize);size.observe(el);
    const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;refresh()});observer.observe(el);
    document.addEventListener('visibilitychange',refresh);reduce.addEventListener('change',refresh);
    resize();
    return ()=>{cancelAnimationFrame(frame);size.disconnect();observer.disconnect();document.removeEventListener('visibilitychange',refresh);reduce.removeEventListener('change',refresh)};
  },[clock,playing]);
  return <canvas ref={canvas} className="sky-background" aria-hidden="true"/>;
}
