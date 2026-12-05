import React,{useEffect,useRef,useState} from 'react';
import './type-home.css';

const name='QiuLiXiang';
const things=[
  ['avatar-head.png','邱李香','transparent'],['chatgpt.svg','ChatGPT','#83dfbf'],
  ['claude.svg','Claude','#efa486'],['grok.svg','Grok Bot','#d9dce1'],
  ['gemini.svg','Gemini','#a7b9ff'],['openbot.svg','OpenBot','#bcade6'],
  ['deepseek.svg','DeepSeek Harness','#9bc7fe'],['workbuddy.svg','WorkBuddy','#f1c992'],
  ['cursor.svg','Cursor','#dbdce5'],['copilot.svg','Copilot','#ace0dc']
];
const modes=[['透镜','滑过字母，探索我的 AI 工具'],['弹出','轻触字母，或输入对应字母'],['洗牌','移动指针，切换工具图标'],['波浪','左右移动，改变波浪方向'],['贴纸','点击字母，贴上或取下图标'],['散开','点击或输入字母，让图标飞散']];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
function setSticker(el,index){
  const [file,label,tint]=things[index];el.style.setProperty('--tint',tint);
  el.classList.toggle('is-face',index===0);
  const img=el.firstElementChild;img.src='./type/'+file;img.alt=label;
}
function Sticker({index}){const [file,label,tint]=things[index];return <span className={'tm-sticker'+(index===0?' is-face':'')} style={{'--tint':tint}}><img src={'./type/'+file} alt={label} draggable="false"/></span>}

export default function TypeHome(){
  const stage=useRef(null),restart=useRef(null),modeRef=useRef(0),changeMode=useRef(null);
  const [mode,setMode]=useState(0);
  useEffect(()=>{
    const root=stage.current, ctr=root.querySelector('.tm-count b'), loader=root.querySelector('.tm-count'),caption=root.querySelector('.tm-caption');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const slots=[...root.querySelectorAll('.tm-slot')].map((el,i)=>({el,glyph:el.children[0],obj:el.children[1],sticker:el.children[1].firstElementChild,i,icon:i}));
    const particles=[];let frame=0,visible=true,disposed=false,loaded=0,time=0,start=0,released=-1,last=0,progress=0,wave=0,ghostAt=0;
    let bounds,width,height,font,rx,ry,itemSize;
    const pointer={x:-9999,y:-9999,at:-99,inside:false};
    function measure(){
      bounds=root.getBoundingClientRect();width=bounds.width;height=bounds.height;
      font=parseFloat(getComputedStyle(root.querySelector('h1')).fontSize);
      itemSize=Math.min(Math.max(46,Math.min(width,height)*.088),88);
      rx=Math.min(width*.34,height*.259,255);ry=rx;
      for(const s of slots){const r=s.el.getBoundingClientRect();s.x=r.left-bounds.left+r.width/2;s.y=r.top-bounds.top+r.height*.52}
    }
    function icon(s,index){if(s.icon!==index){setSticker(s.sticker,index);s.icon=index}}
    function modeChange(index){modeRef.current=index;setMode(index);slots.forEach(s=>{s.stuck=index===4&&s.i===0;s.tilt=Math.random()*24-12;s.until=0;s.up=false;s.cool=0;s.glyph.textContent=name[s.i];icon(s,s.i)});caption.style.opacity=0}
    changeMode.current=modeChange;
    function reset(){measure();time=0;start=0;last=0;progress=0;released=-1;ghostAt=0;wave=0;pointer.at=-99;pointer.inside=false;modeChange(0);
      for(const p of particles)p.el.remove();particles.length=0;
      slots.forEach(s=>{Object.assign(s,{a:0,v:0,rot:0,lift:0,until:0,next:0,cool:0,stuck:false});s.glyph.style.opacity=0;s.obj.style.opacity=0});
      loader.style.opacity=1;loader.style.transform='translate(-50%,-50%)';ctr.textContent='0';root.dataset.loading='true';
    }
    restart.current=reset;
    function burst(s,x,y){
      if(reduced.matches){s.until=time+.3;return}
      if(particles.length>=70)particles.shift().el.remove();
      const el=s.sticker.cloneNode(true);el.classList.add('tm-particle');el.style.width=font*(.64+Math.random()*.23)+'px';root.appendChild(el);
      const angle=Math.atan2(s.y-y,s.x-x),power=420+Math.random()*520;
      particles.push({el,x:s.x,y:s.y,vx:Math.cos(angle)*power,vy:Math.sin(angle)*power-710,r:0,spin:Math.random()*900-450});
      s.a=1;s.cool=time+.25;
    }
    function trigger(s,typed=false){const m=modeRef.current;if(m===5){burst(s,typed?s.x:pointer.x,typed?s.y:pointer.y);return}
      if(m===4){s.stuck=!s.stuck;s.tilt=Math.random()*26-13;s.v=6}
      icon(s,(s.icon+1+Math.floor(Math.random()*3))%things.length);s.until=time+(typed?1.1:.9)}
    function locate(e){const r=root.getBoundingClientRect();Object.assign(pointer,{x:e.clientX-r.left,y:e.clientY-r.top,at:time,inside:true})}
    function click(e){if(e.target.closest('button,a,select,label')||released<0)return;locate(e);const m=modeRef.current;
      const nearest=[...slots].sort((a,b)=>dist(a)-dist(b))[0];
      if(m===5){slots.filter(s=>dist(s)<font*1.5).forEach(s=>trigger(s))}else if(dist(nearest)<font*.65 && (m===4||e.pointerType==='touch'||m===1))trigger(nearest)}
    function dist(s){return Math.hypot(pointer.x-s.x,(pointer.y-s.y)*1.25)}
    function key(e){if(!visible||root.getBoundingClientRect().bottom<innerHeight*.4||e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.('input,textarea,select,dialog,[contenteditable="true"]'))return;
      if(/^[1-6]$/.test(e.key))modeChange(Number(e.key)-1);
      else if(released>=0 && e.key.length===1)slots.filter(s=>name[s.i].toLowerCase()===e.key.toLowerCase()).forEach(s=>trigger(s,true));pointer.at=time}
    function leave(){pointer.inside=false;pointer.at=time}
    const ringPoint=(s,t,p)=>{const theta=-Math.PI/2-s.i*(2*Math.PI/slots.length)+(reduced.matches?0:t*2*Math.PI/18);
      const radius=.72+.28*p;return {x:width/2+Math.cos(theta)*rx*radius,y:height/2+Math.sin(theta)*ry*radius}};
    function position(s,x,y,scale,rot,g){
      s.glyph.style.transform='translateY('+s.lift+'px) scale('+g+')';s.glyph.style.opacity=clamp(1.6*g);
      s.obj.style.transform='translate(-50%,-50%) translate('+x+'px,'+y+'px) rotate('+rot+'deg) scale('+scale+')';
      s.obj.style.opacity=scale>.001?1:0;s.el.style.zIndex=Math.round(20*scale);
    }
    function render(ts){
      if(!visible||disposed)return;frame=requestAnimationFrame(render);
      const dt=last?Math.min((ts-last)/1000,.033):.016;last=ts;time+=dt;
      if(released<0){
        progress=reduced.matches?100:Math.min(loaded*100/things.length,progress+dt*72);
        ctr.textContent=Math.floor(progress);
        for(const s of slots){const p=ringPoint(s,time,progress/100),age=progress/100*slots.length-s.i;
          const rise=clamp(age*1.7),back=1+2.6*(rise-1)**3+1.6*(rise-1)**2;
          position(s,p.x-s.x,p.y-s.y,Math.max(0,back)*itemSize/(.94*font)*(s.i===0?1.18:1),-24*(1-rise),0)}
        if(progress<100)return;if(!start)start=time;if(!reduced.matches&&time-start<.42)return;
        released=time;root.dataset.loading='false';loader.style.opacity=0;loader.style.transform='translate(-50%,calc(-50% - 24px))';
        slots.forEach(s=>{const p=ringPoint(s,time,1);s.fx=p.x-s.x;s.fy=p.y-s.y;s.flight=.05+.045*s.i;s.a=reduced.matches?0:.78});
      }
      const age=time-released,m=modeRef.current,ghost=!reduced.matches&&age>4&&time-pointer.at>2.6;
      const px=ghost?width/2+Math.sin(time*.55)*width*.39:pointer.x,py=ghost?height/2+Math.sin(time*1.155)*font*.42:pointer.y;
      const live=ghost||(pointer.inside&&time-pointer.at<6);wave+=dt*(reduced.matches?.3:2.4+5*(live?(px/width-.5)*2:0));
      if(ghost&&time>ghostAt&&(m===5||m===1)){trigger(slots[Math.floor(Math.random()*slots.length)],true);ghostAt=time+(m===5?2.4:.35)}
      let best=null;
      for(const s of slots){
        if(!reduced.matches&&age<s.flight+.8){const t=clamp((age-s.flight)/.8),q=t<.5?4*t**3:1-(-2*t+2)**3/2;
          position(s,s.fx*(1-q),s.fy*(1-q)-Math.sin(Math.PI*q)*font*.22,(itemSize/(.94*font)*(s.i===0?1.18:1))*(1-q)+.78*q,Math.sin(q*Math.PI)*(s.fx>0?-18:18),0);continue}
        const i=live?clamp(1-Math.hypot(px-s.x,(py-s.y)*1.25)/(.92*font)):0;
        let target=0,tilt=0,lift=0,glyph=name[s.i];
        if(m===0){target=1.12*smooth(i);tilt=-14*clamp((px-s.x)/font,-1,1)*i;if(time>s.until)icon(s,s.i)}
        if(m===1){if(i>.55&&time>s.until)trigger(s);tilt=10*Math.sin(1.7*s.icon)}
        if(m===2){target=1.1*smooth((i-.35)/.65);if(target>.1&&time>s.next){icon(s,Math.floor(Math.random()*things.length));s.next=time+.09}if(i>.02&&i<=.45)glyph=String.fromCharCode(65+(Math.floor(time*20)*7+s.i*3)%26);tilt=10*Math.sin(time*18+s.i*2)}
        if(m===3){const ph=wave-s.x/(1.2*font),v=Math.sin(ph);target=1.05*smooth((v-.8)/.2);lift=-Math.max(0,v)*font*.16;tilt=12*Math.cos(ph);if(!s.up&&target>.05)icon(s,(s.icon+1)%things.length);s.up=target>.05}
        if(m===4){target=s.stuck?.86:0;tilt=s.tilt}
        if(time<s.until&&m!==4)target=1;
        if(!reduced.matches&&age<s.flight+.98+.035*s.i)target=.78;
        s.v+=((target-s.a)*240-s.v*19)*dt;s.a+=s.v*dt;s.rot+=(tilt-s.rot)*Math.min(1,12*dt);s.lift+=(lift-s.lift)*Math.min(1,14*dt);
        if(s.glyph.textContent!==glyph)s.glyph.textContent=glyph;
        s.sticker.classList.toggle('die-cut',m===4&&s.stuck);
        position(s,0,s.lift,time<s.cool?0:Math.max(0,s.a),s.rot,clamp(1-s.a,0,1.3));
        if((m===0||m===1)&&age>1.5&&s.a>.7&&(!best||s.a>best.a))best=s;
      }
      caption.style.opacity=best?1:0;
      if(best){caption.textContent=things[best.icon][1];caption.style.left=clamp(best.x,65,width-65)+'px';caption.style.top=(best.y+.62*font)+'px'}
      for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.vy+=2400*dt;p.vx*=1-.6*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.spin*dt;p.el.style.transform='translate(-50%,-50%) translate('+p.x+'px,'+p.y+'px) rotate('+p.r+'deg)';if(p.y>height+font){p.el.remove();particles.splice(i,1)}}
    }
    things.forEach(([file])=>{const img=new Image();img.src='./type/'+file;img.decode().catch(()=>{}).finally(()=>loaded++)});
    reset();frame=requestAnimationFrame(render);const resize=new ResizeObserver(measure);resize.observe(root);document.fonts.ready.then(()=>{if(!disposed)measure()});
    function homeLink(event){if(event.target.closest?.('a[href="#home"]'))reset()}
    document.addEventListener('click',homeLink);
    const observer=new IntersectionObserver(([e])=>{if(visible===e.isIntersecting)return;visible=e.isIntersecting;cancelAnimationFrame(frame);last=0;if(visible){measure();frame=requestAnimationFrame(render)}});observer.observe(root);
    root.addEventListener('pointermove',locate,{passive:true});root.addEventListener('pointerleave',leave);root.addEventListener('pointerup',click);window.addEventListener('keydown',key);
    return ()=>{disposed=true;document.removeEventListener('click',homeLink);cancelAnimationFrame(frame);observer.disconnect();resize.disconnect();root.removeEventListener('pointermove',locate);root.removeEventListener('pointerleave',leave);root.removeEventListener('pointerup',click);window.removeEventListener('keydown',key)};
  },[]);
  return <section id="home" className="type-home" ref={stage} data-loading="true" aria-label="邱李香互动首页">
    <video className="meadow-background" src="./media/motion-14.mp4" poster="./media/motion-14.jpg"
      muted autoPlay={!matchMedia('(prefers-reduced-motion: reduce)').matches} loop playsInline
      preload="metadata" aria-hidden="true" tabIndex={-1}/>
    <div className="tm-bar"><a className="tm-brand" href="#home">Qiu<span>.</span></a><span className="tm-bartitle">TYPE MOTION</span><button onClick={()=>restart.current?.()} className="tm-replay">↻ &nbsp;重播</button></div>
    <div className="tm-center"><div className="tm-intro">邱李香 <i/> AI PRODUCT MANAGER</div><h1 aria-label={name}>{[...name].map((c,i)=><React.Fragment key={i}>{i===5&&<br className="tm-break"/>}<span className="tm-slot" aria-hidden="true"><span className="tm-glyph">{c}</span><span className="tm-object"><Sticker index={i}/></span></span></React.Fragment>)}</h1><p className="tm-instruction">{modes[mode][1]}</p></div>
    <div className="tm-count" aria-hidden="true"><div><b>0</b><sup>%</sup></div><small>LOADING TOOLKIT</small></div><p className="tm-caption"/>
    <div className="tm-bottom"><label>动效 <select value={mode} onChange={e=>changeMode.current?.(+e.target.value)} aria-label="选择字母动效">{modes.map(([label],i)=><option key={label} value={i}>{i+1} · {label}</option>)}</select></label><a href="#portfolio">进入作品集 <span aria-hidden="true">↓</span></a></div>
  </section>
}
