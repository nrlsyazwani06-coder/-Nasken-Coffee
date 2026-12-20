import React, { useRef, useState } from 'react';
import {
  CalendarClock,
  CheckCircle2,
  Clock,
  MapPin,
  Minus,
  PackageCheck,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { OUTLETS } from '../data/naskenData';
import {
  BULK_ORDER_THRESHOLD,
  calculateOrderSummary,
  CartEntry,
  estimatePickupWaitTime,
  formatPickupClockRange,
  formatRM,
  formatScheduledPickupDate,
  getLocalDateInputValue,
  getPickupTimeSlots,
  isBulkOrder,
  PickupMode,
  validateScheduledPickup,
} from '../utils/menuLogic';

const PICKUP_TIME_SLOTS = getPickupTimeSlots();
const DEFAULT_PICKUP_SLOT = PICKUP_TIME_SLOTS[4] ?? PICKUP_TIME_SLOTS[0];

interface OrderBagDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: CartEntry[];
  onUpdateQty: (itemId: string, delta: number) => void;
  onClearCart: () => void;
  selectedOutletId: string;
  onSelectOutletId: (id: string) => void;
}

export function OrderBagDrawer({
  open,
  onClose,
  cart,
  onUpdateQty,
  onClearCart,
  selectedOutletId,
  onSelectOutletId,
}: OrderBagDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [locationConfirmOpen, setLocationConfirmOpen] = useState(false);
  const [pickupMode, setPickupMode] = useState<PickupMode>('asap');
  const [scheduleDate, setScheduleDate] = useState<string>(() => getLocalDateInputValue());
  const [scheduleSlot, setScheduleSlot] = useState<string>(DEFAULT_PICKUP_SLOT);
  const [bulkPreorder, setBulkPreorder] = useState(false);
  const [prepNote, setPrepNote] = useState('');
  const outletSelectRef = useRef<HTMLSelectElement | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    outletName: string;
    total: number;
    customerName: string;
    pickupMode: PickupMode;
    estimatedWaitLabel: string;
    readyClockRange: string;
    scheduledDateLabel?: string;
    scheduledSlot?: string;
    isBulkPreorder?: boolean;
    prepNote?: string;
  } | null>(null);

  if (!open) return null;

  const summary = calculateOrderSummary(cart);
  const estimatedWait = estimatePickupWaitTime(cart);
  const estimatedClockRange = estimatedWait ? formatPickupClockRange(estimatedWait) : null;
  const selectedOutlet = OUTLETS.find((o) => o.id === selectedOutletId) ?? OUTLETS[0];
  const todayIso = getLocalDateInputValue();
  const autoBulkDetected = isBulkOrder(cart);
  const effectiveBulkPreorder = pickupMode === 'scheduled' && (bulkPreorder || autoBulkDetected);
  const scheduledDateLabel = formatScheduledPickupDate(scheduleDate);
  const totalItemCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleSwitchToScheduled = () => {
    setPickupMode('scheduled');
    if (autoBulkDetected) {
      setBulkPreorder(true);
    }
    setFormError('');
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (pickupMode === 'scheduled') {
      const scheduleErr = validateScheduledPickup(scheduleDate, scheduleSlot);
      if (scheduleErr) {
        setFormError(scheduleErr);
        return;
      }
    }
    if (!customerName.trim()) {
      setFormError('Please enter your name for pickup.');
      return;
    }
    if (customerPhone.replace(/\D/g, '').length < 8) {
      setFormError('Please enter a valid phone number.');
      return;
    }
    setFormError('');
    setLocationConfirmOpen(true);
  };

  const handleProceedWithOrder = () => {
    const orderNumber = `NK-${Math.floor(1000 + Math.random() * 9000)}`;
    const waitSnapshot = estimatePickupWaitTime(cart);
    const trimmedNote = prepNote.trim();
    setLocationConfirmOpen(false);
    setConfirmedOrder({
      orderNumber,
      outletName: selectedOutlet.name,
      total: summary.total,
      customerName: customerName.trim(),
      pickupMode,
      estimatedWaitLabel: waitSnapshot?.durationLabel ?? '10–15 mins',
      readyClockRange: waitSnapshot
        ? formatPickupClockRange(waitSnapshot)
        : 'Ready shortly',
      scheduledDateLabel: pickupMode === 'scheduled' ? scheduledDateLabel : undefined,
      scheduledSlot: pickupMode === 'scheduled' ? scheduleSlot : undefined,
      isBulkPreorder: effectiveBulkPreorder,
      prepNote: pickupMode === 'scheduled' && trimmedNote ? trimmedNote : undefined,
    });
    setPrepNote('');
    setBulkPreorder(false);
    onClearCart();
  };

  const handleChangeLocation = () => {
    setLocationConfirmOpen(false);
    window.setTimeout(() => {
      outletSelectRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      outletSelectRef.current?.focus();
    }, 50);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Nasken Coffee Order Bag"
      className="fixed inset-0 z-50 bg-black/50 flex justify-end"
    >
      <div className="bg-[#FAF8F4] w-full max-w-md h-full flex flex-col border-l border-[#DFD9CD] shadow-2xl">
        <div className="px-6 py-4 bg-[#163828] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#F5B82E]" aria-hidden="true" />
            <h2 className="text-base font-bold">Your Nasken Order Bag</h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setLocationConfirmOpen(false);
              setConfirmedOrder(null);
              onClose();
            }}
            aria-label="Close Order Bag"
            className="p-1.5 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {confirmedOrder ? (
            <div className="bg-white border border-[#DFD9CD] rounded-xl p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-[#163828] font-bold text-sm">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                <span>Order {confirmedOrder.orderNumber} Confirmed</span>
              </div>
              <p className="text-sm text-[#394A40] leading-relaxed">
                Thank you, <span className="font-semibold">{confirmedOrder.customerName}</span>.
                {confirmedOrder.pickupMode === 'scheduled' ? (
                  <>
                    {' '}
                    Your scheduled pickup order at{' '}
                    <span className="font-semibold">{confirmedOrder.outletName}</span> is locked
                    in for our baristas to prepare on time.
                  </>
                ) : (
                  <>
                    {' '}
                    Your pickup order at{' '}
                    <span className="font-semibold">{confirmedOrder.outletName}</span> is being
                    freshly prepared.
                  </>
                )}
              </p>
              {confirmedOrder.pickupMode === 'scheduled' ? (
                <div className="bg-[#EDF3EE] border border-[#CFE0D2] rounded-lg p-3.5 space-y-2">
                  <div className="flex items-start gap-2.5">
                    <CalendarClock
                      className="w-4 h-4 text-[#163828] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-xs leading-relaxed">
                      <p className="font-bold text-[#163828]">
                        Scheduled Pickup: {confirmedOrder.scheduledDateLabel}
                      </p>
                      <p className="text-[#394A40] tabular-nums">{confirmedOrder.scheduledSlot}</p>
                    </div>
                  </div>
                  {confirmedOrder.isBulkPreorder && (
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#9A5B04] bg-[#FEF0C7] border border-[#F5D082] rounded-md px-2.5 py-1 w-fit">
                      <PackageCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Bulk Pre-Order</span>
                    </div>
                  )}
                  {confirmedOrder.prepNote && (
                    <p className="text-xs text-[#394A40] pt-1.5 border-t border-[#CFE0D2]">
                      <span className="font-semibold text-[#163828]">Barista note:</span>{' '}
                      {confirmedOrder.prepNote}
                    </p>
                  )}
                </div>
              ) : (
                <div className="bg-[#EDF3EE] border border-[#CFE0D2] rounded-lg p-3.5 flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#163828] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-xs leading-relaxed">
                    <p className="font-bold text-[#163828]">
                      Estimated Pickup Time: {confirmedOrder.estimatedWaitLabel}
                    </p>
                    <p className="text-[#394A40] tabular-nums">
                      Ready around {confirmedOrder.readyClockRange}
                    </p>
                  </div>
                </div>
              )}
              <div className="pt-3 border-t border-[#DFD9CD] flex items-center justify-between text-sm font-bold text-[#17231C]">
                <span>Total Paid at Counter</span>
                <span className="tabular-nums">{formatRM(confirmedOrder.total)}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  onClose();
                }}
                className="w-full py-2.5 rounded-lg bg-[#163828] text-white text-xs font-semibold"
              >
                Done
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="text-center py-14 space-y-3">
              <p className="text-base font-bold text-[#17231C]">Your order bag is empty</p>
              <p className="text-sm text-[#5B6B61]">
                Add coffee, Matcha Latte, NCM Bakery pastries, or crispy drumwings from our menu.
              </p>
            </div>
          ) : (
            <>
              <div>
                <label
                  htmlFor="bag-outlet-select"
                  className="block text-xs font-semibold text-[#314137] mb-1.5"
                >
                  Pickup Outlet
                </label>
                <select
                  ref={outletSelectRef}
                  id="bag-outlet-select"
                  value={selectedOutletId}
                  onChange={(e) => onSelectOutletId(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#D4CBB8] rounded-lg text-[#17231C] focus:outline-none focus:ring-2 focus:ring-[#163828]"
                >
                  {OUTLETS.map((outlet) => (
                    <option key={outlet.id} value={outlet.id}>
                      {outlet.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#314137]">When to Pickup</p>
                <div
                  role="radiogroup"
                  aria-label="Pickup timing option"
                  className="grid grid-cols-2 gap-1.5 p-1 bg-[#EFEAE0] border border-[#DFD9CD] rounded-xl"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={pickupMode === 'asap'}
                    onClick={() => {
                      setPickupMode('asap');
                      setFormError('');
                    }}
                    className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-bold transition-colors ${
                      pickupMode === 'asap'
                        ? 'bg-[#163828] text-white shadow-sm'
                        : 'text-[#394A40] hover:bg-white/60'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Pickup Now</span>
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={pickupMode === 'scheduled'}
                    onClick={handleSwitchToScheduled}
                    className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-bold transition-colors ${
                      pickupMode === 'scheduled'
                        ? 'bg-[#163828] text-white shadow-sm'
                        : 'text-[#394A40] hover:bg-white/60'
                    }`}
                  >
                    <CalendarClock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Schedule / Pre-Order</span>
                  </button>
                </div>

                {autoBulkDetected && pickupMode === 'asap' && (
                  <div className="bg-[#FEF7E0] border border-[#F2CF78] rounded-xl p-3 flex items-start justify-between gap-3">
                    <div className="space-y-0.5 text-xs text-[#6B4203]">
                      <p className="font-bold">
                        Large order detected ({totalItemCount} items)
                      </p>
                      <p className="leading-snug">
                        Orders of {BULK_ORDER_THRESHOLD}+ items are best pre-ordered so our
                        baristas can prepare everything on time.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleSwitchToScheduled}
                      className="shrink-0 px-2.5 py-1.5 rounded-lg bg-[#163828] text-white text-[11px] font-bold hover:bg-[#1E4B36] transition-colors"
                    >
                      Schedule for Later
                    </button>
                  </div>
                )}

                {pickupMode === 'scheduled' && (
                  <div className="bg-white border border-[#DFD9CD] rounded-xl p-4 space-y-3.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="bag-schedule-date"
                          className="block text-xs font-semibold text-[#314137] mb-1"
                        >
                          Pickup Date
                        </label>
                        <input
                          id="bag-schedule-date"
                          type="date"
                          min={todayIso}
                          value={scheduleDate}
                          onChange={(e) => {
                            setScheduleDate(e.target.value);
                            setFormError('');
                          }}
                          className="w-full px-3 py-2 text-xs bg-[#FAF8F4] border border-[#D4CBB8] rounded-lg text-[#17231C] focus:outline-none focus:ring-2 focus:ring-[#163828] tabular-nums"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="bag-schedule-slot"
                          className="block text-xs font-semibold text-[#314137] mb-1"
                        >
                          Time Slot
                        </label>
                        <select
                          id="bag-schedule-slot"
                          value={scheduleSlot}
                          onChange={(e) => {
                            setScheduleSlot(e.target.value);
                            setFormError('');
                          }}
                          className="w-full px-3 py-2 text-xs bg-[#FAF8F4] border border-[#D4CBB8] rounded-lg text-[#17231C] focus:outline-none focus:ring-2 focus:ring-[#163828] tabular-nums"
                        >
                          {PICKUP_TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <label
                      htmlFor="bag-bulk-preorder"
                      className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[#FAF8F4] border border-[#E4DDD0] cursor-pointer"
                    >
                      <input
                        id="bag-bulk-preorder"
                        type="checkbox"
                        checked={bulkPreorder || autoBulkDetected}
                        disabled={autoBulkDetected}
                        onChange={(e) => setBulkPreorder(e.target.checked)}
                        className="mt-0.5 h-4 w-4 accent-[#163828] rounded"
                      />
                      <span className="text-xs leading-snug">
                        <span className="block font-bold text-[#17231C]">
                          Bulk / Event Pre-Order
                        </span>
                        <span className="text-[#5B6B61]">
                          {autoBulkDetected
                            ? `Auto-enabled for ${totalItemCount} items so our barista can prepare in time.`
                            : 'Let our barista prepare large orders ahead of time.'}
                        </span>
                      </span>
                    </label>

                    <div>
                      <label
                        htmlFor="bag-prep-note"
                        className="block text-xs font-semibold text-[#314137] mb-1"
                      >
                        Barista Prep Note{' '}
                        <span className="font-normal text-[#5B6B61]">(Optional)</span>
                      </label>
                      <textarea
                        id="bag-prep-note"
                        rows={2}
                        maxLength={200}
                        value={prepNote}
                        onChange={(e) => setPrepNote(e.target.value)}
                        placeholder="e.g., Less sweet, pack drinks separately, office meeting"
                        className="w-full px-3 py-2 text-xs bg-[#FAF8F4] border border-[#D4CBB8] rounded-lg text-[#17231C] focus:outline-none focus:ring-2 focus:ring-[#163828] resize-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              <ul className="divide-y divide-[#E4DDD0] bg-white border border-[#DFD9CD] rounded-xl px-4">
                {cart.map(({ item, quantity }) => (
                  <li key={item.id} className="py-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#17231C] truncate">{item.name}</p>
                      <p className="text-xs text-[#5B6B61] tabular-nums">
                        {formatRM(item.price)} each
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label={`Decrease ${item.name} quantity`}
                        className="w-7 h-7 rounded-md border border-[#D4CBB8] flex items-center justify-center text-[#17231C] hover:bg-[#EFE8D8]"
                      >
                        {quantity === 1 ? (
                          <Trash2 className="w-3.5 h-3.5" />
                        ) : (
                          <Minus className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <span className="w-6 text-center text-xs font-bold tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label={`Increase ${item.name} quantity`}
                        className="w-7 h-7 rounded-md border border-[#D4CBB8] flex items-center justify-center text-[#17231C] hover:bg-[#EFE8D8]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {pickupMode === 'scheduled' ? (
                <div className="bg-[#EDF3EE] border border-[#CFE0D2] rounded-xl p-4 flex items-start gap-3">
                  <CalendarClock
                    className="w-4 h-4 text-[#163828] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-xs font-bold uppercase tracking-wide text-[#163828]">
                        Scheduled Pickup
                      </p>
                      {effectiveBulkPreorder && (
                        <span className="text-[10px] font-bold uppercase tracking-wide text-[#9A5B04] bg-[#FEF0C7] border border-[#F5D082] rounded px-1.5 py-0.5">
                          Bulk Pre-Order
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-[#17231C] tabular-nums">
                      {scheduledDateLabel} · {scheduleSlot}
                    </p>
                    <p className="text-[11px] text-[#394A40]">
                      Freshly prepared ahead of your chosen pickup window.
                    </p>
                  </div>
                </div>
              ) : (
                estimatedWait &&
                estimatedClockRange && (
                  <div className="bg-[#EDF3EE] border border-[#CFE0D2] rounded-xl p-4 flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#163828] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <p className="text-xs font-bold uppercase tracking-wide text-[#163828]">
                          Estimated Waiting Time
                        </p>
                        <span className="text-sm font-extrabold text-[#163828] tabular-nums">
                          {estimatedWait.durationLabel}
                        </span>
                      </div>
                      <p className="text-xs text-[#394A40] mt-1 tabular-nums">
                        Est. pickup around {estimatedClockRange} after confirming your order.
                      </p>
                    </div>
                  </div>
                )
              )}

              <div className="bg-white border border-[#DFD9CD] rounded-xl p-4 space-y-2 text-sm">
                <div className="flex justify-between text-[#4D5E53]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatRM(summary.subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#4D5E53]">
                  <span>SST (6%)</span>
                  <span className="tabular-nums">{formatRM(summary.sst)}</span>
                </div>
                <div className="flex justify-between font-bold text-[#17231C] pt-2 border-t border-[#E4DDD0]">
                  <span>Total</span>
                  <span className="tabular-nums">{formatRM(summary.total)}</span>
                </div>
              </div>

              <form onSubmit={handleCheckout} noValidate className="space-y-3">
                <div>
                  <label
                    htmlFor="bag-customer-name"
                    className="block text-xs font-semibold text-[#314137] mb-1"
                  >
                    Pickup Name
                  </label>
                  <input
                    id="bag-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3 py-2 text-sm bg-white border border-[#D4CBB8] rounded-lg"
                  />
                </div>
                <div>
                  <label
                    htmlFor="bag-customer-phone"
                    className="block text-xs font-semibold text-[#314137] mb-1"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="bag-customer-phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="01X-XXX XXXX"
                    className="w-full px-3 py-2 text-sm bg-white border border-[#D4CBB8] rounded-lg"
                  />
                </div>
                {formError && <p className="text-xs text-[#A61919]">{formError}</p>}
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-[#F5B82E] hover:bg-[#F7C752] text-[#17231C] font-bold text-sm transition-colors"
                >
                  {pickupMode === 'scheduled'
                    ? `Confirm Pre-Order · ${formatRM(summary.total)}`
                    : `Confirm Pickup Order · ${formatRM(summary.total)}`}
                </button>
              </form>
            </>
          )}
        </div>
      </div>

      {locationConfirmOpen && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="confirm-location-title"
          aria-describedby="confirm-location-desc"
          className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="bg-white border border-[#DFD9CD] rounded-2xl shadow-2xl w-full max-w-sm p-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#FEF0C7] text-[#B45309] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3
                  id="confirm-location-title"
                  className="text-base font-extrabold text-[#17231C] leading-snug"
                >
                  Confirm Pickup Location
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLocationConfirmOpen(false)}
                aria-label="Close location confirmation"
                className="p-1 rounded-md text-[#5B6B61] hover:bg-[#F7F5F0]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p id="confirm-location-desc" className="text-xs text-[#4D5E53] leading-relaxed">
              Please double-check your selected outlet before proceeding with payment so
              you don&apos;t accidentally order to the wrong branch.
            </p>

            <div className="bg-[#FAF8F4] border border-[#DFD9CD] rounded-xl p-4 space-y-1.5">
              <p className="text-sm font-bold text-[#163828]">{selectedOutlet.name}</p>
              <p className="text-xs text-[#4D5E53] leading-relaxed">
                {selectedOutlet.address}
              </p>
              <p className="text-xs text-[#5B6B61] tabular-nums">
                Open {selectedOutlet.hours}
              </p>
              {pickupMode === 'scheduled' ? (
                <div className="pt-2 border-t border-[#E4DDD0] space-y-1">
                  <p className="text-xs font-semibold text-[#163828] tabular-nums">
                    Scheduled: {scheduledDateLabel} · {scheduleSlot}
                  </p>
                  {effectiveBulkPreorder && (
                    <p className="text-[11px] font-bold text-[#9A5B04]">
                      Bulk Pre-Order ({totalItemCount} items)
                    </p>
                  )}
                  {prepNote.trim() && (
                    <p className="text-[11px] text-[#4D5E53]">
                      Note: {prepNote.trim()}
                    </p>
                  )}
                </div>
              ) : (
                estimatedWait &&
                estimatedClockRange && (
                  <p className="text-xs font-semibold text-[#163828] pt-1 border-t border-[#E4DDD0] tabular-nums">
                    Est. pickup: {estimatedWait.durationLabel} ({estimatedClockRange})
                  </p>
                )
              )}
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleProceedWithOrder}
                className="w-full py-3 rounded-lg bg-[#F5B82E] hover:bg-[#F7C752] text-[#17231C] font-bold text-sm transition-colors"
              >
                Proceed to Payment · {formatRM(summary.total)}
              </button>
              <button
                type="button"
                onClick={handleChangeLocation}
                className="w-full py-2.5 rounded-lg border border-[#163828]/30 hover:border-[#163828] text-[#163828] font-semibold text-sm bg-white hover:bg-[#FAF8F4] transition-colors"
              >
                Change Location
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
