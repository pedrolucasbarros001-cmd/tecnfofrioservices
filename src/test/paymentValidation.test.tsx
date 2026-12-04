import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RegisterPaymentModal } from '@/components/modals/RegisterPaymentModal';
import type { Service } from '@/types/database';

const state = vi.hoisted(() => ({
  payments: [] as Array<{ id: string; amount: number; is_pending_validation: boolean; validated_at: string | null; payment_method: string }>,
  insert: vi.fn(), updateService: vi.fn(), validate: vi.fn(),
}));
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: { id: 'owner' }, profile: {} }) }));
vi.mock('@/hooks/useServices', () => ({ useUpdateService: () => ({ mutateAsync: state.updateService }) }));
vi.mock('@/utils/activityLogUtils', () => ({ logPayment: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: {
  from: (table: string) => {
    const chain = {
      select: () => chain, eq: () => chain, in: () => chain,
      order: async () => ({ data: table === 'service_payments' ? state.payments.map(p => ({ ...p })) : [], error: null }),
      update: (changes: object) => {
        state.validate(changes);
        return { eq: () => ({ eq: () => ({ eq: () => ({ is: async () => {
          state.payments[0] = { ...state.payments[0], is_pending_validation: false, validated_at: '2026-12-03T12:00:00Z' };
          return { error: null };
        } }) }) }) };
      },
      insert: state.insert,
    };
    return chain;
  },
} }));
afterEach(cleanup);
beforeEach(() => {
  vi.clearAllMocks();
  state.payments = [{ id: 'p1', amount: 125, payment_method: 'dinheiro', is_pending_validation: true, validated_at: null }];
  state.updateService.mockResolvedValue({});
});

describe('Validação no modal real de pagamentos', () => {
  it('bloqueia um novo registo se outro colega entretanto validou o pagamento', async () => {
    state.payments = [];
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(<QueryClientProvider client={client}><RegisterPaymentModal
      service={{ id: 's1', code: 'TF-01472', final_price: 125.61 } as Service}
      open onOpenChange={() => {}}
    /></QueryClientProvider>);
    const submit = screen.getByRole('button', { name: 'Confirmar Pagamento' });
    await waitFor(() => expect(submit).toBeEnabled());
    state.payments = [{ id: 'p1', amount: 125, payment_method: 'dinheiro', is_pending_validation: false, validated_at: '2026-12-03T12:00:00Z' }];
    fireEvent.click(submit);
    await waitFor(() => expect(screen.getByDisplayValue('0.61')).toBeInTheDocument());
    expect(state.insert).not.toHaveBeenCalled();
    expect(state.updateService).not.toHaveBeenCalled();
    client.clear();
  });
  it('valida sem criar outro pagamento e substitui o valor antigo pelo saldo de 0,61 €', async () => {
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(<QueryClientProvider client={client}><RegisterPaymentModal
      service={{ id: 's1', code: 'TF-01472', final_price: 125.61 } as Service}
      open onOpenChange={() => {}}
    /></QueryClientProvider>);
    const validate = await screen.findByRole('button', { name: 'Validar' });
    await waitFor(() => expect(validate).toBeEnabled());
    fireEvent.click(validate);
    fireEvent.click(validate);
    await waitFor(() => expect(state.updateService).toHaveBeenCalledWith({ id: 's1', amount_paid: 125, skipToast: true }));
    await waitFor(() => expect(screen.getByDisplayValue('0.61')).toBeInTheDocument());
    expect(state.validate).toHaveBeenCalledTimes(1);
    expect(state.insert).not.toHaveBeenCalled();
    client.clear();
  });
});