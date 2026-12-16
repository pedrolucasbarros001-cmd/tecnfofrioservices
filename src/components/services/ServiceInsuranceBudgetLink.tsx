import { ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { openInNewTabPreservingQuery } from '@/utils/openInNewTab';

interface ServiceInsuranceBudgetLinkProps {
  budgetId: string;
  budgetCode: string;
}

export function ServiceInsuranceBudgetLink({ budgetId, budgetCode }: ServiceInsuranceBudgetLinkProps) {
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="h-7 gap-1.5 border-primary/20 bg-primary/5 px-2.5 text-xs text-primary hover:bg-primary/10 hover:text-primary"
      aria-label={`Abrir orçamento de seguro ${budgetCode}`}
      onClick={() => openInNewTabPreservingQuery(`/print/budget/${budgetId}`)}
    >
      <ShieldCheck className="h-3.5 w-3.5" />
      Seguro: {budgetCode}
    </Button>
  );
}
