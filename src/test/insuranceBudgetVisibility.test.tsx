import { fireEvent, render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { InsuranceBudgetOption } from '@/components/technician/InsuranceBudgetOption';
import { ServiceInsuranceBudgetLink } from '@/components/services/ServiceInsuranceBudgetLink';
import OrcamentosPage from '@/pages/OrcamentosPage';
import { openInNewTabPreservingQuery } from '@/utils/openInNewTab';

vi.mock('@/utils/openInNewTab', () => ({
  openInNewTabPreservingQuery: vi.fn(),
}));
vi.mock('@/integrations/supabase/client', () => ({
  supabase: {
    from: () => ({
      select: () => ({
        order: async () => ({
          data: [{
            id: 'budget-1755',
            code: 'ORC-01755',
            status: 'pendente',
            is_insurance_budget: true,
            estimated_total: 269,
            customer: { name: 'Cliente de teste' },
          }],
          error: null,
        }),
      }),
    }),
  },
}));
vi.mock('@/components/modals/CreateBudgetModal', () => ({ CreateBudgetModal: () => null }));
vi.mock('@/components/modals/ConvertBudgetModal', () => ({ ConvertBudgetModal: () => null }));
vi.mock('@/components/modals/EditBudgetDetailsModal', () => ({ EditBudgetDetailsModal: () => null }));
vi.mock('@/components/shared/BudgetDetailPanel', () => ({ BudgetDetailPanel: () => null }));

describe('identificação de orçamentos de seguro', () => {
  beforeEach(() => vi.clearAllMocks());

  it('permite ao técnico marcar e desmarcar seguro antes de solicitar o orçamento', () => {
    const onChange = vi.fn();
    const { rerender } = render(<InsuranceBudgetOption checked={false} onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox', { name: /Orçamento para Seguro/ });

    fireEvent.click(checkbox);
    expect(onChange).toHaveBeenLastCalledWith(true);

    rerender(<InsuranceBudgetOption checked onChange={onChange} />);
    fireEvent.click(checkbox);
    expect(onChange).toHaveBeenLastCalledWith(false);
  });

  it('abre o orçamento de seguro associado mesmo sem depender do estado do serviço', () => {
    render(<ServiceInsuranceBudgetLink budgetId="budget-1755" budgetCode="ORC-01755" />);

    fireEvent.click(screen.getByRole('button', { name: 'Abrir orçamento de seguro ORC-01755' }));

    expect(openInNewTabPreservingQuery).toHaveBeenCalledWith('/print/budget/budget-1755');
  });

  it('mostra Seguro na listagem sem ser preciso abrir os detalhes', async () => {
    const client = new QueryClient();
    render(
      <QueryClientProvider client={client}>
        <OrcamentosPage />
      </QueryClientProvider>,
    );

    expect(await screen.findByText('ORC-01755')).toBeInTheDocument();
    expect(screen.getByText('Seguro')).toBeVisible();
    client.clear();
  });
});
