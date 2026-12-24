
export type Vehicle = {
    id: string;
    make: string;
    model: string;
    year?: number;
    details?: string;
    image: string;
    imagePath?: string; 
    createdAt?: any; 
  };
  
  export type Part = {
    id:string;
    name: string;
    category: string;
    subcategory: string;
    make: string;
    condition: 'Nuevo' | 'Usado - Excelente' | 'Usado - Bueno';
    image: string[];
    image_type?: 'genéricas';
  };

  export type Category = {
    id: string;
    name: string;
    subtypes: string[];
  };
  
  export const vehicles: Vehicle[] = [
    { id: '1', make: 'Audi', model: 'A3', details: 'Mecánico, dos puertas', image: '/images/recien_llegados/Audi A3 mecánico dos puertas.webp' },
    { id: '2', make: 'ByD', model: 'F3', details: 'Mecánico, full', image: '/images/recien_llegados/ByD f3 mecánico full.webp' },
    { id: '3', make: 'Changan', model: 'SC15', details: 'Mecánico, full', image: '/images/recien_llegados/Changan Sc 15 mecánico full.webp' },
    { id: '4', make: 'Chevrolet', model: 'Aveo', details: 'Sedán, full', image: '/images/recien_llegados/Chevrolet Aveo sedan full.webp' },
    { id: '5', make: 'Chevrolet', model: 'Combo', details: 'Van 1.3 diésel', image: '/images/recien_llegados/Chevrolet Combo van 1.3 diesel.webp' },
    { id: '6', make: 'Chevrolet', model: 'Corsa', details: '2 puertas', image: '/images/recien_llegados/Chevrolet corsa 2 puerta.webp' },
    { id: '7', make: 'Chevrolet', model: 'Spark', details: '1.0 full', image: '/images/recien_llegados/Chevrolet spark 1.0 full.webp' },
    { id: '8', make: 'Fiat', model: 'Siena', details: '1.8 mecánico, full', image: '/images/recien_llegados/Fiat Siena 1.8 mecánico full.webp' },
    { id: '9', make: 'Haima', model: '3', details: 'Full, mecánico', image: '/images/recien_llegados/Haima 3 full mecánico.webp' },
    { id: '10', make: 'Hyundai', model: 'Elantra', details: '2021, mecánico, full', image: '/images/recien_llegados/Hyundai elantra 2021 mecánico full.webp' },
    { id: '11', make: 'Kia', model: 'Morning', details: '1.1', image: '/images/recien_llegados/Kia morrning 1.1.webp' },
    { id: '12', make: 'MG', model: '3', details: 'Mecánico, full', image: '/images/recien_llegados/MG 3 mecánico full.webp' },
    { id: '13', make: 'Mitsubishi', model: 'Space Wagon', details: 'Full, automática', image: '/images/recien_llegados/Mitsubishi Space wagon full automática.webp' },
    { id: '14', make: 'Peugeot', model: '307', details: '', image: '/images/recien_llegados/Peugeot 307.webp' },
    { id: '15', make: 'Peugeot', model: '407', details: 'Mecánico', image: '/images/recien_llegados/Peugeot 407 mecanico.webp' },
    { id: '16', make: 'Subaru', model: 'Outback', details: 'Full, automática', image: '/images/recien_llegados/Subaru outback full automática.webp' },
    { id: '17', make: 'Volkswagen', model: 'G4', details: 'Mecánico', image: '/images/recien_llegados/Volkswagen g4 mecánico.webp' },
    { id: '18', make: 'Volkswagen', model: 'Polo Classic', details: '1.6', image: '/images/recien_llegados/Volkswagen polo clásic 1.6.webp' }
  ];
  
  export const categories: Category[] = [
    { 
      id: 'cat1', 
      name: 'Carrocería', 
      subtypes: [
        'Cajas', 'Carrocería exterior', 'Cierres', 'Combustible', 'Control electrónico',
        'Dirección', 'Frenos', 'Limpieza', 'Ruedas', 'Luces', 'Maletas', 'Motores',
        'Refrigeración', 'Sistema electrico', 'Tren delantero', 'Tren trasero', 'Vidrios'
      ] 
    },
    { 
      id: 'cat2', 
      name: 'Interior', 
      subtypes: [
        'Audio', 'Cierres', 'Climatización', 'Controles', 'Control electrónico',
        'Dirección', 'Frenos', 'Tablero', 'Vidrios'
      ] 
    },
  ];

  export const parts: Part[] = [
    { id: 'p1', name: 'Cajas (automática / manual / 4x4)', category: 'Carrocería', subcategory: 'Cajas', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Cajas/Cajas automaticas-manual-4x4/caja.webp',
      '/images/Productos/Carroceria/Cajas/Cajas automaticas-manual-4x4/caja_1.webp',
      '/images/Productos/Carroceria/Cajas/Cajas automaticas-manual-4x4/caja_2.webp',
      '/images/Productos/Carroceria/Cajas/Cajas automaticas-manual-4x4/caja_3.webp',
      '/images/Productos/Carroceria/Cajas/Cajas automaticas-manual-4x4/caja_4.webp',
      '/images/Productos/Carroceria/Cajas/Cajas automaticas-manual-4x4/caja_5.webp',
      '/images/Productos/Carroceria/Cajas/Cajas automaticas-manual-4x4/caja_6.webp'
    ] },
    { id: 'p2', name: 'Bisagra de capó', category: 'Carrocería', subcategory: 'Carrocería exterior', make: 'Varias Marcas', condition: 'Usado - Bueno', image_type: 'genéricas', image: [
      '/images/Productos/Carroceria/Carroceria_Exterior/Bisagra_capo/upscalemedia-transformed.webp',
      '/images/Productos/Carroceria/Carroceria_Exterior/Bisagra_capo/bisagra_capo.webp',
      '/images/Productos/Carroceria/Carroceria_Exterior/Bisagra_capo/bisagras_capo.webp'
    ] },
    { id: 'p3', name: 'Capó', category: 'Carrocería', subcategory: 'Carrocería exterior', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Carroceria_Exterior/Capo/capo.webp',
      '/images/Productos/Carroceria/Carroceria_Exterior/Capo/capo_1.webp',
      '/images/Productos/Carroceria/Carroceria_Exterior/Capo/capo_2.webp',
      '/images/Productos/Carroceria/Carroceria_Exterior/Capo/capo_3.webp',
      '/images/Productos/Carroceria/Carroceria_Exterior/Capo/capo_4.webp'
    ] },
    { id: 'p5', name: 'Manillas de Puerta', category: 'Carrocería', subcategory: 'Carrocería exterior', make: 'Varias Marcas', condition: 'Usado - Bueno', image: [
      '/images/Productos/Interior/Controles/Manillas/manijas.webp',
      '/images/Productos/Interior/Controles/Manillas/manijas1.webp'
    ] },
    { id: 'p6', name: 'Máscaras', category: 'Carrocería', subcategory: 'Carrocería exterior', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Carroceria_Exterior/Mascaras/mascara.webp',
      '/images/Productos/Carroceria/Carroceria_Exterior/Mascaras/mascara_1.webp',
      '/images/Productos/Carroceria/Carroceria_Exterior/Mascaras/mascara_2.webp',
      '/images/Productos/Carroceria/Carroceria_Exterior/Mascaras/mascara_3.webp',
      '/images/Productos/Carroceria/Carroceria_Exterior/Mascaras/mascara_4.webp'
    ] },
    { id: 'p7', name: 'Parachoques', category: 'Carrocería', subcategory: 'Carrocería exterior', make: 'Varias Marcas', condition: 'Nuevo', image: [
      '/images/Productos/Carroceria/Carroceria_Exterior/Parachoques/parachoque.webp',
      '/images/Productos/Carroceria/Carroceria_Exterior/Parachoques/parachoque_1.webp'
    ] },
    { id: 'p8', name: 'Puertas', category: 'Carrocería', subcategory: 'Carrocería exterior', make: 'Varias Marcas', condition: 'Usado - Bueno', image: [
      '/images/Productos/Carroceria/Carroceria_Exterior/Puertas/puerta.webp',
      '/images/Productos/Carroceria/Carroceria_Exterior/Puertas/puerta_1.webp',
      '/images/Productos/Carroceria/Carroceria_Exterior/Puertas/puerta_2.webp',
      '/images/Productos/Carroceria/Carroceria_Exterior/Puertas/puerta_3.webp',
      '/images/Productos/Carroceria/Carroceria_Exterior/Puertas/puerta_4.webp',
      '/images/Productos/Carroceria/Carroceria_Exterior/Puertas/puerta_5.webp',
      '/images/Productos/Carroceria/Carroceria_Exterior/Puertas/puerta_6.webp',
      '/images/Productos/Carroceria/Carroceria_Exterior/Puertas/puerta_7.webp',
      '/images/Productos/Carroceria/Carroceria_Exterior/Puertas/puerta_8.webp'
    ] },
    { id: 'p9', name: 'Chapas de capó', category: 'Carrocería', subcategory: 'Cierres', make: 'Varias Marcas', condition: 'Usado - Excelente', image_type: 'genéricas', image: [
      '/images/Productos/Carroceria/Cierres/Chapas_capo/chapa_capo.webp',
      '/images/Productos/Carroceria/Cierres/Chapas_capo/chapa_mejorada.webp',
      '/images/Productos/Carroceria/Cierres/Chapas_capo/chapa_capo_2_mejorada.webp'
    ] },
    { id: 'p10', name: 'Bomba de gasolina', category: 'Carrocería', subcategory: 'Combustible', make: 'Varias Marcas', condition: 'Nuevo', image: [
      '/images/Productos/Carroceria/Combustible/Bomba de gasolina/bomba_gasolina.webp',
      '/images/Productos/Carroceria/Combustible/Bomba de gasolina/bomba_gasolina1.webp',
      '/images/Productos/Carroceria/Combustible/Bomba de gasolina/bomba_gasolina2.webp',
      '/images/Productos/Carroceria/Combustible/Bomba de gasolina/bomba_gasolina4.webp',
      '/images/Productos/Carroceria/Combustible/Bomba de gasolina/bomba_gasolina5.webp'
    ] },
    { id: 'p11', name: 'Centralitas ABS', category: 'Carrocería', subcategory: 'Control electrónico', make: 'Varias Marcas', condition: 'Usado - Excelente', image_type: 'genéricas', image: [
      '/images/Productos/Carroceria/Control_electronico/Centralitas_ABS/abs.webp',
      '/images/Productos/Carroceria/Control_electronico/Centralitas_ABS/centralita_abs.webp'
    ] },
    { id: 'p12', name: 'Computadora ECU', category: 'Carrocería', subcategory: 'Control electrónico', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
        '/images/Productos/Carroceria/Control_electronico/Computadora_ECU/ecu.webp',
        '/images/Productos/Carroceria/Control_electronico/Computadora_ECU/ecu_1.webp',
        '/images/Productos/Carroceria/Control_electronico/Computadora_ECU/ecu_2.webp'
    ] },
    { id: 'p13', name: 'Bomba hidráulica', category: 'Carrocería', subcategory: 'Dirección', make: 'Varias Marcas', condition: 'Usado - Bueno', image: [
      '/images/Productos/Carroceria/Direccion/Bomba_hidraulica/bomba_h1.webp',
      '/images/Productos/Carroceria/Direccion/Bomba_hidraulica/bomba_h2.webp',
      '/images/Productos/Carroceria/Direccion/Bomba_hidraulica/bomba_h3.webp',
      '/images/Productos/Carroceria/Direccion/Bomba_hidraulica/bomba_h4.webp',
      '/images/Productos/Carroceria/Direccion/Bomba_hidraulica/bomba_h5.webp',
      '/images/Productos/Carroceria/Direccion/Bomba_hidraulica/bomba_h6.webp',
      '/images/Productos/Carroceria/Direccion/Bomba_hidraulica/bomba_h7.webp'
    ] },
    { id: 'p14', name: 'Caja de dirección electroasistida', category: 'Carrocería', subcategory: 'Dirección', make: 'Varias Marcas', condition: 'Usado - Excelente', image_type: 'genéricas', image: [
      '/images/Productos/Carroceria/Direccion/Caja_direccion_electroasistida/caja_da.webp',
      '/images/Productos/Carroceria/Direccion/Caja_direccion_electroasistida/caja_da_1_mejorada.webp',
      '/images/Productos/Carroceria/Direccion/Caja_direccion_electroasistida/caja_da_2_mejorada.webp'
    ] },
    { id: 'p15', name: 'Caja de dirección hidráulica', category: 'Carrocería', subcategory: 'Dirección', make: 'Varias Marcas', condition: 'Nuevo', image_type: 'genéricas', image: [
      '/images/Productos/Carroceria/Direccion/Caja_direccion_hidraulica/caja_dh_mejorada.webp',
      '/images/Productos/Carroceria/Direccion/Caja_direccion_hidraulica/caja_dh_mejorada2.webp'
    ] },
    { id: 'p16', name: 'Caja de dirección mecánica', category: 'Carrocería', subcategory: 'Dirección', make: 'Varias Marcas', condition: 'Usado - Bueno', image_type: 'genéricas', image: [
      '/images/Productos/Carroceria/Direccion/Caja_direccion_mecanica/caja_dm_mejorada.webp'
    ] },
    { id: 'p17', name: 'Cremallera de dirección', category: 'Carrocería', subcategory: 'Dirección', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Direccion/Cremallera_direccio/cremallera_direccion.webp'
    ] },
    { id: 'p18', name: 'Bombas de freno', category: 'Carrocería', subcategory: 'Frenos', make: 'Varias Marcas', condition: 'Nuevo', image: ['/images/Productos/Carroceria/Frenos/bombas_freno/bomba_freno.webp'] },
    { id: 'p19', name: 'Depresor de freno', category: 'Carrocería', subcategory: 'Frenos', make: 'Varias Marcas', condition: 'Usado - Bueno', image: ['/images/Productos/Carroceria/Frenos/depresor_freno/depresor_freno.webp'] },
    { id: 'p20', name: 'Servo de freno', category: 'Carrocería', subcategory: 'Frenos', make: 'Varias Marcas', condition: 'Usado - Excelente', image_type: 'genéricas', image: [
      '/images/Productos/Carroceria/Frenos/servo_freno/servo_mejorado.webp',
      '/images/Productos/Carroceria/Frenos/servo_freno/servo_mejorado1.webp',
      '/images/Productos/Carroceria/Frenos/servo_freno/servo_mejorado2.webp'
    ] },
    { id: 'p21', name: 'Cáliper', category: 'Carrocería', subcategory: 'Frenos', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Frenos/caliper/caliper.webp',
      '/images/Productos/Carroceria/Frenos/caliper/caliper_1.webp',
      '/images/Productos/Carroceria/Frenos/caliper/caliper_2.webp',
      '/images/Productos/Carroceria/Frenos/caliper/caliper_3.webp'
    ] },
    { id: 'p22', name: 'Mecanismos de parabrisas', category: 'Carrocería', subcategory: 'Limpieza', make: 'Varias Marcas', condition: 'Usado - Bueno', image: [
      '/images/Productos/Carroceria/Limpieza/parabrisas/parabrisas1.webp',
      '/images/Productos/Carroceria/Limpieza/parabrisas/parabrisas2.webp',
      '/images/Productos/Carroceria/Limpieza/parabrisas/parabrisas3.webp'
    ] },
    { id: 'p23', name: 'Llantas de aluminio y fierro', category: 'Carrocería', subcategory: 'Ruedas', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/llantas/llantas.webp',
      '/images/Productos/Carroceria/llantas/llantas1.webp',
      '/images/Productos/Carroceria/llantas/llantas2.webp',
      '/images/Productos/Carroceria/llantas/llantas3.webp',
      '/images/Productos/Carroceria/llantas/llantas4.webp'
    ] },
    { id: 'p90', name: 'Tapa de Ruedas', category: 'Carrocería', subcategory: 'Ruedas', make: 'Varias Marcas', condition: 'Usado - Bueno', image: [
      '/images/Productos/Carroceria/llantas/tapas/tapas_llantas.webp',
      '/images/Productos/Carroceria/llantas/tapas/tapas_llantas1.webp',
      '/images/Productos/Carroceria/llantas/tapas/tapas_llantas2.webp'
    ] },
    { id: 'p26', name: 'Barra de maleta', category: 'Carrocería', subcategory: 'Maletas', make: 'Varias Marcas', condition: 'Usado - Excelente', image_type: 'genéricas', image: ['/images/Productos/Carroceria/Maletas/Barra_maleta/Gemini_Generated_Image_h2n4xsh2n4xsh2n4.png'] },
    { id: 'p27', name: 'Bisagra de maleta', category: 'Carrocería', subcategory: 'Maletas', make: 'Varias Marcas', condition: 'Usado - Excelente', image_type: 'genéricas', image: [
      '/images/Productos/Carroceria/Maletas/Bisagra_maleta/bisagra_maleta1.webp'
    ] },
    { id: 'p28', name: 'Chapa de maleta', category: 'Carrocería', subcategory: 'Maletas', make: 'Varias Marcas', condition: 'Usado - Bueno', image_type: 'genéricas', image: [
      '/images/Productos/Carroceria/Maletas/chapa_maleta/chapa_maleta.webp',
      '/images/Productos/Carroceria/Maletas/chapa_maleta/chapa_maleta1.webp'
    ] },
    { id: 'p30', name: 'Portalón', category: 'Carrocería', subcategory: 'Maletas', make: 'Varias Marcas', condition: 'Nuevo', image: [
      '/images/Productos/Carroceria/Maletas/portalon/portalon.webp',
      '/images/Productos/Carroceria/Maletas/portalon/portalon1.webp',
      '/images/Productos/Carroceria/Maletas/portalon/portalon2.webp',
      '/images/Productos/Carroceria/Maletas/portalon/portalon3.webp',
      '/images/Productos/Carroceria/Maletas/portalon/portalon4.webp',
      '/images/Productos/Carroceria/Maletas/portalon/portalon5.webp'
    ] },
    { id: 'p31', name: 'Admisión', category: 'Carrocería', subcategory: 'Motores', make: 'Varias Marcas', condition: 'Usado - Bueno', image: [
      '/images/Productos/Carroceria/Motores/admision/admision.webp',
      '/images/Productos/Carroceria/Motores/admision/admision1.webp',
      '/images/Productos/Carroceria/Motores/admision/admision2.webp',
      '/images/Productos/Carroceria/Motores/admision/admision3.webp',
      '/images/Productos/Carroceria/Motores/admision/admision4.webp'
    ] },
    { id: 'p32', name: 'Bobinas', category: 'Carrocería', subcategory: 'Motores', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Motores/Bobinas/bobinas.webp',
      '/images/Productos/Carroceria/Motores/Bobinas/bobinas1.webp',
      '/images/Productos/Carroceria/Motores/Bobinas/bobinas2.webp',
      '/images/Productos/Carroceria/Motores/Bobinas/bobinas3.webp'
    ] },
    { id: 'p33', name: 'Bomba elevadora diésel', category: 'Carrocería', subcategory: 'Motores', make: 'Varias Marcas', condition: 'Usado - Excelente', image_type: 'genéricas', image: [
        '/images/Productos/Carroceria/Motores/Bomba_elevadora_diesel/bomba_e.webp',
        '/images/Productos/Carroceria/Motores/Bomba_elevadora_diesel/bomba_e1.webp'
    ] },
    { id: 'p34', name: 'Bomba inyectora diésel', category: 'Carrocería', subcategory: 'Motores', make: 'Varias Marcas', condition: 'Usado - Bueno', image: [
      '/images/Productos/Carroceria/Motores/Bomba_inyectora_diesel/bomba_i.webp',
      '/images/Productos/Carroceria/Motores/Bomba_inyectora_diesel/bombai1.webp',
      '/images/Productos/Carroceria/Motores/Bomba_inyectora_diesel/bombai2.webp'
    ] },
    { id: 'p35', name: 'Motores', category: 'Carrocería', subcategory: 'Motores', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Motores/motores/motores.webp',
      '/images/Productos/Carroceria/Motores/motores/motores1.webp',
      '/images/Productos/Carroceria/Motores/motores/motores2.webp',
      '/images/Productos/Carroceria/Motores/motores/motores3.webp'
    ] },
    { id: 'p36', name: 'Catalítico', category: 'Carrocería', subcategory: 'Motores', make: 'Varias Marcas', condition: 'Nuevo', image: ['/images/Productos/Carroceria/Motores/cataliticos/catalitico.webp'] },
    { id: 'p37', name: 'Cuerpos de aceleración', category: 'Carrocería', subcategory: 'Motores', make: 'Varias Marcas', condition: 'Usado - Bueno', image: ['/images/Productos/Carroceria/Motores/cuerpo_de_aceleracion/cuerpo.webp'] },
    { id: 'p38', name: 'Culatas', category: 'Carrocería', subcategory: 'Motores', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Motores/culatas/culata.webp',
      '/images/Productos/Carroceria/Motores/culatas/culata1.webp',
      '/images/Productos/Carroceria/Motores/culatas/culata2.webp'
    ] },
    { id: 'p39', name: 'Damper', category: 'Carrocería', subcategory: 'Motores', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Motores/damper/damper.webp',
      '/images/Productos/Carroceria/Motores/damper/damper1.webp'
    ] },
    { id: 'p40', name: 'Distribuidor', category: 'Carrocería', subcategory: 'Motores', make: 'Varias Marcas', condition: 'Usado - Bueno', image: ['/images/Productos/Carroceria/Motores/distribuidor/distribuidor.webp'] },
    { id: 'p41', name: 'EGR', category: 'Carrocería', subcategory: 'Motores', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
        '/images/Productos/Carroceria/Motores/EGR/EGR.webp',
        '/images/Productos/Carroceria/Motores/EGR/EGR_1.webp'
    ] },
    { id: 'p42', name: 'Inyectores', category: 'Carrocería', subcategory: 'Motores', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Motores/Inyectores/inyectores.webp',
      '/images/Productos/Carroceria/Motores/Inyectores/inyectores1.webp'
    ] },
    { id: 'p44', name: 'Múltiples de escape', category: 'Carrocería', subcategory: 'Motores', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Motores/multiples_escapes/mutlples_escapes.webp',
      '/images/Productos/Carroceria/Motores/multiples_escapes/multiples_escapes1.webp'
    ] },
    { id: 'p45', name: 'Portafiltro de aire', category: 'Carrocería', subcategory: 'Motores', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Motores/portafiltro_de_aire/portafiltro_aire.webp',
      '/images/Productos/Carroceria/Motores/portafiltro_de_aire/portafiltro_aire1.webp',
      '/images/Productos/Carroceria/Motores/portafiltro_de_aire/portafiltro_aire2.webp',
      '/images/Productos/Carroceria/Motores/portafiltro_de_aire/portafiltro_aire3.webp'
    ] },
    { id: 'p46', name: 'Regulador de presión', category: 'Carrocería', subcategory: 'Motores', make: 'Varias Marcas', condition: 'Usado - Bueno', image: ['/images/Productos/Carroceria/Motores/regulador_de_presion/regulador_presion.webp'] },
    { id: 'p47', name: 'Riel de inyección', category: 'Carrocería', subcategory: 'Motores', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Motores/riel_de_inyeccion/riel_inyeccion.webp',
      '/images/Productos/Carroceria/Motores/riel_de_inyeccion/riel_inyeccion1.webp',
      '/images/Productos/Carroceria/Motores/riel_de_inyeccion/riel_inyeccion2.webp',
      '/images/Productos/Carroceria/Motores/riel_de_inyeccion/riel_inyeccion3.webp'
    ] },
    { id: 'p48', name: 'Soportes motor y caja', category: 'Carrocería', subcategory: 'Motores', make: 'Varias Marcas', condition: 'Nuevo', image: [
      '/images/Productos/Carroceria/Motores/soporte_motor_y_caja/soporte_motor.webp',
      '/images/Productos/Carroceria/Motores/soporte_motor_y_caja/soporte_motor1.webp'
    ] },
    { id: 'p49', name: 'Turbos', category: 'Carrocería', subcategory: 'Motores', make: 'Varias Marcas', condition: 'Usado - Bueno', image: ['/images/Productos/Carroceria/Motores/turbos/turbo.webp'] },
    { id: 'p50', name: 'Volantes de inercia', category: 'Carrocería', subcategory: 'Motores', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Motores/volantes_de_inercia/volante_inercia.webp',
      '/images/Productos/Carrocería/Motores/volantes_de_inercia/volante_inercia1.webp'
    ] },
    { id: 'p51', name: 'Compresor de aire acondicionado', category: 'Carrocería', subcategory: 'Refrigeración', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Refrigeracion/compresor_de_aire_acondicionado/compresor_aire_a.webp',
      '/images/Productos/Carroceria/Refrigeracion/compresor_de_aire_acondicionado/compresor_aire_a1.webp',
      '/images/Productos/Carroceria/Refrigeracion/compresor_de_aire_acondicionado/compresor_aire_a2.webp'
    ] },
    { id: 'p52', name: 'Electroventilador', category: 'Carrocería', subcategory: 'Refrigeración', make: 'Varias Marcas', condition: 'Usado - Bueno', image: [
      '/images/Productos/Carroceria/Refrigeracion/electro_ventilador/electro_ventilador.webp',
      '/images/Productos/Carroceria/Refrigeracion/electro_ventilador/electro_ventilador1.webp'
    ] },
    { id: 'p53', name: 'Radiadores y condensadores', category: 'Carrocería', subcategory: 'Refrigeración', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Refrigeracion/Radiadores_y_condensadores/radiador.webp',
      '/images/Productos/Carroceria/Refrigeracion/Radiadores_y_condensadores/radiador1.webp',
      '/images/Productos/Carroceria/Refrigeracion/Radiadores_y_condensadores/radiador2.webp'
    ] },
    { id: 'p54', name: 'Alternador', category: 'Carrocería', subcategory: 'Sistema electrico', make: 'Varias Marcas', condition: 'Nuevo', image: ['/images/Productos/Carroceria/Sistema_electrico/Alternador/alternador.webp'] },
    { id: 'p55', name: 'Cajas fusileras', category: 'Carrocería', subcategory: 'Sistema electrico', make: 'Varias Marcas', condition: 'Usado - Bueno', image: [
      '/images/Productos/Carroceria/Sistema_electrico/Cajas_fusileras/caja_f.webp',
      '/images/Productos/Carroceria/Sistema_electrico/Cajas_fusileras/caja_f1.webp',
      '/images/Productos/Carroceria/Sistema_electrico/Cajas_fusileras/caja_f2.webp'
    ] },
    { id: 'p56', name: 'Motor de partida', category: 'Carrocería', subcategory: 'Sistema electrico', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Sistema_electrico/motor_partida/motor_p.webp',
      '/images/Productos/Carroceria/Sistema_electrico/motor_partida/motor_p1.webp',
      '/images/Productos/Carroceria/Sistema_electrico/motor_partida/motor_p2.webp',
      '/images/Productos/Carroceria/Sistema_electrico/motor_partida/motor_p3.webp',
      '/images/Productos/Carroceria/Sistema_electrico/motor_partida/motor_p4.webp',
      '/images/Productos/Carroceria/Sistema_electrico/motor_partida/motor_p5.webp',
      '/images/Productos/Carroceria/Sistema_electrico/motor_partida/motor_p6.webp'
    ] },
    { id: 'p57', name: 'Ramal eléctrico', category: 'Carrocería', subcategory: 'Sistema electrico', make: 'Varias Marcas', condition: 'Usado - Excelente', image_type: 'genéricas', image: [
      '/images/Productos/Carroceria/Sistema_electrico/ramal_electrico/ramal.webp',
      '/images/Productos/Carroceria/Sistema_electrico/ramal_electrico/ramal1.webp',
      '/images/Productos/Carroceria/Sistema_electrico/ramal_electrico/ramal2.webp'
    ] },
    { id: 'p58', name: 'Relés', category: 'Carrocería', subcategory: 'Sistema electrico', make: 'Varias Marcas', condition: 'Usado - Bueno', image: ['/images/Productos/Carroceria/Sistema_electrico/reles/reles.webp'] },
    { id: 'p91', name: 'Amortiguadores y Macpherson', category: 'Carrocería', subcategory: 'Tren delantero', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Tren_delantero/Amortiguadores_y_MacPherson/amortiguadores.webp',
      '/images/Productos/Carroceria/Tren_delantero/Amortiguadores_y_MacPherson/amortiguadores1.jpeg',
      '/images/Productos/Carroceria/Tren_delantero/Amortiguadores_y_MacPherson/amortiguadores2.webp'
    ] },
    { id: 'p92', name: 'Barra estabilizadora', category: 'Carrocería', subcategory: 'Tren delantero', make: 'Varias Marcas', condition: 'Usado - Excelente', image_type: 'genéricas', image: [
        '/images/Productos/Carroceria/Tren_delantero/Barras_estabilizadoras/barra_e.webp',
        '/images/Productos/Carroceria/Tren_delantero/Barras_estabilizadoras/barra_e1.webp'
    ] },
    { id: 'p59', name: 'Cunas de motor', category: 'Carrocería', subcategory: 'Tren delantero', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Tren_delantero/Cuna_de_motor/cuna_motor.webp',
      '/images/Productos/Carroceria/Tren_delantero/Cuna_de_motor/cuna_motor1.webp',
      '/images/Productos/Carroceria/Tren_delantero/Cuna_de_motor/cuna_motor2.webp',
      '/images/Productos/Carroceria/Tren_delantero/Cuna_de_motor/cuna_motor3.webp'
    ] },
    { id: 'p60', name: 'Ejes', category: 'Carrocería', subcategory: 'Tren delantero', make: 'Varias Marcas', condition: 'Nuevo', image: [
      '/images/Productos/Carroceria/Tren_delantero/ejes/ejes.webp',
      '/images/Productos/Carroceria/Tren_delantero/ejes/ejes1.webp',
      '/images/Productos/Carroceria/Tren_delantero/ejes/ejes2.webp',
      '/images/Productos/Carroceria/Tren_delantero/ejes/ejes3.webp',
      '/images/Productos/Carroceria/Tren_delantero/ejes/ejes4.webp',
      '/images/Productos/Carroceria/Tren_delantero/ejes/ejes5.webp'
    ] },
    { id: 'p61', name: 'Pivotes - portamanguetas', category: 'Carrocería', subcategory: 'Tren delantero', make: 'Varias Marcas', condition: 'Usado - Bueno', image: [
        '/images/Productos/Carroceria/Tren_delantero/Pivotes_portamenguetas/pivotes.webp',
        '/images/Productos/Carroceria/Tren_delantero/Pivotes_portamenguetas/pivotes1.webp'
    ] },
    { id: 'p62', name: 'Amortiguadores', category: 'Carrocería', subcategory: 'Tren trasero', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Tren_trasero/Amortiguadores/amortiguadores_t.webp',
      '/images/Productos/Carroceria/Tren_trasero/Amortiguadores/amortiguadores_t1.webp',
      '/images/Productos/Carroceria/Tren_trasero/Amortiguadores/amortiguadores_t2.jpeg'
    ] },
    { id: 'p63', name: 'Coronas', category: 'Carrocería', subcategory: 'Tren trasero', make: 'Varias Marcas', condition: 'Usado - Excelente', image: ['part-suspension'] },
    { id: 'p64', name: 'Ejes', category: 'Carrocería', subcategory: 'Tren trasero', make: 'Varias Marcas', condition: 'Usado - Bueno', image: ['part-suspension'] },
    { id: 'p65', name: 'Paquetes de resortes', category: 'Carrocería', subcategory: 'Tren trasero', make: 'Varias Marcas', condition: 'Usado - Excelente', image: ['part-suspension'] },
    { id: 'p66', name: 'Yugo trasero', category: 'Carrocería', subcategory: 'Tren trasero', make: 'Varias Marcas', condition: 'Nuevo', image: ['part-suspension'] },
    { id: 'p67', name: 'Vidrio luneta', category: 'Carrocería', subcategory: 'Vidrios', make: 'Varias Marcas', condition: 'Usado - Bueno', image: [
      '/images/Productos/Carroceria/Vidrios/Lunetas/luneta.webp',
      '/images/Productos/Carroceria/Vidrios/Lunetas/luneta1.webp',
      '/images/Productos/Carroceria/Vidrios/Lunetas/luneta2.webp'
    ] },
    { id: 'p68', name: 'Vidrio parabrisas', category: 'Carrocería', subcategory: 'Vidrios', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Vidrios/parabrisas/vp1.webp',
      '/images/Productos/Carroceria/Vidrios/parabrisas/vp2.webp',
      '/images/Productos/Carroceria/Vidrios/parabrisas/vp3.webp',
      '/images/Productos/Carroceria/Vidrios/parabrisas/vp4.webp',
      '/images/Productos/Carroceria/Vidrios/parabrisas/vp5.webp',
      '/images/Productos/Carroceria/Vidrios/parabrisas/vp6.webp'
    ] },
    { id: 'p69', name: 'Vidrios de puerta', category: 'Carrocería', subcategory: 'Vidrios', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Carroceria/Vidrios/vpu.webp',
      '/images/Productos/Carroceria/Vidrios/vpu1.webp',
      '/images/Productos/Carroceria/Vidrios/vpu2.webp',
      '/images/Productos/Carroceria/Vidrios/vpu3.webp',
      '/images/Productos/Carroceria/Vidrios/vpu4.webp',
      '/images/Productos/Carroceria/Vidrios/vpu5.webp'
    ] },
    { id: 'p70', name: 'Radios originales', category: 'Interior', subcategory: 'Audio', make: 'Varias Marcas', condition: 'Usado - Bueno', image_type: 'genéricas', image: [
      '/images/Productos/Interior/Audio/radios/radio.webp',
      '/images/Productos/Interior/Audio/radios/radio2.webp'
    ] },
    { id: 'p71', name: 'Centralizados', category: 'Interior', subcategory: 'Cierres', make: 'Varias Marcas', condition: 'Usado - Excelente', image_type: 'genéricas', image: [
      '/images/Productos/Interior/Cierres/Centralizados/centralizado.webp',
      '/images/Productos/Interior/Cierres/Centralizados/centralizado1.webp'
    ] },
    { id: 'p72', name: 'Chapas', category: 'Interior', subcategory: 'Cierres', make: 'Varias Marcas', condition: 'Nuevo', image: ['/images/Productos/Interior/Cierres/chapas/chapas.webp'] },
    { id: 'p73', name: 'Comandos de aire acondicionado', category: 'Interior', subcategory: 'Climatización', make: 'Varias Marcas', condition: 'Usado - Bueno', image_type: 'genéricas', image: [
        '/images/Productos/Interior/Climatizacion/Comandos_aire_acondicionado/comando_aire1.webp',
        '/images/Productos/Interior/Climatizacion/Comandos_aire_acondicionado/comando_aire.webp'
    ] },
    { id: 'p74', name: 'Comandos de luces', category: 'Interior', subcategory: 'Controles', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Interior/Controles/Comando_luces/comando_luces.webp',
      '/images/Productos/Interior/Controles/Comando_luces/comando_luces1.webp'
    ] },
    { id: 'p75', name: 'Manillas', category: 'Interior', subcategory: 'Controles', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Interior/Controles/Manillas/manijas.webp',
      '/images/Productos/Interior/Controles/Manillas/manijas1.webp'
    ] },
    { id: 'p76', name: 'Palancas selectoras - piolas', category: 'Interior', subcategory: 'Controles', make: 'Varias Marcas', condition: 'Usado - Bueno', image_type: 'genéricas', image: [
      '/images/Productos/Interior/Controles/Palancas_selectoras_piolas/palanca_piola1.webp',
      '/images/Productos/Interior/Controles/Palancas_selectoras_piolas/palanca_piola.webp'
    ] },
    { id: 'p78', name: 'Telecomando alzavidrios', category: 'Interior', subcategory: 'Controles', make: 'Varias Marcas', condition: 'Nuevo', image: [
      '/images/Productos/Interior/Controles/Telecomando_alzavidrios/telecomando_av.webp',
      '/images/Productos/Interior/Controles/Telecomando_alzavidrios/telecomando_av1.webp'
    ] },
    { id: 'p81', name: 'BCM', category: 'Interior', subcategory: 'Control electrónico', make: 'Varias Marcas', condition: 'Usado - Excelente', image: ['/images/Productos/Interior/Control_electronico/BCM/bcm.webp', '/images/Productos/Interior/Control_electronico/BCM/bcm1.webp'] },
    { id: 'p82', name: 'Volante', category: 'Interior', subcategory: 'Dirección', make: 'Varias Marcas', condition: 'Usado - Bueno', image: [
      '/images/Productos/Interior/Direccion/Volantes/volante.webp',
      '/images/Productos/Interior/Direccion/Volantes/volante1.webp',
      '/images/Productos/Interior/Direccion/Volantes/volante2.webp',
      '/images/Productos/Interior/Direccion/Volantes/volante3.webp'
    ] },
    { id: 'p83', name: 'Freno de mano', category: 'Interior', subcategory: 'Frenos', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Interior/Frenos/Freno Mano/freno_m.webp',
      '/images/Productos/Interior/Frenos/Freno Mano/freno_m1.webp',
      '/images/Productos/Interior/Frenos/Freno Mano/freno_m2.webp',
      '/images/Productos/Interior/Frenos/Freno Mano/freno_m3.webp'
    ] },
    { id: 'p86', name: 'Tablero de instrumentos', category: 'Interior', subcategory: 'Tablero', make: 'Varias Marcas', condition: 'Usado - Excelente', image: [
      '/images/Productos/Interior/Tablero/Tablero de instrumentos/tablero.jpeg',
      '/images/Productos/Interior/Tablero/Tablero de instrumentos/tablero1.webp',
      '/images/Productos/Interior/Tablero/Tablero de instrumentos/tablero2.webp'
    ] },
    { id: 'p87', name: 'Cremallera alzavidrios eléctrica y manual', category: 'Interior', subcategory: 'Vidrios', make: 'Varias Marcas', condition: 'Usado - Excelente', image: ['/images/Productos/Interior/Vidrios/Cremallera_alzavidrios_electrica_y_manual/cremallera_av.webp'] },
    { id: 'p88', name: 'Espejos retrovisores interior', category: 'Interior', subcategory: 'Vidrios', make: 'Varias Marcas', condition: 'Usado - Bueno', image: ['/images/Productos/Interior/Vidrios/espejo_retorvisor_interior/retrovisor.webp'] },
    { id: 'p89', name: 'Diferencial', category: 'Carrocería', subcategory: 'Tren trasero', make: 'Varias Marcas', condition: 'Usado - Excelente', image: ['part-transmission'] },
    {
      id: 'p4',
      name: 'Espejos retrovisores',
      category: 'Carrocería',
      subcategory: 'Carrocería exterior',
      make: 'Varias Marcas',
      condition: 'Usado - Excelente',
      image: [
        '/images/Productos/Carroceria/Carroceria_Exterior/Espejos_retrovisores/retorvisor.webp',
        '/images/Productos/Carroceria/Carroceria_Exterior/Espejos_retrovisores/retrovisor_2.webp',
        '/images/Productos/Carroceria/Carroceria_Exterior/Espejos_retrovisores/retrovisor_3.webp',
        '/images/Productos/Carroceria/Carroceria_Exterior/Espejos_retrovisores/retrovisor_4.webp'
      ]
    },
    {
      id: 'p24',
      name: 'Focos traseros',
      category: 'Carrocería',
      subcategory: 'Luces',
      make: 'Varias Marcas',
      condition: 'Nuevo',
      image: [
        '/images/Productos/Carroceria/Luces/focos traseros/focot.webp',
        '/images/Productos/Carroceria/Luces/focos traseros/focot1.webp',
        '/images/Productos/Carroceria/Luces/focos traseros/focot2.webp',
        '/images/Productos/Carroceria/Luces/focos traseros/focot3.webp',
        '/images/Productos/Carroceria/Luces/focos traseros/focot4.webp',
        '/images/Productos/Carroceria/Luces/focos traseros/focot5.webp'
      ]
    },
    {
      id: 'p25',
      name: 'Óptico (foco delantero)',
      category: 'Carrocería',
      subcategory: 'Luces',
      make: 'Varias Marcas',
      condition: 'Usado - Bueno',
      image: [
        '/images/Productos/Carroceria/Luces/focos delanteros/focod.webp',
        '/images/Productos/Carroceria/Luces/focos delanteros/focod1.webp',
        '/images/Productos/Carroceria/Luces/focos delanteros/focod2.webp',
        '/images/Productos/Carroceria/Luces/focos delanteros/focod3.webp',
        '/images/Productos/Carroceria/Luces/focos delanteros/focod4.webp'
      ]
    }
  ];
export const dynamic = 'force-dynamic';

    
    

    

    
