import Link from 'next/link';
import { WhatsappIcon } from '@/components/icons';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE_FLOATING } from '@/lib/config';

const FloatingWhatsapp = () => {
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE_FLOATING)}`;

    return (
        <Link 
            href={whatsappUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="Contactar por WhatsApp"
            className="fixed bottom-6 right-6 z-50 bg-green-500 text-white rounded-full p-3 shadow-lg hover:bg-green-600 transition-colors duration-300 flex items-center justify-center"
        >
            <WhatsappIcon className="h-8 w-8 animate-pulse" />
        </Link>
    );
};

export default FloatingWhatsapp;
