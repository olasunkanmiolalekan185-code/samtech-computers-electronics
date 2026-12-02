import { Check } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/samtechData';

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-24">
      <div className="mx-auto grid w-[min(1160px,92%)] grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="mb-3 text-sm font-semibold text-[#60aaff]">
            About our company
          </p>
          <h2 className="font-display text-balance text-[clamp(1.75rem,3vw,2.35rem)] leading-tight font-bold tracking-tight text-white">
            We believe every device deserves the right solution.
          </h2>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#9aa9bd]">
            Samtech Computers &amp; Electronics is a technology service business
            in Lagos, Nigeria, focused on helping individuals and businesses
            solve their phone, computer, and electronics problems.
          </p>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#9aa9bd]">
            Our goal is to deliver professional attention, dependable repairs,
            and a clear, honest customer experience from initial inspection to
            collection.
          </p>
          <div className="mt-8">
            <a
              href="#order"
              className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg bg-[#1685ff] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#0868d5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1685ff]"
            >
              Work With Us
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-xl border border-white/10 bg-[#101a2b] p-7 sm:p-9">
            <h3 className="font-display text-xl font-bold text-white">
              Why choose Samtech?
            </h3>
            <p className="mt-2 text-sm text-[#9aa9bd]">
              Practical standards we uphold on every repair and consultation.
            </p>

            <ul className="mt-6 divide-y divide-white/10">
              {WHY_CHOOSE_ITEMS.map((reason) => (
                <li
                  key={reason}
                  className="flex items-center gap-3.5 py-3.5 text-sm font-medium text-[#eaf2ff] first:pt-0 last:pb-0 sm:text-base"
                >
                  <Check
                    className="h-4 w-4 shrink-0 text-[#60aaff]"
                    aria-hidden="true"
                  />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
