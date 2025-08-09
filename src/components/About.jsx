import { useEffect, useRef } from 'react';
export default function About() {
  const ref = useRef(null);
  useEffect(()=>{
    const anime = require('animejs/lib/anime.es.js');
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    anime({ targets: ref.current, opacity: [0,1], translateY: [30,0], duration: 900, easing: 'easeOutExpo' });
  },[]);
  return (
    <section className='snap-start min-h-screen flex items-center justify-center'>
      <div className='max-w-3xl text-center px-6' ref={ref}>
        <h2 className='text-3xl font-bold text-white mb-4'>About Me</h2>
        <p className='text-white/90'>I focus on building reliable delivery pipelines, automating infrastructure with Terraform, and running containerized workloads on Kubernetes and AWS. I love documenting processes and mentoring junior engineers.</p>
      </div>
    </section>
  )
}
