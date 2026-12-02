import { WORK_SHOWCASE } from '../data/samtechData';
import { ResilientImage } from './ResilientImage';

export function WorkSection() {
  return (
    <section
      id="work"
      className="border-y border-white/10 bg-[#0c1525] py-20 lg:py-24"
    >
      <div className="mx-auto w-[min(1160px,92%)]">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold text-[#60aaff]">
            Our portfolio
          </p>
          <h2 className="font-display text-balance text-[clamp(1.75rem,3vw,2.35rem)] leading-tight font-bold tracking-tight text-white">
            Our work speaks for us.
          </h2>
          <p className="mt-3 text-base text-[#9aa9bd]">
            A closer look at our repair bench projects, component-level
            diagnostics, and completed hardware solutions.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {WORK_SHOWCASE.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-xl border border-white/10 bg-[#101a2b] transition-colors duration-200 hover:border-[#1685ff]/50"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#080e1b]">
                <ResilientImage
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101a2b]/65 via-transparent to-transparent" />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-[#9aa9bd]">
                  <span className="font-medium text-[#60aaff]">
                    {item.discipline}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.focus}</span>
                </div>

                <h3 className="font-display mt-2 text-lg font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#9aa9bd]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
