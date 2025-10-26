
import React, { useEffect } from 'react';
import anime from 'animejs';
import '../styles.css';
export default function Background(){ useEffect(()=>{ const els = document.querySelectorAll('.bg-shape'); anime({ targets: els, translateY: [window.innerHeight + 200, -200], opacity: [1,0], duration: (el,i)=> 9000 + i*500, easing: 'linear', loop: true, delay: (el,i)=> i*200 }); },[]); return (<><div className='gradient absolute inset-0 -z-10'></div><div className='shapes absolute inset-0 -z-10 pointer-events-none'>{Array.from({length:18}).map((_,i)=>{ const size = 20 + (i%6)*12; const left=(i*13)%92; const style={left: left+'%', width: size+'px', height: size+'px', borderRadius: i%3===0? '50%':'8px'}; return <div key={i} className='bg-shape' style={style}></div>})}</div></>); }
