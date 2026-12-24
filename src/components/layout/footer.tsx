import Link from 'next/link';
import { Facebook, Instagram } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t bg-card">
            <div className="container mx-auto px-4 md:px-6 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
                    <div className="text-sm text-foreground">
                        <p className="font-semibold text-foreground">Desarmaduría Marco Silva</p>
                        <p>Pasaje Los Troncos 1, Viña del Mar, Chile</p>
                        <p>Tel: +56 32 343 0667</p>
                    </div>
                    <div className="flex flex-col items-center md:items-start text-sm text-foreground">
                        <p>&copy; {currentYear} Desarmaduría Marco Silva. Todos los derechos reservados.</p>
                         <Link href="/legal/cuentas-oficiales" className="hover:text-primary transition-colors">
                            Cuentas Oficiales y Seguridad
                        </Link>
                    </div>
                    <div className="flex items-center justify-center md:justify-end gap-4">
                        <a href="https://www.facebook.com/desarmaduria.marcosilva" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                            <Facebook className="h-6 w-6 text-foreground hover:text-primary transition-colors" />
                        </a>
                        <a href="https://www.instagram.com/desarmaduriamarcosilva?igsh=MXc5cHlzMHNkaWt5ZQ==" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <Instagram className="h-6 w-6 text-foreground hover:text-primary transition-colors" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
