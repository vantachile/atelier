import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function HomeFeatured() {
  const containerRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLAnchorElement>(null);
  const card2Ref = useRef<HTMLAnchorElement>(null);
  const card3Ref = useRef<HTMLAnchorElement>(null);

  const wrap1Ref = useRef<HTMLDivElement>(null);
  const wrap2Ref = useRef<HTMLDivElement>(null);
  const wrap3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Only animate y-position, never start at opacity:0 to avoid
      // content being clipped by section overflow or GSAP not firing
      gsap.from([wrap1Ref.current, wrap2Ref.current, wrap3Ref.current],
        {
          y: 50,
          duration: 1.2,
          stagger: 0.15,
          ease: "power3.out",
          clearProps: "y",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 90%",
            once: true,
            invalidateOnRefresh: true,
          }
        }
      );

      if (window.innerWidth > 768) {
        gsap.to(card1Ref.current, {
          y: -80,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });

        gsap.to(card2Ref.current, {
          y: 40,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });

        gsap.to(card3Ref.current, {
          y: -120,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-20 px-8 md:px-16 bg-smoke">
      <div className="max-w-[1920px] mx-auto">
        <header className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-4xl md:text-5xl text-noir uppercase tracking-widest font-light">
            Selection<br/>Exclusive
          </h2>
          <a href="/collections" className="font-body text-xs uppercase tracking-widest text-noir/70 hover:text-noir transition-colors underline underline-offset-4 self-start md:self-auto">
            View all Collections
          </a>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16">
          <div ref={wrap1Ref} className="mt-0 md:mt-16">
            <a 
              ref={card1Ref}
              href="/products/silk-georgette-dress" 
              className="group block"
              data-cursor="text"
              data-cursor-text="View piece"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-linen mb-6">
                <img 
                  src="/assets/photo-1512436991641-6745cdb1723f.avif" 
                  alt="Silk Georgette Dress" 
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                />
              </div>
              <h3 className="font-body text-sm text-noir uppercase tracking-widest">Silk Georgette Dress</h3>
              <p className="font-body text-xs text-stone mt-2">$1,975</p>
            </a>
          </div>

          <div ref={wrap2Ref} className="mt-0 md:-mt-8">
            <a 
              ref={card2Ref}
              href="/products/wool-cashmere-coat" 
              className="group block"
              data-cursor="text"
              data-cursor-text="View piece"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-linen mb-6">
                <img 
                  src="/assets/photo-1539533018447-63fcce2678e3.avif" 
                  alt="Wool Cashmere Coat" 
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                />
              </div>
              <h3 className="font-body text-sm text-noir uppercase tracking-widest">Wool Cashmere Coat</h3>
              <p className="font-body text-xs text-stone mt-2">$2,565</p>
            </a>
          </div>

          <div ref={wrap3Ref} className="mt-0 md:mt-32">
            <a 
              ref={card3Ref}
              href="/products/pleated-wool-trousers" 
              className="group block"
              data-cursor="text"
              data-cursor-text="View piece"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-linen mb-6">
                <img 
                  src="/assets/photo-1509631179647-0177331693ae.avif" 
                  alt="Pleated Wool Trousers" 
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                />
              </div>
              <h3 className="font-body text-sm text-noir uppercase tracking-widest">Pleated Wool Trousers</h3>
              <p className="font-body text-xs text-stone mt-2">$770</p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
