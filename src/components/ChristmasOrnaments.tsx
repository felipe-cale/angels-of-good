"use client";
import {useEffect, useRef, useState} from 'react';
import {Pause, Play} from 'lucide-react';
type Props={pauseLabel:string;resumeLabel:string};
export default function ChristmasOrnaments({pauseLabel,resumeLabel}:Props){
 const scene=useRef<HTMLDivElement>(null);
 const [paused,setPaused]=useState(false);
 const [visible,setVisible]=useState(true);
 const [inView,setInView]=useState(true);
 useEffect(()=>{const update=()=>setVisible(!document.hidden);document.addEventListener('visibilitychange',update);const observer=new IntersectionObserver(([entry])=>setInView(entry.isIntersecting));if(scene.current)observer.observe(scene.current);return()=>{document.removeEventListener('visibilitychange',update);observer.disconnect()}},[]);
 return <div className="christmas-scene" ref={scene} data-motion={!paused&&visible&&inView?'running':'paused'}>
 <svg className="christmas-ornaments" viewBox="0 0 320 310" fill="none" aria-hidden="true">
 <path d="M25 4H295" stroke="#73978a" strokeWidth="2"/>
 <g className="ornament-swing ornament-red"><path d="M72 4V91" stroke="#b9cfc1" strokeWidth="1.5"/><rect x="62" y="89" width="20" height="12" rx="3" fill="#f3bf64"/><circle cx="72" cy="140" r="43" fill="#c94a47"/><path d="M31 130H113M31 150H113" stroke="#f9dda0" strokeWidth="3"/><path d="M72 118V162M50 140H94M57 125L87 155M57 155L87 125" stroke="#fff2d5" strokeWidth="2"/></g>
 <g className="ornament-swing ornament-gold"><path d="M160 4V151" stroke="#b9cfc1" strokeWidth="1.5"/><rect x="149" y="149" width="22" height="13" rx="3" fill="#f8db93"/><circle cx="160" cy="208" r="51" fill="#f3bf64"/><path d="M160 172L169 197L194 208L169 218L160 244L150 218L126 208L150 197Z" fill="#8f2d38"/><circle cx="160" cy="208" r="6" fill="#fff2d5"/></g>
 <g className="ornament-swing ornament-green"><path d="M254 4V63" stroke="#b9cfc1" strokeWidth="1.5"/><rect x="245" y="61" width="18" height="11" rx="3" fill="#f3bf64"/><circle cx="254" cy="108" r="39" fill="#548679"/><path d="M220 91Q254 125 288 91M217 108Q254 142 291 108" stroke="#f6d58e" strokeWidth="3"/><circle cx="254" cy="88" r="4" fill="#fff2d5"/></g>
 <path d="M33 219V233M26 226H40M267 220V238M258 229H276" stroke="#d8ba76" strokeWidth="2" strokeLinecap="round"/>
 </svg>
 <button type="button" className="motion-toggle" aria-label={paused?resumeLabel:pauseLabel} title={paused?resumeLabel:pauseLabel} aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?<Play size={15}/>:<Pause size={15}/>}</button>
 </div>
}
