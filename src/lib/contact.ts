export const CONTACT_PHONE_DISPLAY = "+91 98399 86622";
export const CONTACT_PHONE_DIGITS = "919839986622";
export const CONTACT_TEL_HREF = `tel:+${CONTACT_PHONE_DIGITS}`;

export interface ContactEnquiry {
  name: string;
  phone: string;
  email: string;
  message: string;
}

/**
 * Builds a wa.me link for the official N.D Pharma WhatsApp number,
 * optionally pre-filling a URL-encoded message.
 */
export function getWhatsAppUrl(message?: string): string {
  const baseUrl = `https://wa.me/${CONTACT_PHONE_DIGITS}`;
  if (!message) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * Formats a contact form submission into a readable WhatsApp enquiry message.
 */
export function formatContactWhatsAppMessage(enquiry: ContactEnquiry): string {
  return [
    "Hello N.D Pharma, I have a new enquiry:",
    `Name: ${enquiry.name.trim()}`,
    `Phone: ${enquiry.phone.trim()}`,
    `Email: ${enquiry.email.trim()}`,
    `Message: ${enquiry.message.trim()}`,
  ].join("\n");
}

/**
 * Builds a direct WhatsApp enquiry URL pre-filled with a specific product name.
 */
export function getProductInquiryWhatsAppUrl(productName: string): string {
  return getWhatsAppUrl(
    `Hello N.D Pharma, I would like to inquire about ${productName}.`
  );
}
