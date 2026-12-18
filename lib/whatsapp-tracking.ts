const DEFAULT_WHATSAPP_MESSAGE =
  "Olá! Vim pelo site da My Dress Floripa e gostaria de falar com a equipe.";

export function withWebsiteAttribution(message?: string) {
  const trimmedMessage = message?.trim();
  if (!trimmedMessage) return DEFAULT_WHATSAPP_MESSAGE;
  if (/vim pelo site/i.test(trimmedMessage)) return trimmedMessage;

  return `${trimmedMessage}\n\nVim pelo site da My Dress Floripa.`;
}

export function isWhatsAppLink(href: string) {
  try {
    const hostname = new URL(href, "https://mydress.local").hostname;
    return [
      "wa.me",
      "api.whatsapp.com",
      "web.whatsapp.com",
      "chat.whatsapp.com",
    ].includes(hostname);
  } catch {
    return false;
  }
}
