import { calculateAdminPricingTotals, parseAdminPricing } from '@/utils/adminPricingUtils';

interface BudgetConversionSource {
  pricing_description?: string | null;
  estimated_labor?: number | null;
  estimated_parts?: number | null;
}

/** Builds the complete financial snapshot copied from a budget to a service. */
export function getBudgetServiceFinancials(budget: BudgetConversionSource) {
  const pricing = parseAdminPricing(budget.pricing_description);
  const totals = pricing ? calculateAdminPricingTotals(pricing) : null;

  return {
    pricing_description: pricing
      ? JSON.stringify({
          ...pricing,
          items: pricing.items.map(item => ({ ...item, tax_rate: item.tax })),
        })
      : budget.pricing_description ?? null,
    labor_cost: Number(budget.estimated_labor) || 0,
    parts_cost: Number(budget.estimated_parts) || 0,
    discount: totals?.discountAmount ?? 0,
  };
}
