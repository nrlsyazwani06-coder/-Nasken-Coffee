import React, { useState } from 'react';
import { Clock, MapPin, Phone, Search, ShoppingBag, Zap } from 'lucide-react';
import { OUTLETS, Outlet } from '../data/naskenData';
import { filterOutlets, StateFilter } from '../utils/outletLogic';
import { Breadcrumb } from './Breadcrumb';

interface OutletSectionProps {
  selectedOutletId: string;
  onSelectOutletForOrder: (outlet: Outlet) => void;
  onNavigateHome: () => void;
}

const STATES: StateFilter[] = ['All', 'Kelantan', 'Terengganu', 'Pahang'];

export function OutletSection({
  selectedOutletId,
  onSelectOutletForOrder,
  onNavigateHome,
}: OutletSectionProps) {
  const [stateFilter, setStateFilter] = useState<StateFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [rushOnly, setRushOnly] = useState(false);

  const visibleOutlets = filterOutlets(OUTLETS, stateFilter, searchQuery, rushOnly);

  return (
    <div>
      <section className="bg-[#163828] text-white py-12">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8">
          <Breadcrumb
            currentLabel="Outlet"
            onNavigateHome={onNavigateHome}
            tone="dark"
            className="mb-5"
          />
          <p className="text-xs font-semibold tracking-wider uppercase text-[#F5B82E]">
            36+ Branches Across East Coast Malaysia
          </p>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mt-2">
            Find Your Nearest Outlet
          </h1>
          <p className="text-sm md:text-base text-[#D6E1DA] mt-3 max-w-2xl">
            From our Kota Bharu flagship and LTSIP Airport (Cawangan Ke-36) to Setiu,
            Jeli, Kuala Terengganu, and Kuantan.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 md:px-8 py-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EAE4D7] rounded-xl">
            {STATES.map((state) => {
              const active = stateFilter === state;
              return (
                <button
                  key={state}
                  type="button"
                  onClick={() => setStateFilter(state)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#163828] text-white'
                      : 'text-[#314137] hover:text-[#163828]'
                  }`}
                >
                  {state === 'All' ? 'All States' : state}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-[#5B6B61] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="outlet-search" className="sr-only">
                Search outlets
              </label>
              <input
                id="outlet-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search branch, Setiu, Jeli, Airport..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#D4CBB8] rounded-lg text-[#17231C] placeholder:text-[#728278] focus:outline-none focus:border-[#163828]"
              />
            </div>

            <button
              type="button"
              onClick={() => setRushOnly((prev) => !prev)}
              aria-pressed={rushOnly}
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                rushOnly
                  ? 'bg-[#F5B82E] border-[#E0A31A] text-[#17231C]'
                  : 'bg-white border-[#D4CBB8] text-[#314137] hover:border-[#163828]'
              }`}
            >
              <Zap className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Nasken Rush Lane</span>
            </button>
          </div>
        </div>

        <p className="text-xs text-[#5B6B61] tabular-nums">
          Showing {visibleOutlets.length} featured East Coast outlets
        </p>

        {visibleOutlets.length === 0 ? (
          <div className="bg-white border border-[#DFD9CD] rounded-2xl p-10 text-center space-y-3">
            <p className="text-base font-bold text-[#17231C]">No outlets match your filter</p>
            <button
              type="button"
              onClick={() => {
                setStateFilter('All');
                setSearchQuery('');
                setRushOnly(false);
              }}
              className="px-4 py-2 rounded-lg bg-[#163828] text-white text-xs font-semibold"
            >
              Reset Outlet Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleOutlets.map((outlet) => {
              const isSelected = outlet.id === selectedOutletId;
              return (
                <article
                  key={outlet.id}
                  className={`bg-white rounded-xl p-6 flex flex-col justify-between gap-5 border ${
                    isSelected ? 'border-[#163828] ring-1 ring-[#163828]' : 'border-[#DFD9CD]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#5B6B61]">
                      <span>
                        {outlet.state} · {outlet.district}
                      </span>
                      {outlet.branchNumber && (
                        <span className="font-mono tabular-nums font-medium text-[#163828]">
                          Cawangan #{outlet.branchNumber}
                        </span>
                      )}
                    </div>

                    <h2 className="text-lg font-bold text-[#17231C] leading-snug">
                      {outlet.name}
                    </h2>

                    {outlet.highlight && (
                      <p className="text-xs font-medium text-[#6E4427]">{outlet.highlight}</p>
                    )}

                    <div className="space-y-2 pt-2 text-sm text-[#4D5E53]">
                      <p className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-[#163828] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{outlet.address}</span>
                      </p>
                      <p className="flex items-center gap-2 tabular-nums">
                        <Clock className="w-4 h-4 text-[#163828] shrink-0" aria-hidden="true" />
                        <span>{outlet.hours}</span>
                      </p>
                      <p className="flex items-center gap-2 tabular-nums">
                        <Phone className="w-4 h-4 text-[#163828] shrink-0" aria-hidden="true" />
                        <span>{outlet.phone}</span>
                      </p>
                    </div>

                    <div className="pt-2 text-xs text-[#5B6B61]">
                      <span>Halal Certified</span>
                      {outlet.hasNcmBakery && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span>NCM Bakery</span>
                        </>
                      )}
                      {outlet.hasNaskenRush && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span className="font-semibold text-[#163828]">Nasken Rush</span>
                        </>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectOutletForOrder(outlet)}
                    className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'bg-[#F5B82E] text-[#17231C]'
                        : 'bg-[#163828] hover:bg-[#1F4A35] text-white'
                    }`}
                  >
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {isSelected ? 'Selected for Pickup — Browse Menu' : 'Order Pickup Here'}
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
