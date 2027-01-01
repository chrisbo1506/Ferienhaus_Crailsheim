import React from 'react';
import { House, type LucideIcon } from 'lucide-react';
import { gsap, useMotion } from '@/lib/motion';

export interface Stop {
  distance: string;
  places: { name: string; icon: LucideIcon }[];
}

const STEP = 104;
const TOP = 76;
const x = (i: number) => (i % 2 ? 62 : 18);

/** Der Weg vom Haus zu den Zielen der Umgebung. Die Straße füllt sich beim Scrollen. */
const Route: React.FC<{ stops: Stop[] }> = ({ stops }) => {
  const ref = useMotion<HTMLDivElement>((root) => {
    const road = root.querySelector<SVGPathElement>('[data-road]')!;
    const sun = root.querySelector('[data-sun]');
    const length = road.getTotalLength();
    const trigger = { trigger: root, start: 'top 70%', end: 'bottom 65%', scrub: true };
    gsap.fromTo(
      road,
      { strokeDashoffset: 1 },
      {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: trigger,
        onUpdate() {
          const { x: cx, y: cy } = road.getPointAtLength(length * this.progress());
          gsap.set(sun, { attr: { cx, cy }, autoAlpha: 1 });
        },
      },
    );
    root.querySelectorAll('[data-stop]').forEach((stop) => {
      gsap.from(stop, {
        opacity: 0.35,
        x: 24,
        duration: 0.5,
        ease: 'power3.out',
        scrollTrigger: { trigger: stop, start: 'top 72%', toggleActions: 'play none none reverse' },
      });
    });
  }, [stops.length]);

  const points = stops.map((_, i) => [x(i + 1), TOP + STEP * i + STEP / 2]);
  let d = `M40 40`;
  let [px, py] = [40, 40];
  points.forEach(([nx, ny]) => {
    const mid = (py + ny) / 2;
    d += ` C${px} ${mid} ${nx} ${mid} ${nx} ${ny}`;
    [px, py] = [nx, ny];
  });
  const height = TOP + STEP * stops.length;

  return (
    <div ref={ref} className="relative" style={{ height }}>
      <svg width="80" height={height} className="absolute left-0 top-0 overflow-visible" aria-hidden="true" fill="none" strokeLinecap="round">
        <path d={d} stroke="var(--sage-deep)" strokeWidth="14" />
        <path data-road="" d={d} stroke="var(--leaf)" strokeWidth="14" pathLength={1} strokeDasharray="1 1" />
        <path d={d} stroke="#fff" strokeWidth="1.5" strokeDasharray="7 9" />
        {points.map(([cx, cy]) => (
          <circle key={cy} cx={cx} cy={cy} r="11" fill="#fff" stroke="var(--leaf)" strokeWidth="4" />
        ))}
        {/* Die Sonne zeigt, wie weit der Weg schon ist */}
        <circle data-sun="" cx="40" cy="40" r="17" fill="var(--sun)" stroke="var(--leaf)" strokeWidth="4" className="invisible" />
      </svg>
      <span className="absolute left-0 top-0 grid h-14 w-20 place-items-center rounded-2xl bg-leaf text-white" aria-hidden="true">
        <House size={30} />
      </span>
      <ol className="absolute inset-x-0 pl-[90px] sm:pl-32" style={{ top: TOP }}>
        {stops.map((stop) => (
          <li key={stop.distance} data-stop="" className="flex items-center gap-3 sm:gap-8" style={{ height: STEP }}>
            <span className="w-[5.25rem] shrink-0 whitespace-nowrap font-['Young_Serif',serif] text-[1.4rem] leading-none text-leaf sm:w-44 sm:text-[2.6rem]">
              {stop.distance}
            </span>
            <span className="min-w-0 space-y-1 text-[0.95rem] leading-snug [overflow-wrap:anywhere] sm:text-lg">
              {stop.places.map(({ name, icon: Icon }) => (
                <span key={name} className="flex items-start gap-2">
                  <Icon size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                  {name}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Route;
