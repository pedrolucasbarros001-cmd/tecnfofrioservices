import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConvertBudgetModal } from '@/components/modals/ConvertBudgetModal';
import { parseAdminPricing } from '@/utils/adminPricingUtils';

const storage = vi.hoisted(() => ({ insert: vi.fn(), update: vi.fn() }));
vi.mock('@/hooks/useTechnicians', () => ({ useTechnicians: () => ({ data: [] }) }));
vi.mock('@/integrations/supabase/client', () => ({
  ensureValidSession: vi.fn().mockResolvedValue(undefined),
  supabase: {
    from: (table: string) => ({
      insert: (payload: Record<string, unknown>) => {
        storage.insert(table, payload);
        return { select: () => ({ single: async () => ({ data: { id: 'service-1', ...payload }, error: null }) }) };
      },
      update: (payload: Record<string, unknown>) => {
        storage.update(table, payload);
        return { eq: async () => ({ error: null }) };
      },
    }),
  },
}));

afterEach(() => { cleanup(); vi.clearAllMocks(); });

describe('botão de converter orçamento', () => {
  it('cria a assistência com todos os artigos, mão de obra, peças e desconto', async () => {
    const client = new QueryClient();
    const onSuccess = vi.fn();
    const budget = {
      id: 'budget-1', code: 'ORC-TEST', customer_id: 'customer-1', customer: { name: 'Cliente' },
      appliance_type: 'Caldeira', brand: 'Vulcano', model: 'LCP24', notes: null,
      estimated_labor: 100, estimated_parts: 100, estimated_total: 226,
      pricing_description: JSON.stringify({
        items: [
          { description: 'Instalação', details: 'MO', qty: 1, price: 100, tax: 23, type: 'labor' },
          { description: 'Caldeira', details: 'REF-1', qty: 1, price: 100, tax: 23, type: 'part' },
        ],
        discount: 20, discountType: 'percent', discountValue: 10,
      }),
    };

    render(<QueryClientProvider client={client}>
      <ConvertBudgetModal open onOpenChange={() => {}} budget={budget} onSuccess={onSuccess} />
    </QueryClientProvider>);
    fireEvent.click(screen.getByRole('button', { name: 'Criar Serviço' }));

    await waitFor(() => expect(onSuccess).toHaveBeenCalledOnce());
    const [table, payload] = storage.insert.mock.calls[0];
    expect(table).toBe('services');
    expect(payload).toMatchObject({ final_price: 226, labor_cost: 100, parts_cost: 100, discount: 20 });
    const items = parseAdminPricing(payload.pricing_description as string)?.items;
    expect(items).toEqual([
      expect.objectContaining({ ref: 'MO', desc: 'Instalação', qty: 1, price: 100, tax: 23, tax_rate: 23, type: 'labor' }),
      expect.objectContaining({ ref: 'REF-1', desc: 'Caldeira', qty: 1, price: 100, tax: 23, tax_rate: 23, type: 'part' }),
    ]);
    expect(storage.update).toHaveBeenCalledWith('budgets', { status: 'convertido', converted_service_id: 'service-1' });
    client.clear();
  });
});
