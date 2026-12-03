import { describe, it, expect } from 'vitest';
import { confirmedPaymentTotal } from '@/utils/paymentBalance';
import { QueryClient } from '@tanstack/react-query';
import { invalidateServiceQueries } from '@/lib/queryInvalidation';

describe('Pagamentos reportados e confirmados', () => {
  it('não conta o pagamento do técnico antes de validar', () => {
    expect(confirmedPaymentTotal([{ amount: 125, is_pending_validation: true, validated_at: null }])).toBe(0);
  });
  it('validar o mesmo registo conta 125 € uma vez, sem duplicar', () => {
    const payment = { amount: 125, is_pending_validation: false, validated_at: '2026-12-03T12:00:00Z' };
    expect(confirmedPaymentTotal([payment])).toBe(125);
    expect(confirmedPaymentTotal([payment])).toBe(125);
  });
  it('mantém pagamentos antigos e soma em cêntimos', () => {
    expect(confirmedPaymentTotal([{ amount: 125 }, { amount: 0.61 }, { amount: 0.1 }, { amount: 0.2 }])).toBe(125.91);
  });
  it('atualiza todas as consultas de fotografias e pagamentos do serviço, sem afetar outro', () => {
    const client = new QueryClient();
    const keys = ['service-full', 'service-photos', 'service-photos-admin', 'service-payments-history', 'service-parts-history'];
    for (const key of keys) {
      client.setQueryData([key, 's1'], []);
      client.setQueryData([key, 's2'], []);
    }
    invalidateServiceQueries(client, 's1', 'detail');
    for (const key of keys) {
      expect(client.getQueryState([key, 's1'])?.isInvalidated).toBe(true);
      expect(client.getQueryState([key, 's2'])?.isInvalidated).toBe(false);
    }
    client.clear();
  });
});