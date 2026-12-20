import React from 'react';
import { Clock, MapPin, Plus, Zap } from 'lucide-react';
import { MENU_ITEMS, MenuItem, OUTLETS } from '../data/naskenData';
import { formatRM, getMenuItemDisclaimer } from '../utils/menuLogic';
import { MenuVisualArtwork } from './NaskenVisuals';
import { Breadcrumb } from './Breadcrumb';
import { RUSH_COMBOS } from '../data/rushCombos';
import { getRushComboSavings, toRushComboCartItem } from '../utils/rushComboLogic';

interface NaskenRushSectionProps {
  selectedOutletId: string;
  onSelectOutletId: (id: string) => void;
  onAddToCart: (item: MenuItem) => void;
  onOpenCart: () => void;
  onNavigateHome: () => void;
}

export function NaskenRushSection({
  selectedOutletId,
  onSelectOutletId,
  onAddToCart,
  onOpenCart,
  onNavigateHome,
}: NaskenRushSectionProps) {
  const rushOutlets = OUTLETS.filter((o) => o.hasNaskenRush);
  const rushItems = MENU_ITEMS.filter((i) => i.isRushExpress);
  const activeOutlet = rushOutlets.find((o) => o.id === selectedOutletId) ?? rushOutlets[0];

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-[#163828] text-white py-12">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 space-y-5">
          <Breadcrumb
            currentLabel="Nasken Rush"
            onNavigateHome={onNavigateHome}
            tone="dark"
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#F5B82E]">
                Express Coffee &amp; Grab-and-Go
              </p>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
              Nasken Rush
            </h1>
            <p className="text-sm md:text-base text-[#D6E1DA] max-w-2xl leading-relaxed">
              Short on time before a flight at LTSIP or heading into the office? Order
              ahead from our Nasken Rush express menu and pick up freshly brewed coffee
              and NCM Bakery pastries straight at the counter.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#112B1E] border border-white/15 rounded-2xl p-6 space-y-4">
            <label htmlFor="rush-outlet-select" className="block text-xs font-semibold text-[#F5B82E]">
              Choose Nasken Rush Pickup Outlet
            </label>
            <select
              id="rush-outlet-select"
              value={activeOutlet.id}
              onChange={(e) => onSelectOutletId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#163828] border border-white/20 text-sm text-white focus:outline-none focus:border-[#F5B82E]"
            >
              {rushOutlets.map((outlet) => (
                <option key={outlet.id} value={outlet.id}>
                  {outlet.name} ({outlet.state})
                </option>
              ))}
            </select>

            <div className="text-xs text-[#D6E1DA] space-y-1.5 pt-1">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#F5B82E] shrink-0" aria-hidden="true" />
                <span>{activeOutlet.address}</span>
              </p>
              <p className="flex items-center gap-2 tabular-nums">
                <Clock className="w-3.5 h-3.5 text-[#F5B82E] shrink-0" aria-hidden="true" />
                <span>Ready in ~10 mins · Open {activeOutlet.hours}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenCart}
              className="w-full py-2.5 px-4 rounded-lg bg-[#F5B82E] hover:bg-[#F7C752] text-[#17231C] font-bold text-xs transition-colors"
            >
              Review Express Pickup Bag
            </button>
          </div>
          </div>
        </div>
      </section>

      {/* Quick Combo Suggestions */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 pt-12 pb-4 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#DFD9CD] pb-4">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#B45309]">
              Fastest Way to Order
            </p>
            <h2 className="text-2xl font-bold text-[#17231C] mt-1">
              Quick Combo Suggestions
            </h2>
            <p className="text-sm text-[#4D5E53] mt-1">
              Curated grab-and-go pairings so you can decide in seconds.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#163828] shrink-0">
            <Zap className="w-4 h-4 text-[#D99B16]" aria-hidden="true" />
            <span>Save up to RM 5.50 per combo</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {RUSH_COMBOS.map((combo) => {
            const cartItem = toRushComboCartItem(combo);
            const disclaimer = getMenuItemDisclaimer(cartItem);
            const savings = getRushComboSavings(combo);

            return (
              <article
                key={combo.id}
                className="bg-white border border-[#DFD9CD] rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm hover:border-[#163828]/40 transition-colors"
              >
                <div>
                  <div
                    className={`grid h-36 border-b border-[#EFEAE0] gap-px bg-[#EFEAE0] ${
                      combo.items.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
                    }`}
                  >
                    {combo.items.map((comboItem) => (
                      <div
                        key={comboItem.id}
                        className="bg-white p-2 flex items-center justify-center overflow-hidden"
                      >
                        <img
                          src={comboItem.imageUrl}
                          alt={comboItem.label}
                          className="w-full h-full object-contain select-none"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-bold uppercase tracking-wide text-[#163828]">
                        {combo.occasion}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#5B6B61] tabular-nums shrink-0">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        {combo.prepTimeLabel}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-[#17231C] leading-snug">
                      {combo.name}
                    </h3>

                    <ul className="space-y-1 text-xs text-[#4D5E53]">
                      {combo.items.map((comboItem) => (
                        <li key={comboItem.id} className="flex items-start gap-1.5">
                          <span aria-hidden="true" className="text-[#D99B16] font-bold">
                            +
                          </span>
                          <span>{comboItem.label}</span>
                        </li>
                      ))}
                    </ul>

                    {disclaimer && (
                      <p className="text-[11px] text-[#4A3B31] leading-relaxed border-l-2 border-[#B5691E] pl-2 py-1 bg-[#F4EFE4] rounded-r">
                        {disclaimer}
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-4 pb-4 space-y-3">
                  <div className="flex items-baseline justify-between gap-2 pt-2 border-t border-[#EFEAE0]">
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="text-base font-extrabold text-[#163828]">
                        {formatRM(combo.comboPrice)}
                      </span>
                      <span className="text-xs text-[#7B867F] line-through">
                        {formatRM(combo.regularPrice)}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-[#B45309] tabular-nums">
                      Save {formatRM(savings)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddToCart(cartItem)}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#F5B82E] hover:bg-[#F7C752] text-[#17231C] text-xs font-bold transition-colors"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Add Combo</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Express Menu Grid */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-12 space-y-6">
        <div className="flex items-center justify-between border-b border-[#DFD9CD] pb-4">
          <div>
            <h2 className="text-2xl font-bold text-[#17231C]">Express Pickup Favourites</h2>
            <p className="text-sm text-[#4D5E53] mt-1">
              Prepared immediately for {activeOutlet.name}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#163828]">
            <Zap className="w-4 h-4 text-[#D99B16]" aria-hidden="true" />
            <span>10-Min Counter Ready</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rushItems.map((item) => {
            const disclaimer = getMenuItemDisclaimer(item);
            return (
              <article
                key={item.id}
                className="bg-white border border-[#DFD9CD] rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <MenuVisualArtwork
                      visual={item.visual}
                      imageUrl={item.imageUrl}
                      bakeryVisual={item.bakeryVisual}
                      title={item.name}
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-base font-bold text-[#17231C]">{item.name}</h3>
                      <span className="text-sm font-extrabold text-[#B45309] bg-[#FEF0C7] border border-[#F59E0B]/45 px-2.5 py-0.5 rounded-md tabular-nums shrink-0">
                        {formatRM(item.price)}
                      </span>
                    </div>
                    <p className="text-xs text-[#5B6B61] mt-1">{item.category}</p>
                    <p className="text-sm text-[#4D5E53] mt-2 leading-relaxed">
                      {item.description}
                    </p>
                    {disclaimer && (
                      <p className="mt-3 text-[11px] text-[#4A3B31] leading-relaxed border-l-2 border-[#B5691E] pl-2.5 py-1 bg-[#F4EFE4] rounded-r">
                        {disclaimer}
                      </p>
                    )}
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => onAddToCart(item)}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#163828] hover:bg-[#1F4A35] text-white text-xs font-semibold transition-colors"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Quick Add {item.name}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
