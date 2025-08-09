import { useEffect, useRef } from 'react';
import { socials } from '../data/socials';
export default function Contact() {
  const ref = useRef(null);
  useEffect(()=>{
    const anime = require('animejs/lib/anime.es.js');
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    anime({ targets: ref.current, opacity: [0,1], translateY: [30,0], duration: 800, easing: 'easeOutExpo' });
  },[]);
  return (
    <section className='snap-start min-h-screen flex items-center justify-center'>
      <div ref={ref} className='max-w-2xl text-center px-6'>
        <h2 className='text-3xl font-bold text-white mb-4'>Contact</h2>
        <p className='text-white/90'>Email: <a className='underline' href='mailto:feroz@example.com'>feroz@example.com</a></p>
        <div className='mt-6 flex items-center justify-center gap-4'>
          {socials.map(s => (
            <a key={s.id} href={s.url} target='_blank' rel='noreferrer' className='p-3 rounded-full bg-white/10 hover:bg-white/20 transition'>
              <s.Icon size={20} className='text-white'/>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
