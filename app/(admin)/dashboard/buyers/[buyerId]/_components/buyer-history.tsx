import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  CreditCard,
  FileText,
  Wallet,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatter } from "@/lib/utils";

interface BuyerContractHistory {
  id: string;
  type: string;
  status: string;
  totalAmount: number;
  createdAt: Date;
  payments: {
    id: string;
    amount: number;
    paymentDate: Date;
    description: string | null;
    installmentNumber: number | null;
    paymentMethod: string;
  }[];
}

interface BuyerHistoryProps {
  contracts: BuyerContractHistory[];
}

const contractTypeLabels: Record<string, string> = {
  SALE: "Venda",
  RENTAL: "Locação",
  ClothingSALE: "Confecção · venda",
  clothingRENTAL: "Confecção · aluguel",
};

const contractStatusLabels: Record<string, string> = {
  PENDING: "Pendente",
  CONFIRMED: "Confirmado",
  DELIVERED: "Entregue",
  RETURNED: "Devolvido",
  CANCELED: "Cancelado",
};

const paymentMethodLabels: Record<string, string> = {
  pix: "PIX",
  credit: "Cartão de crédito",
  debit: "Cartão de débito",
  boleto: "Boleto",
  check: "Cheque",
  money: "Dinheiro",
  other: "Outros",
};

const formatDate = (date: Date) =>
  new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);

export function BuyerHistory({ contracts }: BuyerHistoryProps) {
  const payments = contracts
    .flatMap((contract) =>
      contract.payments.map((payment) => ({
        ...payment,
        contractId: contract.id,
        contractType: contract.type,
      })),
    )
    .sort((a, b) => b.paymentDate.getTime() - a.paymentDate.getTime());
  const totalPaid = payments.reduce((total, payment) => total + payment.amount, 0);

  return (
    <section aria-labelledby="buyer-history-title" className="space-y-4">
      <div>
        <h2 id="buyer-history-title" className="text-xl font-semibold tracking-tight">
          Histórico do cliente
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Contratos registrados e pagamentos confirmados.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <SummaryCard
          icon={FileText}
          label="Contratos criados"
          value={contracts.length.toLocaleString("pt-BR")}
        />
        <SummaryCard
          icon={CreditCard}
          label="Pagamentos feitos"
          value={payments.length.toLocaleString("pt-BR")}
        />
        <SummaryCard
          icon={Wallet}
          label="Total recebido"
          value={formatter.format(totalPaid)}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-border/70 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-base">Contratos</CardTitle>
            <span className="text-sm text-muted-foreground">
              {contracts.length}
            </span>
          </CardHeader>
          <CardContent>
            {contracts.length ? (
              <ul className="divide-y">
                {contracts.map((contract) => (
                  <li key={contract.id}>
                    <Link
                      href={`/dashboard/contracts/${contract.id}`}
                      className="group flex items-start justify-between gap-3 py-4 first:pt-1 last:pb-1"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-1">
                          <span className="truncate font-medium">
                            {contractTypeLabels[contract.type] ?? contract.type}
                          </span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
                          />
                        </div>
                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <CalendarDays aria-hidden="true" className="h-3.5 w-3.5" />
                          Criado em {formatDate(contract.createdAt)}
                        </span>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="font-medium tabular-nums">
                          {formatter.format(contract.totalAmount)}
                        </p>
                        <span className="text-xs text-muted-foreground">
                          {contractStatusLabels[contract.status] ?? contract.status}
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyHistory message="Este cliente ainda não possui contratos." />
            )}
          </CardContent>
        </Card>

        <Card className="border-border/70 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <CardTitle className="text-base">Pagamentos feitos</CardTitle>
            <span className="text-sm text-muted-foreground">{payments.length}</span>
          </CardHeader>
          <CardContent>
            {payments.length ? (
              <ul className="divide-y">
                {payments.map((payment) => (
                  <li
                    key={payment.id}
                    className="flex items-start justify-between gap-3 py-4 first:pt-1 last:pb-1"
                  >
                    <div className="min-w-0 space-y-1">
                      <p className="truncate font-medium">
                        {paymentMethodLabels[payment.paymentMethod.toLowerCase()] ??
                          payment.paymentMethod}
                        {payment.installmentNumber
                          ? ` · ${payment.installmentNumber}ª parcela`
                          : ""}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {contractTypeLabels[payment.contractType] ??
                          payment.contractType}{" "}
                        · {formatDate(payment.paymentDate)}
                      </p>
                      {payment.description && (
                        <p className="truncate text-xs text-muted-foreground">
                          {payment.description}
                        </p>
                      )}
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-medium tabular-nums text-emerald-700 dark:text-emerald-400">
                        {formatter.format(payment.amount)}
                      </p>
                      <Link
                        href={`/dashboard/contracts/${payment.contractId}`}
                        className="text-xs text-muted-foreground underline-offset-4 hover:underline"
                      >
                        Ver contrato
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyHistory message="Ainda não há pagamentos confirmados." />
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function SummaryCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof FileText;
  label: string;
  value: string;
}) {
  return (
    <Card className="border-border/70 shadow-sm">
      <CardContent className="flex items-center gap-3 p-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
          <Icon aria-hidden="true" className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="truncate text-lg font-semibold tabular-nums">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function EmptyHistory({ message }: { message: string }) {
  return (
    <p className="rounded-md bg-muted/50 px-4 py-8 text-center text-sm text-muted-foreground">
      {message}
    </p>
  );
}
