import { TESTIMONIALS } from '../data';
import { Star, Quote, Heart } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="bg-neutral-50 py-20 dark:bg-neutral-950 sm:py-32" id="testimonials">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            <Heart size={12} className="animate-pulse" />
            <span>Developer Consensus</span>
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            What High-Volume Teams Are Deploying
          </h2>
          <p className="text-lg text-neutral-500 dark:text-neutral-400">
            Read objective feedback from operations directors, indie builders, and infrastructure engineers running live cluster nodes globally.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              id={`testimonial-card-${idx}`}
              className="relative flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
            >
              {/* Card Body */}
              <div>
                {/* Stars Row */}
                <div className="flex items-center gap-1 text-amber-500 mb-4" aria-label={`Rating: ${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, sIdx) => (
                    <Star key={sIdx} size={15} fill="currentColor" />
                  ))}
                </div>

                {/* Quote Icon decorative */}
                <Quote className="absolute top-6 right-6 h-8 w-8 text-neutral-100 dark:text-neutral-800/60 pointer-events-none select-none" />

                <p className="text-sm text-neutral-600 dark:text-neutral-300 italic leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              {/* Card Footer: User Bio */}
              <div className="flex items-center gap-3 pt-4 border-t border-neutral-100 dark:border-neutral-800/80">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-neutral-100 dark:ring-neutral-800"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-sm font-bold text-neutral-900 dark:text-white">{t.name}</h4>
                  <p className="text-xs text-neutral-400 font-medium">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Trust Stat Grid */}
        <div className="mt-20 rounded-3xl border border-neutral-200 bg-white p-8 dark:border-neutral-800 dark:bg-neutral-900 shadow-sm max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center divide-y sm:divide-y-0 sm:divide-x divide-neutral-150 dark:divide-neutral-800">
            <div className="pt-6 sm:pt-0">
              <p className="text-4xl font-extrabold font-display text-neutral-900 dark:text-white font-mono">
                $12M+
              </p>
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mt-1.5">
                Manual Developer Cost Saved
              </p>
            </div>
            <div className="pt-6 sm:pt-0">
              <p className="text-4xl font-extrabold font-display text-neutral-900 dark:text-white font-mono">
                99.98%
              </p>
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mt-1.5">
                Observed Inbound SLA
              </p>
            </div>
            <div className="pt-6 sm:pt-0">
              <p className="text-4xl font-extrabold font-display text-neutral-900 dark:text-white font-mono">
                50M+
              </p>
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mt-1.5">
                Automated Actions Fired
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
