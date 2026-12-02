import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  SERVICES,
  type ServiceCategory,
  type ServiceOptionValue,
} from '../data/samtechData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceOptionValue) => void;
}

const FILTER_OPTIONS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'repairs', label: 'Device Repairs' },
  { id: 'solutions', label: 'Accessories & Training' },
];

function getBentoSpanClass(filter: ServiceCategory, index: number): string {
  if (filter !== 'all') {
    return 'md:col-span-3';
  }
  // Asymmetric bento rhythm across 6 cards:
  // Row 1: 4 + 2, Row 2: 2 + 4, Row 3: 3 + 3
  const spans = [
    'md:col-span-4',
    'md:col-span-2',
    'md:col-span-2',
    'md:col-span-4',
    'md:col-span-3',
    'md:col-span-3',
  ];
  return spans[index] ?? 'md:col-span-3';
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [filter, setFilter] = useState<ServiceCategory>('all');

  const visibleServices =
    filter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === filter);

  return (
    <section id="services" className="py-20 lg:py-24">
      <div className="mx-auto w-[min(1160px,92%)]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold text-[#60aaff]">
              What we do
            </p>
            <h2 className="font-display text-balance text-[clamp(1.75rem,3vw,2.35rem)] leading-tight font-bold tracking-tight text-white">
              Our professional services
            </h2>
            <p className="mt-3 text-base text-[#9aa9bd]">
              Explore our technology and repair services. Select any service to
              pre-fill your enquiry below.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter services by category"
            className="inline-flex w-fit shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-[#0c1525] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(option.id)}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1685ff] ${
                    isActive
                      ? 'bg-[#1685ff] text-white'
                      : 'text-[#9aa9bd] hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-6">
          {visibleServices.map((service, index) => (
            <article
              key={service.id}
              className={`${getBentoSpanClass(
                filter,
                index,
              )} flex flex-col justify-between rounded-xl border border-white/10 bg-[#101a2b] p-6 transition-colors duration-200 hover:border-[#1685ff]/60 sm:p-7`}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9aa9bd]">
                  <span className="font-mono font-medium tabular-nums text-[#60aaff]">
                    {service.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{service.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{service.scopeLabel}</span>
                </div>

                <h3 className="font-display mt-3 text-xl font-bold text-white">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#9aa9bd]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectService(service.optionValue)}
                  className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#63adff] transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1685ff]"
                >
                  <span>{service.actionLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
