import { useId } from 'react';
import { ShieldCheck } from 'lucide-react';

interface InsuranceBudgetOptionProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

export function InsuranceBudgetOption({ checked, onChange, disabled = false }: InsuranceBudgetOptionProps) {
  const id = useId();

  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-start gap-3 rounded-lg border bg-primary/5 p-3 transition-colors hover:bg-primary/10"
    >
      <input
        id={id}
        type="checkbox"
        className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        disabled={disabled}
      />
      <span className="space-y-1">
        <span className="flex items-center gap-2 text-sm font-medium">
          <ShieldCheck className="h-4 w-4 text-primary" />
          Orçamento para Seguro
        </span>
        <span className="block text-xs text-muted-foreground">
          O pedido ficará identificado como seguro na página de Orçamentos.
        </span>
      </span>
    </label>
  );
}
