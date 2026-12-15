import { recordBioWhatsappClick } from "@/lib/bio-whatsapp-clicks";

export async function POST() {
  await recordBioWhatsappClick();
  return new Response(null, { status: 204 });
}
