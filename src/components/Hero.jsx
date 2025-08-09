import { useEffect, useRef } from 'react';
import { socials } from '../data/socials';
import { makeTimeline } from '../utils/motion';
export default function Hero() {
  const titleRef = useRef(null);
  const avatarRef = useRef(null);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const anime = require('animejs/lib/anime.es.js');
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) { if (avatarRef.current) avatarRef.current.style.opacity = 1; return; }
    const tl = makeTimeline({ autoplay: true });
    // per-char animate
    const title = titleRef.current;
    const text = "Hi, I'm Feroz — DevOps Engineer";
    title.innerHTML = text.split('').map((c,i)=>`<span class='char' style='display:inline-block'>${c}</span>`).join('');
    tl.add({ targets: title.querySelectorAll('.char'), translateY: [40,0], opacity: [0,1], delay: anime.stagger(30) });
    tl.add({ targets: avatarRef.current, scale: [0.9,1], opacity: [0,1], duration: 800, easing: 'easeOutElastic(1,.7)' }, '-=400');
  }, []);
  return (
    <section className='snap-start h-screen flex items-center justify-center'>
      <div className='container mx-auto px-6 lg:px-20 flex flex-col lg:flex-row items-center gap-12'>
        <div className='flex-1 text-left'>
          <h1 ref={titleRef} className='text-4xl md:text-5xl font-extrabold text-white'></h1>
          <p className='mt-4 text-white/90 max-w-xl'>I build scalable, automated cloud infrastructure — CI/CD, containers, and IaC.</p>
          <div className='mt-6 flex items-center gap-4'>
            <a href='#projects' className='inline-flex items-center gap-3 bg-white/10 text-white px-5 py-3 rounded-2xl'>Explore projects</a>
            <div className='flex items-center gap-3'>
              {socials.map(s => (
                <a key={s.id} href={s.url} target='_blank' rel='noreferrer' className='p-3 rounded-full bg-white/10 hover:bg-white/20 transition' title={s.id}>
                  <s.Icon size={20} className='text-white'/>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className='flex-1 flex items-center justify-center'>
          <div ref={avatarRef} className='w-64 h-64 rounded-3xl bg-white/8 border border-white/10 flex items-center justify-center overflow-hidden'>
            <svg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'>
              <defs><linearGradient id='g' x1='0' x2='1'><stop offset='0' stop-color='#fff' stop-opacity='0.12'/><stop offset='1' stop-color='#fff' stop-opacity='0.06'/></linearGradient></defs>
              <rect width='200' height='200' rx='24' fill='url(#g)' />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
