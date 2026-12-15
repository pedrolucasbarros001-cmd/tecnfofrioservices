export interface AdminPricingItem {
  ref: string;
  desc: string;
  qty: number;
  price: number;
  tax: number;
  tax_rate?: number;
  type?: 'part' | 'labor';
  details?: string;
}

export interface AdminPricingData {
  items: AdminPricingItem[];
  discount?: { type: 'euro' | 'percent'; value: number };
  adjustment?: number;
  observations?: string;
  historySubtotal?: number;
}

const numericValue = (value: unknown, fallback = 0) => {
  if (value === null || value === undefined || value === '') return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const textValue = (value: unknown) => value === null || value === undefined ? '' : String(value);

/**
 * Accepts both the administrative service format (ref/desc/tax_rate) and the
 * budget format (description/details/tax), without losing explicit zeroes.
 */
export function parseAdminPricing(pricingDescription: string | null | undefined): AdminPricingData | null {
  if (!pricingDescription) return null;
  try {
    const parsed = JSON.parse(pricingDescription);
    const container = Array.isArray(parsed) ? { items: parsed } : parsed;
    if (!container || !Array.isArray(container.items) || container.items.length === 0) return null;

    const items = container.items.map((rawItem: Record<string, unknown>) => ({
      ...rawItem,
      ref: textValue(rawItem.ref ?? rawItem.article ?? rawItem.details),
      desc: textValue(rawItem.desc ?? rawItem.description),
      qty: numericValue(rawItem.qty ?? rawItem.quantity, 1),
      price: numericValue(rawItem.price ?? rawItem.unit_price),
      tax: numericValue(rawItem.tax ?? rawItem.tax_rate),
    }));

    const result = { ...container, items } as AdminPricingData;
    const rawDiscount = container.discount;
    if (rawDiscount && typeof rawDiscount === 'object') {
      result.discount = {
        type: rawDiscount.type === 'percent' ? 'percent' : 'euro',
        value: numericValue(rawDiscount.value),
      };
    } else if (rawDiscount !== undefined || container.discountValue !== undefined) {
      result.discount = {
        type: container.discountType === 'percent' ? 'percent' : 'euro',
        value: numericValue(container.discountValue ?? rawDiscount),
      };
    } else {
      delete result.discount;
    }

    if (container.adjustment !== undefined) result.adjustment = numericValue(container.adjustment);
    return result;
  } catch {
    return null;
  }
}

export function calculateAdminPricingTotals(data: AdminPricingData) {
  const subtotal = data.items.reduce((sum, item) => sum + item.qty * item.price, 0);
  const taxTotal = data.items.reduce((sum, item) => sum + item.qty * item.price * (item.tax / 100), 0);

  let discountAmount = 0;
  if (data.discount) {
    if (data.discount.type === 'percent') {
      discountAmount = subtotal * (data.discount.value / 100);
    } else {
      discountAmount = data.discount.value;
    }
  }

  const adjustmentAmount = data.adjustment || 0;
  const total = subtotal + taxTotal - discountAmount + adjustmentAmount;

  return { subtotal, taxTotal, discountAmount, adjustmentAmount, total };
}
