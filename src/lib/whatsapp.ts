// Single place to configure the store's WhatsApp number.
// Update WHATSAPP_NUMBER (international format, digits only, no "+" or spaces)
// if the number below is not exactly right.
// Provided as "07115235104" -> Morocco country code 212 + number without the leading 0.
export const WHATSAPP_NUMBER = "2127115235104";

export function buildWhatsAppLink(message: string): string {
  const text = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export function buildOrderMessage(productName: string, reference: string, price: number): string {
  return `Bonjour TCM deco, je souhaite commander : ${productName} (Ref: ${reference}) - ${price} DH. Merci de me confirmer la disponibilite.`;
}
