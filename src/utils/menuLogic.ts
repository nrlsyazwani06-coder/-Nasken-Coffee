import { MenuCategory, MenuItem } from '../data/naskenData';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

export interface OrderSummary {
  subtotal: number;
  sst: number;
  total: number;
  itemCount: number;
}

export function filterMenuItems(
  items: MenuItem[],
  category: 'All' | MenuCategory,
  searchQuery: string,
  rushOnly = false
): MenuItem[] {
  const q = searchQuery.trim().toLowerCase();
  return items.filter((item) => {
    if (category !== 'All' && item.category !== category) {
      return false;
    }
    if (rushOnly && !item.isRushExpress) {
      return false;
    }
    if (q.length > 0) {
      const hay = `${item.name} ${item.tagline} ${item.description}`.toLowerCase();
      if (!hay.includes(q)) {
        return false;
      }
    }
    return true;
  });
}

export function addToCart(cart: CartEntry[], item: MenuItem): CartEntry[] {
  const existing = cart.find((entry) => entry.item.id === item.id);
  if (existing) {
    return cart.map((entry) =>
      entry.item.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
    );
  }
  return [...cart, { item, quantity: 1 }];
}

export function updateCartQuantity(
  cart: CartEntry[],
  itemId: string,
  delta: number
): CartEntry[] {
  return cart
    .map((entry) =>
      entry.item.id === itemId ? { ...entry, quantity: entry.quantity + delta } : entry
    )
    .filter((entry) => entry.quantity > 0);
}

export function calculateOrderSummary(cart: CartEntry[]): OrderSummary {
  const subtotal = Number(
    cart.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0).toFixed(2)
  );
  const sst = Number((subtotal * 0.06).toFixed(2));
  const total = Number((subtotal + sst).toFixed(2));
  const itemCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  return { subtotal, sst, total, itemCount };
}

export function formatRM(amount: number): string {
  return `RM ${amount.toFixed(2)}`;
}

export const DRINK_DISCLAIMER =
  'Disclaimer : Contains a small amount of caffeine & dairy ingredients. kindly consume at your own risk';

export function getMenuItemDisclaimer(
  item: Pick<MenuItem, 'name' | 'category'>
): string | null {
  if (item.category !== 'Coffee & Matcha' && item.category !== '1L Bottle') {
    return null;
  }
  return /\b(latte|matcha|frappe|mocha)\b/i.test(item.name) ? DRINK_DISCLAIMER : null;
}

export function requiresDisclaimerBeforeAdd(
  item: Pick<MenuItem, 'name' | 'category'>
): boolean {
  return getMenuItemDisclaimer(item) !== null;
}

export interface EstimatedWaitTime {
  minMinutes: number;
  maxMinutes: number;
  durationLabel: string;
  hasKitchenFood: boolean;
}

export function estimatePickupWaitTime(cart: CartEntry[]): EstimatedWaitTime | null {
  if (cart.length === 0) return null;

  let hasDrink = false;
  let hasFood = false;
  let hasBakery = false;
  let hasBottle = false;
  let totalQty = 0;

  for (const { item, quantity } of cart) {
    if (quantity <= 0) continue;
    totalQty += quantity;
    if (item.category === 'Food') {
      hasFood = true;
    } else if (item.category === 'Coffee & Matcha') {
      hasDrink = true;
    } else if (item.category === '1L Bottle') {
      hasBottle = true;
    } else {
      hasBakery = true;
    }
  }

  if (totalQty === 0) return null;

  let baseMinutes = 5;
  if (hasFood) {
    baseMinutes = 12;
  } else if (hasDrink) {
    baseMinutes = 7;
  } else if (hasBottle) {
    baseMinutes = 6;
  } else if (hasBakery) {
    baseMinutes = 5;
  }

  const extraItemsBuffer = Math.min(20, Math.max(0, totalQty - 1) * 2);
  const categoryCount = [hasFood, hasDrink, hasBakery, hasBottle].filter(Boolean).length;
  const comboBuffer = categoryCount >= 3 ? 3 : 0;

  const minMinutes = Math.min(40, baseMinutes + extraItemsBuffer + comboBuffer);
  const maxMinutes = minMinutes + 5;

  return {
    minMinutes,
    maxMinutes,
    durationLabel: `${minMinutes}–${maxMinutes} mins`,
    hasKitchenFood: hasFood,
  };
}

function formatMalaysianTime(date: Date): string {
  const hours24 = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const period = hours24 >= 12 ? 'p.m' : 'a.m';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}.${minutes} ${period}`;
}

export function formatPickupClockRange(
  wait: EstimatedWaitTime,
  now: Date = new Date()
): string {
  const start = new Date(now.getTime() + wait.minMinutes * 60_000);
  const end = new Date(now.getTime() + wait.maxMinutes * 60_000);
  return `${formatMalaysianTime(start)} – ${formatMalaysianTime(end)}`;
}

export type PickupMode = 'asap' | 'scheduled';

export const BULK_ORDER_THRESHOLD = 10;

export function isBulkOrder(cart: CartEntry[]): boolean {
  const totalCount = cart.reduce((sum, entry) => sum + Math.max(0, entry.quantity), 0);
  return totalCount >= BULK_ORDER_THRESHOLD;
}

export function getLocalDateInputValue(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getPickupTimeSlots(): string[] {
  const slots: string[] = [];
  for (let minutes = 8 * 60; minutes < 23 * 60; minutes += 30) {
    const startH = Math.floor(minutes / 60);
    const startM = minutes % 60;
    const endTotal = minutes + 30;
    const endH = Math.floor(endTotal / 60);
    const endM = endTotal % 60;

    const startDate = new Date(2026, 0, 1, startH, startM);
    const endDate = new Date(2026, 0, 1, endH, endM);
    slots.push(`${formatMalaysianTime(startDate)} – ${formatMalaysianTime(endDate)}`);
  }
  return slots;
}

export function formatScheduledPickupDate(dateInput: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateInput);
  if (!match) return dateInput;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const parsed = new Date(year, month, day);
  return parsed.toLocaleDateString('en-MY', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function validateScheduledPickup(
  dateInput: string,
  timeSlot: string,
  now: Date = new Date()
): string | null {
  if (!dateInput) {
    return 'Please select a pickup date for your scheduled order.';
  }
  const todayStr = getLocalDateInputValue(now);
  if (dateInput < todayStr) {
    return 'Pickup date cannot be in the past. Please choose today or a later date.';
  }
  if (!timeSlot) {
    return 'Please choose a pickup time slot.';
  }
  return null;
}

