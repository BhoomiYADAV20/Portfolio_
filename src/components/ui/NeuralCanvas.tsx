import { useEffect, useRef } from 'react';

type Node3D={x:number;y:number;z:number;phase:number};
const nodes:Node3D[]=Array.from({length:84},(_,i)=>{const a=i*2.3999632297;const r=.16+((i*37)%79)/100;return{x:Math.cos(a)*r,y:Math.sin(a)*r,z:((i*29)%97)/48-1,phase:(i%11)/11}});

export function NeuralCanvas(){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=ref.current;if(!canvas)return;const ctx=canvas.getContext('2d');if(!ctx)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;let active=false,visible=false,raf=0,width=0,height=0,dpr=1,px=0,py=0;
  const resize=()=>{const b=canvas.getBoundingClientRect();width=b.width;height=b.height;dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);draw(0)};
  const draw=(time:number)=>{if(!width||!height)return;ctx.clearRect(0,0,width,height);const angle=reduced?0:time*.00008,scene=window.innerWidth<700?nodes.slice(0,24):nodes,mx=(px+.5)*width,my=(py+.5)*height;const projected=scene.map(n=>{const x=n.x*Math.cos(angle)-n.z*Math.sin(angle)+px*.055;const z=n.x*Math.sin(angle)+n.z*Math.cos(angle);const perspective=1.2/(1.5+z*.35),baseX=width*.5+x*width*.48*perspective,baseY=height*.5+(n.y+py*.05)*height*.47*perspective,dist=Math.hypot(baseX-mx,baseY-my),pull=Math.max(0,1-dist/180)*.035;return{x:baseX+(mx-baseX)*pull,y:baseY+(my-baseY)*pull,z,scale:perspective}});
   for(let i=0;i<projected.length;i++)for(let j=i+1;j<projected.length;j++){const a=projected[i],b=projected[j],dist=Math.hypot(a.x-b.x,a.y-b.y);if(dist<height*.24){const alpha=Math.max(.18,.48-dist/(height*2.2));ctx.strokeStyle=`rgba(160,91,139,${alpha})`;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();if(!reduced&&((i*7+j)%9===0)){const t=((time*.00015+scene[i].phase)%1);ctx.fillStyle='rgba(154,123,255,.88)';ctx.beginPath();ctx.arc(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t,1.6,0,Math.PI*2);ctx.fill()}}}
   projected.forEach(n=>{const alpha=.52+Math.min(.38,(n.z+1)*.18);ctx.fillStyle=`rgba(154,123,255,${alpha})`;ctx.beginPath();ctx.arc(n.x,n.y,1.5+Math.max(0,n.z)*1.4,0,Math.PI*2);ctx.fill()});
  };
  const loop=(t:number)=>{if(!active||!visible||document.hidden)return;draw(t);raf=requestAnimationFrame(loop)};
  const start=()=>{if(active||!visible||document.hidden||reduced)return;active=true;raf=requestAnimationFrame(loop)};
  const stop=()=>{active=false;cancelAnimationFrame(raf)};
  const observer=new IntersectionObserver(es=>{visible=es.some(e=>e.isIntersecting);if(visible){draw(0);start()}else stop()},{threshold:.02});observer.observe(canvas);
  const ro=new ResizeObserver(resize);ro.observe(canvas);resize();
  const pointer=(e:PointerEvent)=>{const r=canvas.getBoundingClientRect();px=(e.clientX-r.left)/r.width-.5;py=(e.clientY-r.top)/r.height-.5};canvas.addEventListener('pointermove',pointer,{passive:true});
  const visibility=()=>document.hidden?stop():start();document.addEventListener('visibilitychange',visibility);
  return()=>{stop();observer.disconnect();ro.disconnect();canvas.removeEventListener('pointermove',pointer);document.removeEventListener('visibilitychange',visibility)};
 },[]);
 return <canvas ref={ref} className="neural-canvas" aria-hidden="true"/>;
}
