import { ArrowRight } from 'lucide-react';
import { COMMITMENTS, HERO_WORKSHOP_IMAGE } from '../data/samtechData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_at_80%_25%,rgba(22,133,255,0.16),transparent_50%),linear-gradient(125deg,#080e1b_0%,#0c1729_100%)] py-16 lg:py-24"
    >
      <div className="mx-auto w-[min(1160px,92%)]">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="mb-4 flex flex-wrap items-center gap-2 text-sm font-medium text-[#60aaff]">
              <span>Computers &amp; Electronics</span>
              <span aria-hidden="true" className="text-[#9aa9bd]">
                ·
              </span>
              <span className="text-[#9aa9bd]">Lagos, Nigeria</span>
            </div>

            <h1 className="font-display text-balance text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.1] font-extrabold tracking-tight text-white">
              Technology deserves{' '}
              <span className="text-[#1685ff]">expert care.</span>
            </h1>

            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#9aa9bd] sm:text-[17px]">
              Welcome to Samtech Computers &amp; Electronics. We provide
              professional device repair and technology solutions you can depend
              on.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#order"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#1685ff] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0868d5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1685ff]"
              >
                <span>Request a Service</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#work"
                className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg border border-white/15 bg-transparent px-6 py-3 text-sm font-semibold text-[#eaf2ff] transition-colors duration-150 hover:border-white/30 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1685ff]"
              >
                Explore Our Work
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-white/10 bg-[#101a2b] sm:min-h-[360px]">
              <ResilientImage
                src={HERO_WORKSHOP_IMAGE}
                alt="Samtech Computers and Electronics repair workbench with microscope, laptop, and smartphone board diagnostics"
                fallbackTitle="Samtech Diagnostics Workbench"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080e1b] via-[#080e1b]/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="font-display text-lg font-bold text-white sm:text-xl">
                  Your trusted technology partner.
                </p>
                <p className="mt-1.5 max-w-[46ch] text-sm leading-relaxed text-[#c5d0df]">
                  From phone repairs to computer and electronics solutions, we
                  are ready to help you get your devices working again.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3 lg:mt-16">
          {COMMITMENTS.map((item) => (
            <div key={item.index} className="flex flex-col gap-1.5">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-sm font-medium tabular-nums text-[#60aaff]">
                  {item.index}
                </span>
                <h2 className="font-display text-base font-bold text-white">
                  {item.title}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-[#9aa9bd]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
