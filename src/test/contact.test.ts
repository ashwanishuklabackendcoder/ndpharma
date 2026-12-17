import { describe, it, expect } from "vitest";
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_TEL_HREF,
  formatContactWhatsAppMessage,
  getProductInquiryWhatsAppUrl,
  getWhatsAppUrl,
} from "@/lib/contact";

describe("contact helpers", () => {
  it("exposes formatted phone and tel href", () => {
    expect(CONTACT_PHONE_DISPLAY).toBe("+91 98399 86622");
    expect(CONTACT_TEL_HREF).toBe("tel:+919839986622");
  });

  it("builds WhatsApp URL with and without message", () => {
    expect(getWhatsAppUrl()).toBe("https://wa.me/919839986622");
    expect(getWhatsAppUrl("Hello & welcome")).toBe(
      "https://wa.me/919839986622?text=Hello%20%26%20welcome"
    );
  });

  it("formats contact form enquiry for WhatsApp", () => {
    const message = formatContactWhatsAppMessage({
      name: "  Asha ",
      phone: " 9876543210 ",
      email: " asha@example.com ",
      message: " Need Coughnid Syrup ",
    });

    expect(message).toBe(
      [
        "Hello N.D Pharma, I have a new enquiry:",
        "Name: Asha",
        "Phone: 9876543210",
        "Email: asha@example.com",
        "Message: Need Coughnid Syrup",
      ].join("\n")
    );
  });

  it("builds product enquiry WhatsApp URL", () => {
    expect(getProductInquiryWhatsAppUrl("Coughnid Syrup")).toBe(
      "https://wa.me/919839986622?text=Hello%20N.D%20Pharma%2C%20I%20would%20like%20to%20inquire%20about%20Coughnid%20Syrup."
    );
  });
});
