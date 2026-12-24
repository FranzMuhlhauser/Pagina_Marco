import { ConexionControlMate } from '@/components/custom/ConexionControlMate';

export default function PortalPage() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <div className="w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center mb-2">
          Portal de Vehículos ControlMate
        </h1>
        <p className="text-center text-muted-foreground mb-8">
          Inicia sesión para ver tu flota.
        </p>
        
        {/* Aquí renderizamos nuestro componente "puente" */}
        <ConexionControlMate />

      </div>
    </main>
  );
}
