import { Star } from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';

export function Testimonials() {
  const { config } = useRestaurant();

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-brand-ivory text-brand-charcoal py-20 md:py-24 border-b border-brand-beige"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-6">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-gold-deep mb-3">
            {config.testimonials.eyebrow}
          </p>
          <h2
            id="testimonials-heading"
            className="font-editorial text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.1] tracking-tight text-brand-charcoal"
            style={{ textWrap: 'balance' }}
          >
            {config.testimonials.heading}
          </h2>
        </div>

        <p className="text-xs text-brand-charcoal/70 pb-6 border-b border-brand-beige mb-10">
          {config.testimonials.demoNotice}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-brand-beige">
          {config.testimonials.items.map((item, idx) => (
            <article
              key={item.id}
              className={`flex flex-col justify-between gap-6 ${
                idx === 0
                  ? 'md:pr-8'
                  : idx === 1
                    ? 'md:px-8'
                    : 'md:pl-8'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div
                    className="inline-flex items-center gap-1 text-brand-gold-deep"
                    aria-label={`Illustrative rating: ${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-3.5 h-3.5 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-brand-charcoal/60 tabular-nums">
                    Illustrative {item.rating}.0 / 5
                  </span>
                </div>

                <blockquote className="font-editorial text-xl sm:text-2xl leading-relaxed text-brand-charcoal">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="pt-4 border-t border-brand-beige/80">
                <p className="text-sm font-semibold text-brand-charcoal">{item.guestName}</p>
                <p className="text-xs text-brand-charcoal/65 mt-0.5">{item.visitContext}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
