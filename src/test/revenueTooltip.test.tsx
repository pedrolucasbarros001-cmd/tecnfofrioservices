import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { RevenueTooltip } from '@/components/dashboard/RevenueChart';

afterEach(cleanup);
describe('Receita mensal ao passar o rato', () => {
  const october = { month: 'Oct', month_date: '2026-10-01T00:00:00+00:00', revenue: 1200, services_count: 4 };
  const november = { month: 'Nov', month_date: '2026-11-01T00:00:00+00:00', revenue: 350, services_count: 2 };
  it('mostra apenas a receita do mês apontado, sem somar o mês anterior', () => {
    const { rerender } = render(<RevenueTooltip active payload={[{ payload: october }]} />);
    expect(screen.getByRole('tooltip')).toHaveTextContent('Outubro de 2026');
    expect(screen.getByRole('tooltip').textContent).toContain((1200).toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' }));
    rerender(<RevenueTooltip active payload={[{ payload: november }]} />);
    expect(screen.getByRole('tooltip')).toHaveTextContent('Novembro de 2026');
    expect(screen.getByRole('tooltip').textContent).toContain((350).toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' }));
    expect(screen.getByRole('tooltip').textContent).not.toContain((1550).toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' }));
  });
  it('não mostra o detalhe quando o rato não está sobre o gráfico', () => {
    render(<RevenueTooltip active={false} payload={[{ payload: november }]} />);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });
});