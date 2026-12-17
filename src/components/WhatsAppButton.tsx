import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/contact";

const WhatsAppButton = () => (
  <a
    href={getWhatsAppUrl("Hello N.D Pharma, I have an enquiry.")}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[hsl(142,70%,45%)] text-primary-foreground flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 animate-float"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle className="w-7 h-7" />
  </a>
);

export default WhatsAppButton;
