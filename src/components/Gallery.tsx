import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';
import { EditorialImage } from './EditorialImage';

export function Gallery() {
  const { config } = useRestaurant();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const items = config.gallery.items;

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-brand-white text-brand-charcoal py-20 md:py-28 border-b border-brand-beige"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-gold-deep mb-3">
            {config.gallery.eyebrow}
          </p>
          <h2
            id="gallery-heading"
            className="font-editorial text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.1] tracking-tight text-brand-charcoal mb-3"
            style={{ textWrap: 'balance' }}
          >
            {config.gallery.heading}
          </h2>
          <p className="text-sm sm:text-base text-brand-charcoal/72 leading-relaxed">
            {config.gallery.intro}
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 auto-rows-[240px] md:auto-rows-[260px] gap-4 sm:gap-5">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View larger image: ${item.title}`}
              className={`group relative overflow-hidden bg-brand-beige text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-charcoal ${item.spanClass}`}
            >
              <EditorialImage
                src={item.image}
                alt={item.imageAlt}
                fallbackTitle={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/85 via-brand-charcoal/15 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-200"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4 text-brand-white sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 sm:group-focus-visible:opacity-100 sm:group-focus-visible:translate-y-0 transition-all duration-200">
                <div>
                  <span className="block text-[11px] font-semibold tracking-wider uppercase text-brand-gold">
                    {item.category}
                  </span>
                  <span className="font-editorial text-xl font-medium leading-tight">
                    {item.title}
                  </span>
                </div>
                <span className="w-9 h-9 inline-flex items-center justify-center border border-brand-white/40 bg-brand-charcoal/50 shrink-0">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-brand-charcoal/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
          onClick={closeLightbox}
        >
          {/* Lightbox Top Bar */}
          <div
            className="flex items-center justify-between text-brand-ivory"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-xs tracking-wider uppercase">
              <span className="text-brand-gold font-semibold">{activeItem.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-brand-beige/80">
                {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                {String(items.length).padStart(2, '0')}
              </span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="w-11 h-11 inline-flex items-center justify-center border border-brand-white/25 text-brand-white hover:bg-brand-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Active Image Container */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous gallery image"
              className="hidden sm:inline-flex w-11 h-11 items-center justify-center border border-brand-white/25 bg-brand-charcoal/70 text-brand-white hover:bg-brand-gold hover:text-brand-charcoal transition-colors mr-4 shrink-0"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="max-h-[72vh] max-w-5xl w-full h-full flex items-center justify-center overflow-hidden">
              <EditorialImage
                src={activeItem.image}
                alt={activeItem.imageAlt}
                fallbackTitle={activeItem.title}
                className="max-h-[72vh] w-auto max-w-full object-contain"
              />
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next gallery image"
              className="hidden sm:inline-flex w-11 h-11 items-center justify-center border border-brand-white/25 bg-brand-charcoal/70 text-brand-white hover:bg-brand-gold hover:text-brand-charcoal transition-colors ml-4 shrink-0"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Caption & Mobile Controls */}
          <div
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-brand-ivory max-w-5xl mx-auto w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-brand-white">
                {activeItem.title}
              </h3>
              <p className="text-sm text-brand-beige/80 mt-1">{activeItem.caption}</p>
            </div>

            <div className="flex sm:hidden items-center gap-3">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="min-h-11 flex-1 inline-flex items-center justify-center gap-1 border border-brand-white/25 px-4 text-xs uppercase tracking-wider"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="min-h-11 flex-1 inline-flex items-center justify-center gap-1 border border-brand-white/25 px-4 text-xs uppercase tracking-wider"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
