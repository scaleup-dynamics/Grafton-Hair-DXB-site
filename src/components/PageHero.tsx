import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  image: string;
}

export function PageHero({ eyebrow, title, subtitle, image }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[46vh] items-end overflow-hidden bg-onyx pt-32 sm:min-h-[54vh] lg:min-h-[60vh]">
      <img
        src={image}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/40 to-onyx/20" />
      <div className="relative mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6 sm:pb-16">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-champagne">
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={200}>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
              {subtitle}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
