import { MessageCircle } from "lucide-react";

import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { getBioWhatsappClickStats } from "@/lib/bio-whatsapp-clicks";

export async function BioWhatsappClicksCard() {
  const stats = await getBioWhatsappClickStats();

  return (
    <Card>
      <CardHeader>
        <div className="space-y-1">
          <CardDescription>Cliques no WhatsApp da bio</CardDescription>
          <CardTitle className="text-2xl">
            {stats.count.toLocaleString("pt-BR")}
          </CardTitle>
        </div>
        <CardAction>
          <MessageCircle aria-hidden="true" className="size-5 text-muted-foreground" />
        </CardAction>
      </CardHeader>
      <CardFooter className="text-sm text-muted-foreground">
        Ciclo de {stats.periodLabel}
      </CardFooter>
    </Card>
  );
}
