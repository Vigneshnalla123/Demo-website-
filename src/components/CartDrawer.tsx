import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useRestaurant } from '../context/RestaurantContext';
import { buildWhatsAppUrl, formatCurrency, scrollToSection } from '../utils/formatters';
import { DietaryMark } from './DietaryMark';
import { EditorialImage } from './EditorialImage';

export function CartDrawer() {
  const {
    config,
    cart,
    totalItems,
    subtotal,
    taxAmount,
    total,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartFeedback,
  } = useRestaurant();

  const [customerName, setCustomerName] = useState('');
  const [fulfillmentType, setFulfillmentType] = useState<'pickup' | 'delivery'>('pickup');
  const [orderNotes, setOrderNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  const orderSummaryText = [
    `Hello ${config.brand.name},`,
    `I would like to place an online order enquiry:`,
    '',
    ...cart.map(
      ({ item, quantity }) =>
        `• ${quantity}x ${item.name} (${formatCurrency(
          item.priceInr * quantity,
          config.menu.currencySymbol
        )})`
    ),
    '',
    `Subtotal: ${formatCurrency(subtotal, config.menu.currencySymbol)}`,
    `${config.ordering.taxLabel}: ${formatCurrency(taxAmount, config.menu.currencySymbol)}`,
    `Estimated Total: ${formatCurrency(total, config.menu.currencySymbol)}`,
    `Preference: ${fulfillmentType === 'pickup' ? 'Self-Pickup Enquiry' : 'Delivery Enquiry'}`,
    customerName.trim() ? `Name: ${customerName.trim()}` : null,
    orderNotes.trim() ? `Notes: ${orderNotes.trim()}` : null,
    '',
    'Please confirm availability and preparation time.',
  ]
    .filter((line) => line !== null)
    .join('\n');

  const whatsappOrderUrl = buildWhatsAppUrl(
    config.contact.whatsappNumber,
    orderSummaryText
  );

  const handleCopySummary = async () => {
    if (!navigator.clipboard || cart.length === 0) return;
    try {
      await navigator.clipboard.writeText(orderSummaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Accessible Feedback Banner when item added */}
      {cartFeedback && !isCartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-5 z-30 bg-brand-charcoal text-brand-ivory border border-brand-gold/50 px-4 py-2.5 text-xs shadow-lg max-w-xs"
        >
          {cartFeedback}
        </div>
      )}

      {/* Compact Floating Bag Button (only shown when items exist, well under 15% mobile height) */}
      {totalItems > 0 && !isCartOpen && (
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          aria-label={`Open order enquiry bag with ${totalItems} items`}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 min-h-12 inline-flex items-center gap-3 px-5 py-3 bg-brand-charcoal text-brand-ivory border border-brand-gold/60 shadow-xl hover:bg-brand-charcoal/92 transition-colors focus-visible:outline-2 focus-visible:outline-brand-gold"
        >
          <ShoppingBag className="w-4 h-4 text-brand-gold" aria-hidden="true" />
          <span className="text-xs font-semibold tracking-wider uppercase tabular-nums">
            Order Bag ({totalItems}) · {formatCurrency(total, config.menu.currencySymbol)}
          </span>
        </button>
      )}

      {/* Slide-Over Order Bag Drawer */}
      {isCartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
          className="fixed inset-0 z-50 flex justify-end bg-brand-charcoal/65 backdrop-blur-xs"
          onClick={() => setIsCartOpen(false)}
        >
          <div
            className="w-full max-w-md bg-brand-ivory text-brand-charcoal h-full flex flex-col border-l border-brand-beige"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="px-6 py-5 bg-brand-white border-b border-brand-beige flex items-center justify-between gap-4">
              <div>
                <h2
                  id="cart-drawer-title"
                  className="font-editorial text-2xl font-semibold text-brand-charcoal"
                >
                  {config.ordering.heading}
                </h2>
                <p className="text-xs text-brand-charcoal/65 tabular-nums">
                  {totalItems} {totalItems === 1 ? 'dish' : 'dishes'} selected
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close order bag"
                className="w-11 h-11 inline-flex items-center justify-center border border-brand-beige text-brand-charcoal hover:bg-brand-ivory transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Enquiry Disclaimer */}
            <div className="px-6 py-3 bg-brand-beige/65 border-b border-brand-beige text-xs text-brand-charcoal/85 leading-relaxed">
              {config.ordering.enquiryNotice}
            </div>

            {/* Cart Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {cart.length === 0 ? (
                <div className="py-12 text-center space-y-4">
                  <ShoppingBag
                    className="w-8 h-8 text-brand-gold-deep mx-auto"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-editorial text-2xl font-medium text-brand-charcoal">
                      Your order bag is empty
                    </h3>
                    <p className="text-sm text-brand-charcoal/70 mt-1">
                      Explore our signature dishes or digital menu to prepare a WhatsApp
                      order enquiry.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      scrollToSection('#menu');
                    }}
                    className="min-h-11 px-6 py-2.5 bg-brand-charcoal text-brand-ivory text-xs font-semibold tracking-wider uppercase hover:bg-brand-gold-deep transition-colors"
                  >
                    Browse Digital Menu
                  </button>
                </div>
              ) : (
                <>
                  <ul className="divide-y divide-brand-beige">
                    {cart.map(({ item, quantity }) => (
                      <li key={item.id} className="py-4 first:pt-0 flex gap-4">
                        <div className="w-20 h-16 bg-brand-beige shrink-0 overflow-hidden">
                          <EditorialImage
                            src={item.image}
                            alt={item.imageAlt}
                            fallbackTitle={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <DietaryMark dietary={item.dietary} showLabel={false} />
                              <h3 className="font-editorial text-lg font-medium text-brand-charcoal leading-snug mt-0.5">
                                {item.name}
                              </h3>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              aria-label={`Remove ${item.name} from order bag`}
                              className="w-8 h-8 inline-flex items-center justify-center text-brand-charcoal/55 hover:text-[#991B1B] transition-colors shrink-0"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-3">
                            <div className="inline-flex items-center border border-brand-charcoal/30 bg-brand-white">
                              <button
                                type="button"
                                aria-label={`Decrease quantity of ${item.name}`}
                                onClick={() => updateQuantity(item.id, -1)}
                                className="w-8 h-8 inline-flex items-center justify-center hover:bg-brand-beige/50"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-semibold tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                aria-label={`Increase quantity of ${item.name}`}
                                onClick={() => updateQuantity(item.id, 1)}
                                className="w-8 h-8 inline-flex items-center justify-center hover:bg-brand-beige/50"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="text-sm font-semibold text-brand-charcoal tabular-nums">
                              {formatCurrency(
                                item.priceInr * quantity,
                                config.menu.currencySymbol
                              )}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Order Enquiry Preferences */}
                  <div className="pt-4 border-t border-brand-beige space-y-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setFulfillmentType('pickup')}
                        aria-pressed={fulfillmentType === 'pickup'}
                        className={`flex-1 min-h-9 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider border ${
                          fulfillmentType === 'pickup'
                            ? 'bg-brand-charcoal text-brand-ivory border-brand-charcoal'
                            : 'bg-brand-white text-brand-charcoal border-brand-beige'
                        }`}
                      >
                        Self-Pickup
                      </button>
                      <button
                        type="button"
                        onClick={() => setFulfillmentType('delivery')}
                        aria-pressed={fulfillmentType === 'delivery'}
                        className={`flex-1 min-h-9 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider border ${
                          fulfillmentType === 'delivery'
                            ? 'bg-brand-charcoal text-brand-ivory border-brand-charcoal'
                            : 'bg-brand-white text-brand-charcoal border-brand-beige'
                        }`}
                      >
                        Delivery Enquiry
                      </button>
                    </div>

                    <div>
                      <label htmlFor="cart-customer-name" className="sr-only">
                        Your Name
                      </label>
                      <input
                        id="cart-customer-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Your name (optional)"
                        className="w-full min-h-10 px-3.5 py-2 bg-brand-white border border-brand-beige text-xs text-brand-charcoal focus:outline-none focus:border-brand-charcoal"
                      />
                    </div>

                    <div>
                      <label htmlFor="cart-order-notes" className="sr-only">
                        Order notes or delivery area
                      </label>
                      <input
                        id="cart-order-notes"
                        type="text"
                        value={orderNotes}
                        onChange={(e) => setOrderNotes(e.target.value)}
                        placeholder={
                          fulfillmentType === 'delivery'
                            ? 'Neighborhood / dietary notes (optional)'
                            : 'Preferred pickup time or allergies (optional)'
                        }
                        className="w-full min-h-10 px-3.5 py-2 bg-brand-white border border-brand-beige text-xs text-brand-charcoal focus:outline-none focus:border-brand-charcoal"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Drawer Footer Totals & Actions */}
            {cart.length > 0 && (
              <div className="px-6 py-5 bg-brand-white border-t border-brand-beige space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-brand-charcoal/75">
                    <span>Subtotal</span>
                    <span className="tabular-nums">
                      {formatCurrency(subtotal, config.menu.currencySymbol)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-brand-charcoal/75">
                    <span>{config.ordering.taxLabel}</span>
                    <span className="tabular-nums">
                      {formatCurrency(taxAmount, config.menu.currencySymbol)}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-brand-beige flex items-center justify-between font-semibold text-base text-brand-charcoal">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">
                      {formatCurrency(total, config.menu.currencySymbol)}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={whatsappOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-12 inline-flex items-center justify-center gap-2 bg-brand-charcoal text-brand-ivory px-5 py-3 text-xs font-semibold tracking-wider uppercase hover:bg-brand-gold-deep transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-brand-gold" aria-hidden="true" />
                    <span>Send Order Enquiry via WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="min-h-10 inline-flex items-center gap-1.5 text-xs font-medium text-brand-charcoal/75 hover:text-brand-charcoal"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#15803D]" />
                          <span>Order copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy order summary</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={clearCart}
                      className="min-h-10 text-xs font-semibold text-[#991B1B] hover:underline underline-offset-4"
                    >
                      Clear Cart
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
