import { useMemo, useState } from 'react';
import { Minus, Plus, Search, ShoppingBag, X } from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';
import { DietaryType, MenuCategory } from '../types/restaurant';
import { formatCurrency } from '../utils/formatters';
import { DietaryMark } from './DietaryMark';
import { EditorialImage } from './EditorialImage';

type DietaryFilter = 'all' | DietaryType;

export function Menu() {
  const {
    config,
    addToCart,
    updateQuantity,
    getItemQuantity,
    totalItems,
    subtotal,
    setIsCartOpen,
  } = useRestaurant();

  const [activeCategory, setActiveCategory] = useState<'All' | MenuCategory>('All');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return config.menu.items.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesDietary =
        dietaryFilter === 'all' || item.dietary === dietaryFilter;
      const matchesQuery =
        query === '' ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesDietary && matchesQuery;
    });
  }, [config.menu.items, activeCategory, dietaryFilter, searchQuery]);

  const resetFilters = () => {
    setActiveCategory('All');
    setDietaryFilter('all');
    setSearchQuery('');
  };

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-brand-ivory text-brand-charcoal py-20 md:py-28 border-b border-brand-beige"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-gold-deep mb-3">
              {config.menu.eyebrow}
            </p>
            <h2
              id="menu-heading"
              className="font-editorial text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.1] tracking-tight text-brand-charcoal mb-3"
              style={{ textWrap: 'balance' }}
            >
              {config.menu.heading}
            </h2>
            <p className="text-sm sm:text-base text-brand-charcoal/75 leading-relaxed">
              {config.menu.intro}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="self-start lg:self-auto min-h-11 inline-flex items-center gap-3 px-5 py-3 bg-brand-charcoal text-brand-ivory text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 hover:bg-brand-charcoal/85 transition-colors focus-visible:outline-2 focus-visible:outline-brand-gold-deep"
          >
            <ShoppingBag className="w-4 h-4 text-brand-gold" aria-hidden="true" />
            <span className="tabular-nums">
              Order Bag ({totalItems})
              {totalItems > 0 && ` · ${formatCurrency(subtotal, config.menu.currencySymbol)}`}
            </span>
          </button>
        </div>

        {/* Demo Content Notice */}
        <p className="text-xs text-brand-charcoal/65 pb-6 border-b border-brand-beige mb-8">
          {config.menu.demoNotice}
        </p>

        {/* Controls Bar: Search & Dietary Filter */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-brand-charcoal/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="menu-search" className="sr-only">
              Search dishes or ingredients
            </label>
            <input
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes, ingredients, or cuisine..."
              className="w-full min-h-11 pl-10 pr-10 py-2.5 bg-brand-white border border-brand-beige text-sm text-brand-charcoal placeholder:text-brand-charcoal/45 focus:outline-none focus:border-brand-charcoal"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear dish search"
                onClick={() => setSearchQuery('')}
                className="w-9 h-9 inline-flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 text-brand-charcoal/60 hover:text-brand-charcoal"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Dietary Filter Buttons */}
          <div
            role="group"
            aria-label="Filter by dietary preference"
            className="inline-flex items-center bg-brand-white border border-brand-beige p-1 self-start"
          >
            {(
              [
                { value: 'all', label: 'All Dishes' },
                { value: 'veg', label: 'Veg Only' },
                { value: 'non-veg', label: 'Non-Veg' },
              ] as { value: DietaryFilter; label: string }[]
            ).map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={dietaryFilter === option.value}
                onClick={() => setDietaryFilter(option.value)}
                className={`min-h-9 px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  dietaryFilter === option.value
                    ? 'bg-brand-charcoal text-brand-white'
                    : 'text-brand-charcoal/75 hover:text-brand-charcoal'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 border-b border-brand-beige"
        >
          {config.menu.categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-10 px-4 py-2 text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-brand-gold-deep ${
                  isActive
                    ? 'bg-brand-charcoal text-brand-ivory'
                    : 'bg-brand-white text-brand-charcoal/75 border border-brand-beige hover:border-brand-charcoal/40 hover:text-brand-charcoal'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between gap-4 mb-6 text-xs text-brand-charcoal/65">
          <span className="tabular-nums">
            Showing {filteredItems.length} of {config.menu.items.length} sample dishes
          </span>
          {(activeCategory !== 'All' || dietaryFilter !== 'all' || searchQuery !== '') && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-brand-gold-deep hover:text-brand-charcoal underline underline-offset-4"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Dish Grid or Empty State */}
        {filteredItems.length === 0 ? (
          <div className="bg-brand-white border border-brand-beige p-12 text-center">
            <h3 className="font-editorial text-2xl font-medium text-brand-charcoal mb-2">
              No matching dishes found
            </h3>
            <p className="text-sm text-brand-charcoal/70 mb-6">
              Try clearing your search keyword or switching to another culinary category.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-11 px-6 py-2.5 bg-brand-charcoal text-brand-ivory text-xs font-semibold tracking-wider uppercase hover:bg-brand-gold-deep transition-colors"
            >
              Show All Dishes
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.map((item) => {
              const qty = getItemQuantity(item.id);
              const badgeText = item.isBestseller
                ? 'Bestseller'
                : item.isChefSpecial
                  ? "Chef's Special"
                  : null;

              return (
                <article
                  key={item.id}
                  className="bg-brand-white border border-brand-beige flex flex-col sm:flex-row overflow-hidden transition-colors duration-200 hover:border-brand-gold"
                >
                  <div className="sm:w-44 md:w-48 shrink-0 aspect-[4/3] sm:aspect-auto bg-brand-beige overflow-hidden">
                    <EditorialImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackTitle={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex-1 p-5 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2 text-xs text-brand-charcoal/65">
                          <DietaryMark dietary={item.dietary} />
                          <span aria-hidden="true">·</span>
                          <span>{item.category}</span>
                        </div>
                        {badgeText && (
                          <span className="text-[11px] font-semibold tracking-wider uppercase text-brand-gold-deep">
                            {badgeText}
                          </span>
                        )}
                      </div>

                      <h3 className="font-editorial text-2xl font-medium text-brand-charcoal leading-snug mb-1.5">
                        {item.name}
                      </h3>

                      <p className="text-sm text-brand-charcoal/72 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-brand-beige flex items-center justify-between gap-3">
                      <span className="text-base font-semibold text-brand-charcoal tabular-nums">
                        {formatCurrency(item.priceInr, config.menu.currencySymbol)}
                      </span>

                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => addToCart(item)}
                          className="min-h-10 px-4 py-2 bg-brand-charcoal text-brand-ivory text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 hover:bg-brand-gold-deep transition-colors"
                        >
                          Add to Order
                        </button>
                      ) : (
                        <div className="inline-flex items-center border border-brand-charcoal bg-brand-ivory">
                          <button
                            type="button"
                            aria-label={`Remove one ${item.name}`}
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-9 h-9 inline-flex items-center justify-center text-brand-charcoal hover:bg-brand-beige transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Add one more ${item.name}`}
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-9 h-9 inline-flex items-center justify-center text-brand-charcoal hover:bg-brand-beige transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
