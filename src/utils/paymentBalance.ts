export interface BalancePayment {
  amount: number;
  is_pending_validation?: boolean | null;
  validated_at?: string | null;
}

export function confirmedPaymentTotal(payments: BalancePayment[]): number {
  const cents = payments.reduce((total, payment) => {
    if (payment.is_pending_validation && !payment.validated_at) return total;
    return total + Math.round(Number(payment.amount) * 100);
  }, 0);
  return cents / 100;
}