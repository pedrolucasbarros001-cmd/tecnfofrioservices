import { describe, expect, it } from 'vitest';
import { getBudgetServiceFinancials } from '@/utils/budgetConversion';
import { calculateAdminPricingTotals, parseAdminPricing } from '@/utils/adminPricingUtils';

describe('conversão integral de orçamento em assistência', () => {
  it('transfere os três artigos do ORC-01552 com descrições, referências, IVA e 555 euros', () => {
    const pricing = JSON.stringify({
      items: [
        { description: 'Diagnóstico / Mão de Obra', details: '', qty: 1, price: 0, tax: 0, type: 'labor' },
        { description: '151.T.32A4S', details: 'TV LED HISENSE - 32A4S', qty: 1, price: 270, tax: 0, type: 'part' },
        { description: '071527', details: 'FRIGORIFICO orima orh-282-W', qty: 1, price: 285, tax: 0, type: 'part' },
      ],
      discount: 0,
      discountType: 'euro',
      discountValue: 0,
    });

    const converted = getBudgetServiceFinancials({ pricing_description: pricing, estimated_labor: 0, estimated_parts: 555 });
    const servicePricing = parseAdminPricing(converted.pricing_description);

    expect(servicePricing?.items).toHaveLength(3);
    expect(servicePricing?.items[1]).toMatchObject({ ref: 'TV LED HISENSE - 32A4S', desc: '151.T.32A4S', qty: 1, price: 270, tax: 0, tax_rate: 0 });
    expect(calculateAdminPricingTotals(servicePricing!).total).toBe(555);
    expect(converted).toMatchObject({ labor_cost: 0, parts_cost: 555, discount: 0 });
  });

  it('mantém mão de obra, peças e desconto percentual sem alterar o total aprovado', () => {
    const converted = getBudgetServiceFinancials({
      pricing_description: JSON.stringify({
        items: [
          { description: 'Instalação', details: 'MO', qty: 1, price: 100, tax: 23, type: 'labor' },
          { description: 'Caldeira', details: 'REF-1', qty: 1, price: 100, tax: 23, type: 'part' },
        ],
        discount: 20,
        discountType: 'percent',
        discountValue: 10,
      }),
      estimated_labor: 100,
      estimated_parts: 100,
    });

    expect(converted).toMatchObject({ labor_cost: 100, parts_cost: 100, discount: 20 });
    expect(calculateAdminPricingTotals(parseAdminPricing(converted.pricing_description)!).total).toBe(226);
  });

  it('lê o formato antigo da assistência e preserva IVA zero explícito', () => {
    const pricing = parseAdminPricing(JSON.stringify({ items: [{ ref: 'REF-0', desc: 'Peça', qty: 1, price: 659, tax_rate: 0 }] }));
    expect(pricing?.items[0]).toMatchObject({ ref: 'REF-0', desc: 'Peça', tax: 0 });
    expect(calculateAdminPricingTotals(pricing!).total).toBe(659);
  });
});
