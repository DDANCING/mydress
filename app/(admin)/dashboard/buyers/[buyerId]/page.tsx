import { db } from "@/lib/db";
import { BuyerForm } from "./_components/buyer-form";
import { BuyerHistory } from "./_components/buyer-history";
import { Card, CardContent } from "@/components/ui/card";

interface BuyerIdPageProps {
  params: Promise<{ buyerId: string }>;
}

const BuyerIdPage = async ({ params }: BuyerIdPageProps) => {
  const { buyerId } = await params;

  const buyer = await db.buyer.findUnique({
    where: { id: buyerId },
    include: {
      contracts: {
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          type: true,
          status: true,
          totalAmount: true,
          discount: true,
          createdAt: true,
          contractPayments: {
            where: { isPaid: true },
            orderBy: { paymentDate: "desc" },
            select: {
              id: true,
              amount: true,
              paymentDate: true,
              description: true,
              installmentNumber: true,
              paymentMethod: { select: { name: true } },
            },
          },
        },
      },
    },
  });

  const contracts =
    buyer?.contracts.map((contract) => ({
      id: contract.id,
      type: contract.type,
      status: contract.status,
      totalAmount: Number(contract.totalAmount) - Number(contract.discount ?? 0),
      createdAt: contract.createdAt,
      payments: contract.contractPayments.map((payment) => ({
        id: payment.id,
        amount: Number(payment.amount),
        paymentDate: payment.paymentDate,
        description: payment.description,
        installmentNumber: payment.installmentNumber,
        paymentMethod: payment.paymentMethod.name,
      })),
    })) ?? [];

  const buyerFormData = buyer
    ? {
        id: buyer.id,
        fullName: buyer.fullName,
        IsEffected: buyer.IsEffected,
        document: buyer.document,
        email: buyer.email,
        phone: buyer.phone,
        address: buyer.address,
        number: buyer.number,
        complement: buyer.complement,
        neighborhood: buyer.neighborhood,
        city: buyer.city,
        state: buyer.state,
        cep: buyer.cep,
        createdAt: buyer.createdAt,
        updatedAt: buyer.updatedAt,
      }
    : null;

  return (
    <main className="min-h-full bg-muted/30">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-4 md:p-8">
        <Card className="border-border/70 shadow-sm">
          <CardContent className="p-5 md:p-8">
            <BuyerForm
              initialData={buyerFormData}
              buyerId={buyerId}
              isModal={false}
            />
          </CardContent>
        </Card>

        {buyer && <BuyerHistory contracts={contracts} />}
      </div>
    </main>
  );
};

export default BuyerIdPage;
