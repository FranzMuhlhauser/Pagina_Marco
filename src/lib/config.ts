
export const WHATSAPP_NUMBER = '+56323430667';

type VehicleData = {
  make: string;
  model: string;
  year: string;
  engineSize?: string;
};

export const WHATSAPP_MESSAGE_PART = (partName: string, vehicleData: VehicleData) => {
  const intro = `Hola, estoy interesado en el repuesto: ${partName}.`;
  
  let details = `\n\n- Marca: ${vehicleData.make}\n- Modelo: ${vehicleData.model}\n- Año: ${vehicleData.year}`;

  if (partName === 'Motores' && vehicleData.engineSize) {
    details += `\n- Cilindrada: ${vehicleData.engineSize}`;
  }

  return `${intro}\n\nLos datos de mi vehículo son:${details}\n\n¡Gracias!`;
};

export const WHATSAPP_MESSAGE_DEFAULT = 'Hola, estoy buscando una pieza para mi vehículo. ¿Me podrían ayudar?';

export const WHATSAPP_MESSAGE_FLOATING = 'Hola, estoy interesado en un repuesto.';
