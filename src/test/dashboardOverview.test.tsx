import { render, screen, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { DashboardOperationalOverview } from '@/pages/DashboardPage';

const stats = { por_fazer: 11, em_execucao: 12, na_oficina: 13, para_pedir_peca: 14, em_espera_de_peca: 15, concluidos: 16, a_precificar: 17, em_debito: 18, finalizado: 19, orcamentos: 20 };
const destinations = [
  ['Aberto', '/geral?status=por_fazer', 11], ['Em Execução', '/geral?status=em_execucao', 12],
  ['Oficina', '/oficina', 13], ['Pedir Peça', '/geral?status=para_pedir_peca', 14],
  ['Espera Peça', '/geral?status=em_espera_de_peca', 15], ['Concluídos Oficina', '/concluidos', 16],
  ['Orçamentar', '/precificar', 17], ['Em Débito', '/em-debito', 18],
  ['Finalizados', '/geral?status=finalizado', 19], ['Orçamentos', '/orcamentos', 20],
] as const;
afterEach(cleanup);
describe('Dashboard: destinos operacionais preservados', () => {
  it.each(destinations)('%s mantém o seu destino e contagem', (name, href, count) => {
    render(<MemoryRouter><DashboardOperationalOverview stats={stats} loading={false} /></MemoryRouter>);
    const link = screen.getByRole('link', { name });
    expect(link).toHaveAttribute('href', href);
    expect(link).toHaveTextContent(String(count));
  });
  it('mantém navegação durante o carregamento sem apresentar contagens falsas', () => {
    render(<MemoryRouter><DashboardOperationalOverview stats={stats} loading /></MemoryRouter>);
    const link = screen.getByRole('link', { name: 'Aberto' });
    expect(link).toHaveAttribute('href', '/geral?status=por_fazer');
    expect(link).toHaveAttribute('aria-busy', 'true');
    expect(link).not.toHaveTextContent('11');
  });
});
