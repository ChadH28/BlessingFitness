const phoneNumber = "27683723873";

export function createWhatsAppLink(message) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${text}`;
}
