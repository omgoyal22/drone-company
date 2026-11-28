import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  const whatsappUrl = "https://wa.me/918108156892?text=" + encodeURIComponent("Hi RESCO team, I would like to inquire about an on-site demonstration and survey for our property.");

  return (
    <aside className="floating-whatsapp-container" aria-label="WhatsApp quick chat">
      <a 
        href={whatsappUrl} 
        className="floating-whatsapp-btn" 
        target="_blank" 
        rel="noopener noreferrer" 
        aria-label="Chat on WhatsApp (+91 81081 56892)"
        title="Chat with us on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    </aside>
  );
}
