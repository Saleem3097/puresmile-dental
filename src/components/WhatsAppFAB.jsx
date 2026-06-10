import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppFAB() {
  return (
    <a
      href="https://wa.me/919999999999"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-green-500 flex items-center justify-center shadow-lg z-50"
    >
      <FaWhatsapp size={28} color="white" />
    </a>
  );
}