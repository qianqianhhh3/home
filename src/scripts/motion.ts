import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// Preserve the URLs published by the former desktop/mobile versions.
const legacy: Record<string, string> = {
  '#favorites': '/archive/', '#favoritePage': '/archive/', '#mobileFavoritePage': '/archive/',
  '#archive': '/archive/', '#about': '/about/', '#aboutPage': '/about/', '#mobileAboutPage': '/about/',
  '#skills': '/about/#skills', '#skillPage': '/about/#skills', '#mobileSkillPage': '/about/#skills',
  '#welcomePage': '/', '#mobileWelcomePage': '/',
};
if (location.pathname === '/' && legacy[location.hash]) location.replace(legacy[location.hash]);

const motion = gsap.matchMedia();
motion.add('(prefers-reduced-motion: no-preference)', () => {
  const title = document.querySelector('.hero-letters');
  if (title) {
    // A brief opening reveal; the title remains fully readable after it settles.
    const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } });
    entrance.from(title, { y: 38, opacity: 0, duration: .72 })
      .from('.hero-identity', { y: 14, opacity: 0, duration: .58 }, '-=.38')
      .from('.hero-bottom', { y: 12, opacity: 0, duration: .5 }, '-=.34');
    const stage = document.querySelector('.hero-stage');
    if (stage) {
      gsap.to('.hero-letters', {
        yPercent: -8, ease: 'none',
        scrollTrigger: { trigger: stage, start: 'top top', end: 'bottom top', scrub: .55 },
      });
      gsap.to('.signal-art', {
        yPercent: 5, ease: 'none',
        scrollTrigger: { trigger: stage, start: 'top top', end: 'bottom top', scrub: .55 },
      });
    }
  } else {
    gsap.from('.page-intro .page-title', { y: 22, opacity: 0, duration: .55, ease: 'power3.out' });
  }
  for (const el of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
    if (el.getBoundingClientRect().top < innerHeight - 25) continue;
    gsap.from(el, {
      y: 22, opacity: 0, duration: .65, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 94%', once: true },
    });
  }
});
