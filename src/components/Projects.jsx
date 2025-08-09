import { useEffect, useRef } from 'react';
import { skills } from '../data/skills';
export default function Projects() {
  const ref = useRef(null);
  useEffect(()=>{
    const anime = require('animejs/lib/anime.es.js');
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({ targets: '.proj-card', opacity: [0,1], translateY: [20,0], delay: anime.stagger(120), duration: 700, easing: 'easeOutExpo' });
    // icon spin + bounce
    anime({ targets: '.skill-icon', rotate: '1turn', loop: true, duration: 4000, easing: 'linear', delay: anime.stagger(200) });
  },[]);
  return (
    <section id='projects' className='snap-start min-h-screen flex items-center justify-center'>
      <div className='max-w-5xl px-6 w-full'>
        <h2 className='text-3xl font-bold text-white mb-6'>Projects & Experience</h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {skills.map(s => (
            <div key={s.id} className='proj-card p-6 rounded-2xl bg-white/6 border border-white/8'>
              <div className='flex items-center gap-4'>
                <div className='skill-icon p-3 rounded-lg bg-white/10'><s.Icon size={28} className='text-white'/></div>
                <div>
                  <h3 className='font-semibold text-white'>{s.name}</h3>
                  <p className='text-white/80 text-sm mt-1'>{s.level}</p>
                </div>
              </div>
              <p className='text-white/70 mt-4'>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
