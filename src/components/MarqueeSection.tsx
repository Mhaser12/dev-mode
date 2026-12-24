export function MarqueeSection() {
  const primaryItems = Array.from({ length: 6 }, (_, i) => i);
  const secondaryItems = Array.from({ length: 6 }, (_, i) => i);

  return (
    <section
      id="marquee"
      aria-label="DEV//MODE manifesto marquee"
      className="overflow-x-clip border-b border-[#262626]"
    >
      {/* Strip 1: Electric lime high-energy belt scrolling left */}
      <div className="marquee-shell overflow-hidden border-b border-[#090909] bg-[#C6FF00] py-4 md:py-5">
        <div className="marquee-track-left flex items-center">
          {primaryItems.map((idx) => (
            <div key={`a-${idx}`} className="flex items-center whitespace-nowrap pr-10">
              <span className="font-display text-[clamp(2.8rem,6.5vw,5.4rem)] font-black uppercase leading-none tracking-[0.01em] text-[#090909]">
                DESIGN.
              </span>
              <span className="px-4 font-display text-[clamp(2.8rem,6.5vw,5.4rem)] font-black uppercase leading-none tracking-[0.01em] text-stroke-dark">
                DEVELOP.
              </span>
              <span className="font-display text-[clamp(2.8rem,6.5vw,5.4rem)] font-black uppercase leading-none tracking-[0.01em] text-[#090909]">
                DEPLOY.
              </span>
              <span className="px-4 font-display text-[clamp(2.8rem,6.5vw,5.4rem)] font-black uppercase leading-none tracking-[0.01em] text-stroke-dark">
                REPEAT.
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Strip 2: Dark obsidian belt scrolling right, pauses on hover */}
      <div className="marquee-shell marquee-shell-pause overflow-hidden bg-[#090909] py-4 md:py-5">
        <div className="marquee-track-right flex items-center">
          {secondaryItems.map((idx) => (
            <div key={`b-${idx}`} className="flex items-center whitespace-nowrap pr-8">
              <span className="font-display text-[clamp(2rem,4vw,3.4rem)] font-extrabold uppercase leading-none tracking-[0.03em] text-[#F5F3EE]">
                FRONTEND ENGINEERING
              </span>
              <span aria-hidden="true" className="mx-5 text-2xl text-[#FF4D00]">
                ✳
              </span>
              <span className="font-display text-[clamp(2rem,4vw,3.4rem)] font-extrabold uppercase leading-none tracking-[0.03em] text-stroke-light">
                BACKEND SYSTEMS
              </span>
              <span aria-hidden="true" className="mx-5 text-2xl text-[#C6FF00]">
                ✳
              </span>
              <span className="font-display text-[clamp(2rem,4vw,3.4rem)] font-extrabold uppercase leading-none tracking-[0.03em] text-[#F5F3EE]">
                CREATIVE DEVELOPMENT
              </span>
              <span aria-hidden="true" className="mx-5 text-2xl text-[#FF4D00]">
                ✳
              </span>
              <span className="font-display text-[clamp(2rem,4vw,3.4rem)] font-extrabold uppercase leading-none tracking-[0.03em] text-stroke-lime">
                FULL STACK
              </span>
              <span aria-hidden="true" className="mx-5 text-2xl text-[#F5F3EE]">
                ✳
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
