import { z } from "zod";
import { cpfCnpjSchema } from "@/schemas/validationSchema";

// Dados de entrega pedidos no checkout. O mesmo schema valida o formulário e a API.
export const checkoutBuyerSchema = z.object({
  fullName: z.string().trim().min(3, "Informe o nome completo").max(120, "Nome muito longo"),
  email: z.string().trim().email("E-mail inválido").max(254, "E-mail muito longo").toLowerCase(),
  phone: z
    .string()
    .transform((value) => value.replace(/\D/g, ""))
    .refine((value) => value.length === 10 || value.length === 11, "Telefone com DDD inválido"),
  document: cpfCnpjSchema,
  cep: z
    .string()
    .transform((value) => value.replace(/\D/g, ""))
    .refine((value) => value.length === 8, "CEP inválido"),
  address: z.string().trim().min(1, "Informe a rua").max(160, "Endereço muito longo"),
  number: z.string().trim().min(1, "Informe o número").max(30, "Número muito longo"),
  complement: z.string().trim().max(120, "Complemento muito longo").optional(),
  neighborhood: z.string().trim().min(1, "Informe o bairro").max(100, "Bairro muito longo"),
  city: z.string().trim().min(1, "Informe a cidade").max(100, "Cidade muito longa"),
  state: z.string().trim().length(2, "Use a sigla do estado (ex.: SC)").toUpperCase(),
});

export type CheckoutBuyerInput = z.input<typeof checkoutBuyerSchema>;
