"use client";
import {useEffect,useRef,useState,type CSSProperties} from 'react';
import {Snowflake} from 'lucide-react';
const flakes=[
 [3,16,22,-5,18,25],[11,11,18,-13,-14,63],[21,19,25,-18,24,34],
 [30,12,20,-3,-18,76],[40,15,24,-16,20,17],[49,10,19,-10,-16,49],
 [58,18,27,-22,25,80],[67,12,21,-7,-20,39],[76,16,24,-12,18,70],
 [85,11,20,-17,-15,21],[92,20,26,-9,20,54],[97,12,23,-20,-16,87]
];
export default function ChristmasSnowfall(){
 const root=useRef<HTMLDivElement>(null);
 const [inView,setInView]=useState(true);
 const [visible,setVisible]=useState(true);
 useEffect(()=>{const onVisibility=()=>setVisible(!document.hidden);document.addEventListener('visibilitychange',onVisibility);const observer=new IntersectionObserver(([entry])=>setInView(entry.isIntersecting));if(root.current)observer.observe(root.current);return()=>{document.removeEventListener('visibilitychange',onVisibility);observer.disconnect()}},[]);
 return <div className="snowfall" ref={root} aria-hidden="true" data-motion={inView&&visible?'running':'paused'}>{flakes.map(([left,size,duration,delay,drift,rest],i)=><span className="snow-lane" key={left} style={{'--left':`${left}%`,'--size':`${size}px`,'--duration':`${duration}s`,'--delay':`${delay}s`,'--drift':`${drift}px`,'--rest':`${rest}%`,'--opacity':i%3===0?.3:.17} as CSSProperties}><Snowflake strokeWidth={1.4}/></span>)}</div>
}
